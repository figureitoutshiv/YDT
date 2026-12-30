-- Run before deploying the enquiry source UI. Existing records remain unchanged.
alter table public.trip_inquiries
  add column if not exists source_kind text,
  add column if not exists source_slug text,
  add column if not exists source_title text;

-- Existing table-level grants and RLS policies remain unchanged.
