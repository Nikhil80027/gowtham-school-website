# Supabase-only admission and contact submissions

Stage 3 patch for the existing cloud-connected website. Cloudflare/Turnstile
and an additional hosted API are not required for this low-volume setup.

Before applying this patch, run 03_enquiries.sql ONCE in the same Supabase
project. Migrations 01 and 02 were already applied and must not be rerun.
Extract the ZIP to D:\newgemswebsite\newgemswebsite, then restart Vite.
No .env.local, service-role key, password or real test submissions are included.

## Implementation
- Public browser uses one narrow Supabase RPC, not direct inbox table writes.
- A security-invoker public wrapper calls a validated private function.
- Direct anonymous inbox reads/inserts remain denied. Admin-only RLS remains.
- All input lengths, required fields, class, contact format, date, and allowed
  keys are validated on the database side. A simple hidden honeypot rejects
  many naïve automated submissions.
- Database sets IDs, timestamps and New status. RPC returns only success or
  a generic validation/rate-limit response; no private records are returned.
- 15 submissions per site per rolling hour, 50 per rolling 24 hours;
  3 per contact per rolling hour, 6 per rolling 24 hours. Contact quotas use
  normalized phone for admission and normalized email for contact forms.
- Rolling counters use a private salted fingerprint, not a raw IP or extra
  copy of contact details. Expired counters are purged on the next valid
  submission. The count operation and insert are protected by a transaction lock.
- Form submit buttons show progress and prevent duplicate clicks while waiting.
  Real success is shown only after the database confirms the insert.
- No local browser persistence of submitted data. Existing authorized admin
  inboxes display saved records, allow status changes/deletion, and can refresh.
- News and inbox database reads now paginate in batches of 500 (assuming normal
  Supabase Data API row limit configuration of at least 500).
- SQL setup records are included under database/manual-migrations for maintenance.

## Tests
- Three SQL migrations executed successfully in a local PostgreSQL-compatible
  engine with simulated Supabase roles and auth/storage schemas.
- Valid anonymous form submission, anonymous direct inbox access denial,
  invalid email/phone/date/class/extra fields and honeypot rejection,
  per-contact hourly limit, global hourly/daily limit, admin-only reads and
  updates, quota persistence across admin deletion, expired-counter purge: PASS.
- Browser smoke test against simulated Supabase API: mandatory-field validation,
  both anonymous forms, success only on confirmed submission, no local storage
  of submissions, rate-limit feedback retaining the form, independent admin
  inbox read and status update: PASS.
- Existing cloud content regression test: upload/reorder/replace/delete
  posters, vertical public display, shared site settings, achievers CRUD tested
  (create/edit), dashboard routes, cloud backup export: PASS.
- Vite production build passes, lint completes with non-blocking warnings,
  existing bundle-size warning remains.
- Live submissions on the school Supabase project are NOT verified here.
  Test each live form using only synthetic test details, then check the admin
  inboxes and delete the test entries.

## Important limits
This is basic anti-spam protection appropriate for low traffic, not a complete
bot-prevention solution. Attackers can still make requests or exhaust the
site-wide quota. Monitor for abuse and add CAPTCHA or a managed edge rate
limiter if needed. No CAPTCHA, Cloudflare account, or external secret is needed
for this version. Avoid sending real child/parent data until the school approves
fields, privacy notice, retention, access, and hosting region. Before public
launch verify the existing stock images and factual school content.
