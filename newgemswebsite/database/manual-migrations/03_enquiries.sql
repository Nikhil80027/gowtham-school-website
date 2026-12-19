-- Gowtham English Medium High School
-- Migration 03: admission/contact submissions, Supabase-only.
-- Run once after migrations 01 and 02.
-- No inbox table grants or read policies are opened to anonymous users.
begin;

-- Store only a bounded, short-lived submission counter. No visitor IP
-- address or extra copy of contact details is held in this table.
create table gems_private.submission_events (
  id uuid primary key default gen_random_uuid(),
  contact_fingerprint text not null,
  submitted_at timestamptz not null default now()
);
create index gems_submission_events_time_idx
  on gems_private.submission_events(submitted_at);
create index gems_submission_events_contact_time_idx
  on gems_private.submission_events(contact_fingerprint, submitted_at);
alter table gems_private.submission_events enable row level security;
revoke all on table gems_private.submission_events from public, anon, authenticated;

-- A private salt protects low-entropy phone/email fingerprints from
-- simple precomputed hash lookups. The salt is never exposed to clients.
create table gems_private.submission_config (
  singleton boolean primary key default true check(singleton),
  fingerprint_salt uuid not null default gen_random_uuid()
);
insert into gems_private.submission_config(singleton) values(true);
alter table gems_private.submission_config enable row level security;
revoke all on table gems_private.submission_config from public, anon, authenticated;

