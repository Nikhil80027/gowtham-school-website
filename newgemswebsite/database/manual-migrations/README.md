# Supabase manual migrations for the Gowtham School project

These files record the database changes applied manually in Supabase SQL Editor.
For a FRESH project only, apply 01, 02 and 03 in sequence. Do not rerun migrations
already applied to an existing project. They deliberately do not contain account
credentials or administrator user IDs; the authorized administrator must create
an Auth account and add its UID to gems_private.admins.

Public website defaults seeded by migration 02 originate from the uploaded
project and must be verified by the school before launch. Migration 03 is the
Supabase-only submission endpoint. See the form update notes for its limits.
