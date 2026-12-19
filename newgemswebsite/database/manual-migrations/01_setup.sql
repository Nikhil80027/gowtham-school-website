-- Gowtham English Medium High School
-- Migration 01: secure database foundation (new Supabase project)
-- Run ONCE in the SQL Editor of the NEW school project.
-- No source/sample data, personal enquiries or admin passwords are imported.
-- This transaction deliberately fails if the named tables already exist,
-- instead of dropping or overwriting anything.
begin;

-- Admin authorization. Membership can only be granted by a trusted
-- operator in the Supabase dashboard/SQL Editor, never via the web app.
create schema gems_private;
revoke all on schema gems_private from public, anon, authenticated;

create table gems_private.admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);
alter table gems_private.admins enable row level security;
revoke all on table gems_private.admins from public, anon, authenticated;

create function gems_private.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from gems_private.admins
    where user_id = (select auth.uid())
  );
$$;

revoke all on function gems_private.is_admin() from public, anon, authenticated;
grant usage on schema gems_private to authenticated;
grant execute on function gems_private.is_admin() to authenticated;

-- The React client uses this RPC after Supabase Auth login.
-- This wrapper checks only the currently authenticated user's own role.
create function public.gems_is_admin()
returns boolean
language sql
stable
security invoker
set search_path = ''
as $$
  select gems_private.is_admin();
$$;
revoke all on function public.gems_is_admin() from public, anon, authenticated;
grant execute on function public.gems_is_admin() to authenticated;

-- Keep the existing React SchoolContext data structure.
-- JSON objects/ordered arrays per module avoid rewriting the current UI.
-- Never include adminAuth, admissionEnquiries or contactMessages here.
create table public.gems_site_content (
  section text primary key check (
    section in (
      'settings','homepage','leadership','about','academics','admissions',
      'facilities','achievers','achieversPosters','gallery'
    )
  ),
  content jsonb not null,
  revision bigint not null default 1 check (revision >= 1),
  updated_at timestamptz not null default now(),
  constraint gems_site_content_shape check (
    case
      when section in ('facilities','achievers','achieversPosters','gallery')
        then jsonb_typeof(content) = 'array'
      else jsonb_typeof(content) = 'object'
    end
  ),
  constraint gems_max_four_posters check (
    case
      when section = 'achieversPosters' then
        case when jsonb_typeof(content) = 'array'
          then jsonb_array_length(content) <= 4
          else false
        end
      else true
    end
  )
);

-- An automatic revision number supports safe updates from multiple admins.
create function gems_private.touch_content()
returns trigger
language plpgsql
security invoker
set search_path = ''
as $$
begin
  new.revision := old.revision + 1;
  new.updated_at := now();
  return new;
end;
$$;
revoke all on function gems_private.touch_content() from public, anon, authenticated;

create trigger gems_content_updated
before update on public.gems_site_content
for each row execute function gems_private.touch_content();

-- News is separate so unpublished drafts never appear in the public API.
-- Existing item fields stay in content; id and publication status are explicit.
create table public.gems_news_events (
  id text primary key check (char_length(id) between 1 and 150),
  status text not null default 'draft' check (status in ('draft','published')),
  content jsonb not null check (jsonb_typeof(content) = 'object'),
  sort_order integer not null default 0 check (sort_order >= 0),
  created_at timestamptz not null default now()
);

-- Private front-office inbox. Dates and workflow status are server assigned.
create table public.gems_admission_enquiries (
  id uuid primary key default gen_random_uuid(),
  parent_name text not null check (char_length(btrim(parent_name)) between 1 and 150),
  student_name text not null check (char_length(btrim(student_name)) between 1 and 150),
  dob date check (dob is null or dob <= current_date),
  applying_class text not null check (applying_class in (
    'Playgroup','Nursery','LKG','UKG','Class 1','Class 2','Class 3','Class 4',
    'Class 5','Class 6','Class 7','Class 8','Class 9','Class 10'
  )),
  phone text not null check (char_length(btrim(phone)) between 5 and 30),
  email text not null default '' check (char_length(email) <= 254),
  address text not null default '' check (char_length(address) <= 1000),
  prev_school text not null default '' check (char_length(prev_school) <= 250),
  message text not null default '' check (char_length(message) <= 4000),
  status text not null default 'New' check (
    status in ('New','Under Review','Confirmed','Cancelled')
  ),
  created_at timestamptz not null default now()
);

