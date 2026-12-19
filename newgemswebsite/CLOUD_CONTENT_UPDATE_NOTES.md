# Gowtham English Medium High School — shared cloud content update

Apply AFTER the previously tested admin-authentication update and after running
Gowtham_Supabase_02_Content.sql once in the same Supabase project.

## Install
Extract the contents to D:\newgemswebsite\newgemswebsite, accepting replacement
of the listed source files only. This ZIP excludes .env.local, node_modules,
.git, and public assets. Keep the original source backup. Restart Vite.

## Implemented
- Reads school content from ten database-backed sections.
- Saves admin edits to the shared database with per-section revision checks.
- Uses the existing Supabase Auth allowlist and RLS permissions.
- Connects settings, homepage, leadership, about, academics, facilities,
  student achievers, gallery and news management to Supabase.
- Uses shared Storage URLs for new image uploads.
- Validates poster formats and 10 MB maximum per image. Upload, replace, delete,
  reorder, and four-poster database limit; both public pages retain the existing
  vertical display. Empty cloud poster collection hides the poster section.
- Private inbox reads, status changes and deletion are admin-only.
- Published news is available publicly; draft records are admin-only.
- Cloud backup export includes referenced uploaded images and separate private
  inbox records for reference; restore/reset changes public content and news in
  an atomic database transaction. Live inboxes and admin accounts are preserved.
- The administrator must wait for successful cloud data loading before editing.
- Public forms no longer save information only on the visitor's PC or falsely
  report success. Secure form submission endpoints are pending.
- Preserves the existing public website and dashboard appearance.

## Data
The SQL seeds original public defaults from the user's uploaded project, not
new invented school information. It intentionally leaves the poster list empty,
rather than presenting the original Unsplash stock picture as an uploaded
school poster. Existing public claims, student records and stock photography
must be checked by school management before public launch. Local-only edits
are not automatically imported; an authorized administrator can restore a
compatible legacy backup for public content and images.

## Tests
- Local PostgreSQL-compatible engine, using simulated Supabase auth/storage
  schemas: migrations 01 and 02 executed, initialization of ten sections,
  anonymous private-data denial, non-admin write denial, admin write/read,
  revision checks, maximum-four poster constraint, transactional restoration
  and preservation of private inbox records: PASS.
- Vite production build: PASS. Existing bundle-size warning remains.
- Lint: completes with warnings, no blocking lint errors.
- Browser tests with mocked Supabase endpoints: PASS for first login/cloud
  read, 5-file request limited to 4 posters, reordering, independent public
  browser visibility and vertical stacking on both pages, replacement,
  deletion, website settings, student achiever creation/edit/reload,
  unpublished draft denial, all dashboard routes, and backup export.
- No uncaught browser errors in that smoke test.
- Live cloud database writes and storage actions must still be confirmed on
  the user's PC after installing the patch.

## Limitations and next phase
- Public submissions must remain disabled until a validated, anti-spam server
  endpoint is deployed. Do not collect real student/parent data or deploy
  the school website publicly before that and live security testing.
- A public bucket is suitable only for images approved for public display.
  Do not store private documents, drafts containing confidential photos, or
  backups in that bucket.
- Old or unreferenced generic image files may remain in Storage; a deliberate
  cleanup process is safer than deleting files that might still be referenced.
- Current list reads are subject to the project's Data API row limit; pagination
  is needed before handling large inbox/news collections.
- Keep downloaded backups confidential. Restore does not overwrite live inbox
  records; inbox restoration requires separately authorized recovery.
