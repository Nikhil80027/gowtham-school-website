# Gowtham School — Supabase admin authentication update (Stage 1)

This is a patch for the uploaded current React/Vite project, not a new project.
Apply it to D:\newgemswebsite\newgemswebsite (the folder containing vite.config.js).

## Before applying
- Keep a copy of your existing project, including the current local browser data.
- Do not clear browser site data, IndexedDB, or LocalStorage.
- If you have existing website edits stored in the browser, retain them for migration.
- Confirm migration 01 succeeded, your Auth user's UID was added to gems_private.admins,
  and public sign-ups/anonymous sign-ins are disabled.
- Keep your existing .env.local. Do not commit passwords or secret API keys.

## Changes
- Replaced the legacy browser-flag username/password login with Supabase email/password Auth.
- Checks the protected gems_is_admin() RPC before permitting the admin dashboard.
- Handles session restoration, restricted accounts, sign-out, and credential update.
- The Website Settings password form never displays an existing password.
- Removed built-in sample private inbox entries and built-in plaintext credentials.
- Removes only obsolete adminAuth properties when reading older local application data.
- Public design and all 15 existing dashboard routes retained.

## Tests performed in this workspace
- Production Vite build with a dummy Supabase configuration: passed.
- Lint: completed with pre-existing warnings; no blocking lint errors.
- Browser smoke tests using mocked Supabase responses: passed.
  Legacy flag denial, invalid password, non-admin denial, authorized login,
  session refresh, password settings, 13 additional admin module routes,
  logout and unauthorized redirect.
- Live Supabase account login cannot be verified here without the user's credentials.
  Test it in the locally running website with your own Supabase email/password.

## Remaining
This is authentication-only integration. Content editing, posters, images and
form data still use the existing browser-based storage. Do not deploy publicly
or enter real student/parent information until the data and form backend migration,
storage policies, and live access-control checks are complete.