create table public.gems_contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(btrim(name)) between 1 and 150),
  email text not null check (
    char_length(email) between 3 and 254
    and email ~ '^[^[:space:]@]+@[^[:space:]@]+[.][^[:space:]@]+$'
  ),
  phone text not null default '' check (char_length(phone) <= 30),
  subject text not null default '' check (char_length(subject) <= 250),
  message text not null check (char_length(btrim(message)) between 1 and 4000),
  status text not null default 'New' check (status in ('New','Reviewed','Resolved')),
  created_at timestamptz not null default now()
);

create index gems_admissions_created_idx
on public.gems_admission_enquiries(created_at desc);
create index gems_contact_created_idx
on public.gems_contact_messages(created_at desc);
create index gems_news_status_order_idx
on public.gems_news_events(status, sort_order);

-- Explicit grants: do not rely on Supabase's project-level defaults.
alter table public.gems_site_content enable row level security;
alter table public.gems_news_events enable row level security;
alter table public.gems_admission_enquiries enable row level security;
alter table public.gems_contact_messages enable row level security;

revoke all on table
  public.gems_site_content,
  public.gems_news_events,
  public.gems_admission_enquiries,
  public.gems_contact_messages
from public, anon, authenticated;

grant select on table public.gems_site_content, public.gems_news_events
to anon, authenticated;
grant insert, update, delete on table public.gems_site_content, public.gems_news_events
to authenticated;

create policy gems_content_public_read
on public.gems_site_content for select
to anon, authenticated using (true);

create policy gems_content_admin_write
on public.gems_site_content for all
to authenticated using ((select gems_private.is_admin()))
with check ((select gems_private.is_admin()));

create policy gems_news_public_read
on public.gems_news_events for select
to anon, authenticated using (status = 'published');

create policy gems_news_admin_manage
on public.gems_news_events for all
to authenticated using ((select gems_private.is_admin()))
with check ((select gems_private.is_admin()));

-- Admins may read and delete inbox rows and update only the status.
-- A signed-in user is NOT an admin unless in the protected allowlist.
grant select, delete on table public.gems_admission_enquiries, public.gems_contact_messages
to authenticated;
grant update (status) on table public.gems_admission_enquiries to authenticated;
grant update (status) on table public.gems_contact_messages to authenticated;

create policy gems_admissions_admin_read
on public.gems_admission_enquiries for select
to authenticated using ((select gems_private.is_admin()));
create policy gems_admissions_admin_update
on public.gems_admission_enquiries for update
to authenticated using ((select gems_private.is_admin()))
with check ((select gems_private.is_admin()));
create policy gems_admissions_admin_delete
on public.gems_admission_enquiries for delete
to authenticated using ((select gems_private.is_admin()));

create policy gems_contact_admin_read
on public.gems_contact_messages for select
to authenticated using ((select gems_private.is_admin()));
create policy gems_contact_admin_update
on public.gems_contact_messages for update
to authenticated using ((select gems_private.is_admin()))
with check ((select gems_private.is_admin()));
create policy gems_contact_admin_delete
on public.gems_contact_messages for delete
to authenticated using ((select gems_private.is_admin()));

-- Public submissions are intentionally OFF at this stage.
-- The next integration phase must add a validated anti-spam submission
-- endpoint and grant the necessary access only to that endpoint.
-- Do not collect any real student/parent data until this is in place.

-- Storage for PUBLIC website photos/posters ONLY.
-- Do not upload applications, confidential documents, sensitive drafts,
-- private student records or backups here.
-- 10 MiB limit per file; safe raster formats only.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'school-media', 'school-media', true, 10485760,
  array['image/jpeg','image/jpg','image/png','image/webp','image/gif']
);

-- Public bucket URLs can be viewed, but only authorized admins can list,
-- upload, replace, or delete objects.
create policy gems_school_media_admin_manage
on storage.objects for all
to authenticated
using (bucket_id = 'school-media' and (select gems_private.is_admin()))
with check (bucket_id = 'school-media' and (select gems_private.is_admin()));

commit;

-- Verification: four application tables should be listed with RLS enabled.
select
  c.relname as table_name,
  c.relrowsecurity as rls_enabled
from pg_catalog.pg_class c
join pg_catalog.pg_namespace n on n.oid = c.relnamespace
where n.nspname = 'public'
  and c.relname in (
    'gems_site_content', 'gems_news_events',
    'gems_admission_enquiries', 'gems_contact_messages'
  )
order by c.relname;