-- Private privileged function: explicit validation, insert-only behavior,
-- transaction-safe rate limits, and a generic response (no record details).
create function gems_private.submit_enquiry(
  p_kind text,
  p_payload jsonb,
  p_website text
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_parent text;
  v_student text;
  v_class text;
  v_name text;
  v_phone text;
  v_digits text;
  v_email text;
  v_address text;
  v_prev_school text;
  v_subject text;
  v_message text;
  v_dob_text text;
  v_dob date;
  v_fingerprint text;
  v_salt uuid;
  v_now timestamptz := now();
  v_invalid constant jsonb := '{"success":false,"code":"invalid"}'::jsonb;
  v_rate_limited constant jsonb := '{"success":false,"code":"rate_limited"}'::jsonb;
begin
  -- p_website is an invisible honeypot field, never an actual website URL.
  if nullif(btrim(coalesce(p_website,'')),'') is not null then
    return v_invalid;
  end if;
  if p_kind is null or p_kind not in ('admission','contact')
    or jsonb_typeof(p_payload) is distinct from 'object'
    or octet_length(p_payload::text) > 16000 then
    return v_invalid;
  end if;

  -- No nested objects, arbitrary keys, user-supplied record IDs or statuses.
  if exists (
    select 1 from jsonb_each(p_payload) as f(key,value)
    where jsonb_typeof(f.value) not in ('string','null')
  ) then
    return v_invalid;
  end if;

  v_phone := btrim(coalesce(p_payload->>'phone',''));
  v_digits := regexp_replace(v_phone,'[^0-9]','','g');
  v_email := lower(btrim(coalesce(p_payload->>'email','')));
  v_message := btrim(coalesce(p_payload->>'message',''));
  if char_length(v_phone) > 30
    or (v_phone <> '' and (
       v_phone !~ '^[+0-9() .-]+$' or char_length(v_digits) not between 7 and 15
    ))
    or char_length(v_email) > 254
    or (v_email <> '' and v_email !~ '^[^[:space:]@]+@[^[:space:]@]+[.][^[:space:]@]+$')
    or char_length(v_message) > 4000 then
    return v_invalid;
  end if;

  if p_kind = 'admission' then
    if p_payload - array['parentName','studentName','dob','applyingClass','phone',
                         'email','address','prevSchool','message'] <> '{}'::jsonb then
      return v_invalid;
    end if;
    v_parent := btrim(coalesce(p_payload->>'parentName',''));
    v_student := btrim(coalesce(p_payload->>'studentName',''));
    v_class := btrim(coalesce(p_payload->>'applyingClass',''));
    v_address := btrim(coalesce(p_payload->>'address',''));
    v_prev_school := btrim(coalesce(p_payload->>'prevSchool',''));
    v_dob_text := btrim(coalesce(p_payload->>'dob',''));
    if char_length(v_parent) not between 1 and 150
      or char_length(v_student) not between 1 and 150
      or v_phone = ''
      or v_class not in ('Playgroup','Nursery','LKG','UKG','Class 1','Class 2',
          'Class 3','Class 4','Class 5','Class 6','Class 7','Class 8','Class 9','Class 10')
      or char_length(v_address) > 1000
      or char_length(v_prev_school) > 250 then
      return v_invalid;
    end if;
    if v_dob_text <> '' then
      if v_dob_text !~ '^[0-9]{4}-[0-9]{2}-[0-9]{2}$' then
        return v_invalid;
      end if;
      begin
        v_dob := v_dob_text::date;
      exception when invalid_datetime_format or datetime_field_overflow then
        return v_invalid;
      end;
      if v_dob > current_date then return v_invalid; end if;
    end if;
  else
    if p_payload - array['name','email','phone','subject','message'] <> '{}'::jsonb then
      return v_invalid;
    end if;
    v_name := btrim(coalesce(p_payload->>'name',''));
    v_subject := btrim(coalesce(p_payload->>'subject',''));
    if char_length(v_name) not between 1 and 150
      or v_email = '' or v_message = '' or char_length(v_subject) > 250 then
      return v_invalid;
    end if;
  end if;

  -- Serialize quota checks and inserts, including simultaneous requests.
  -- Try-lock avoids allowing a burst of spam to queue behind the lock.
  if not pg_try_advisory_xact_lock(760291831109::bigint) then
    return v_rate_limited;
  end if;

  -- Only rolling-day counters are needed; purge expired counters on submit.
  delete from gems_private.submission_events where submitted_at < v_now - interval '24 hours';
  select fingerprint_salt into v_salt from gems_private.submission_config where singleton;
  v_fingerprint := encode(sha256(convert_to(v_salt::text || ':' ||
    case when p_kind='admission' then 'phone:' || v_digits else 'email:' || v_email end, 'UTF8')), 'hex');

  -- Site-wide: 15 submissions per rolling hour, 50 per rolling 24 hours.
  -- Per contact: 3 per rolling hour, 6 per rolling 24 hours.
  -- The global cap still limits stored spam when attackers rotate contacts.
  if (select count(*) from gems_private.submission_events
      where submitted_at >= v_now - interval '1 hour') >= 15
    or (select count(*) from gems_private.submission_events) >= 50
    or (select count(*) from gems_private.submission_events
      where contact_fingerprint = v_fingerprint
        and submitted_at >= v_now - interval '1 hour') >= 3
    or (select count(*) from gems_private.submission_events
      where contact_fingerprint = v_fingerprint) >= 6 then
    return v_rate_limited;
  end if;

  -- IDs, timestamps and New status are assigned by the database defaults.
  if p_kind = 'admission' then
    insert into public.gems_admission_enquiries(
      parent_name,student_name,dob,applying_class,phone,email,address,prev_school,message
    ) values (
      v_parent,v_student,v_dob,v_class,v_phone,v_email,v_address,v_prev_school,v_message
    );
  else
    insert into public.gems_contact_messages(name,email,phone,subject,message)
      values (v_name,v_email,v_phone,v_subject,v_message);
  end if;
  insert into gems_private.submission_events(contact_fingerprint,submitted_at)
    values(v_fingerprint,v_now);
  return '{"success":true,"code":"ok"}'::jsonb;
exception when check_violation or not_null_violation or invalid_text_representation
    or datetime_field_overflow or invalid_datetime_format then
  -- Never expose a failing private row or raw database constraint message.
  return v_invalid;
end;
$function$;

revoke all on function gems_private.submit_enquiry(text,jsonb,text) from public, anon, authenticated;
grant usage on schema gems_private to anon, authenticated;
grant execute on function gems_private.submit_enquiry(text,jsonb,text) to anon, authenticated;

-- Public RPC is a narrowly scoped security-invoker wrapper.
create function public.gems_submit_enquiry(
  p_kind text,
  p_payload jsonb,
  p_website text default ''
)
returns jsonb
language sql
security invoker
set search_path = ''
as $function$
  select gems_private.submit_enquiry(p_kind,p_payload,p_website);
$function$;
revoke all on function public.gems_submit_enquiry(text,jsonb,text) from public, anon, authenticated;
grant execute on function public.gems_submit_enquiry(text,jsonb,text) to anon, authenticated;

commit;

-- Confirm that the submission RPC is callable but inbox rows cannot be selected
-- or directly inserted by an anonymous visitor.
select
  has_function_privilege('anon','public.gems_submit_enquiry(text,jsonb,text)','EXECUTE') as submit_rpc_enabled,
  has_table_privilege('anon','public.gems_admission_enquiries','SELECT') as public_admissions_read,
  has_table_privilege('anon','public.gems_contact_messages','SELECT') as public_contact_read,
  has_table_privilege('anon','public.gems_admission_enquiries','INSERT') as public_admissions_direct_insert,
  has_table_privilege('anon','public.gems_contact_messages','INSERT') as public_contact_direct_insert;
