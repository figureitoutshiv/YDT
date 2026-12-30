-- YourTripDost initial database schema.
-- Run this once in Supabase Dashboard > SQL Editor after creating the project.

create table if not exists public.admin_users (
  id uuid primary key references auth.users (id) on delete cascade,
  email text not null unique,
  created_at timestamptz not null default now()
);

create table if not exists public.trip_inquiries (
  id uuid primary key default gen_random_uuid(),
  state text not null,
  city text,
  destination text,
  source_kind text,
  source_slug text,
  source_title text,
  travel_style text,
  origin text,
  travel_dates date,
  dates_flexible boolean not null default false,
  duration text not null,
  travellers integer not null check (travellers > 0),
  budget text,
  accommodation text,
  trip_type text,
  requirements text,
  name text not null,
  email text not null,
  phone text not null,
  followup_preference text not null default 'Email',
  whatsapp_consent boolean not null default false,
  status text not null default 'New' check (status in ('New', 'In progress', 'Follow-up', 'Confirmed', 'Closed')),
  created_at timestamptz not null default now()
);

create index if not exists trip_inquiries_created_at_idx on public.trip_inquiries (created_at desc);
create index if not exists trip_inquiries_status_idx on public.trip_inquiries (status);

create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  phone text,
  message text not null,
  created_at timestamptz not null default now()
);

create index if not exists contact_messages_created_at_idx on public.contact_messages (created_at desc);

alter table public.admin_users enable row level security;
alter table public.trip_inquiries enable row level security;
alter table public.contact_messages enable row level security;

drop policy if exists "Admins can read their own membership" on public.admin_users;
create policy "Admins can read their own membership"
  on public.admin_users for select to authenticated
  using (id = (select auth.uid()));

drop policy if exists "Visitors can submit trip inquiries" on public.trip_inquiries;
create policy "Visitors can submit trip inquiries"
  on public.trip_inquiries for insert to anon, authenticated
  with check (
    length(trim(name)) between 2 and 120
    and length(trim(email)) between 3 and 320
    and length(trim(phone)) between 7 and 40
    and length(trim(state)) between 1 and 100
  );

drop policy if exists "Admins can read trip inquiries" on public.trip_inquiries;
create policy "Admins can read trip inquiries"
  on public.trip_inquiries for select to authenticated
  using (exists (select 1 from public.admin_users where id = (select auth.uid())));

drop policy if exists "Admins can update trip inquiries" on public.trip_inquiries;
create policy "Admins can update trip inquiries"
  on public.trip_inquiries for update to authenticated
  using (exists (select 1 from public.admin_users where id = (select auth.uid())))
  with check (exists (select 1 from public.admin_users where id = (select auth.uid())));

drop policy if exists "Visitors can submit contact messages" on public.contact_messages;
create policy "Visitors can submit contact messages"
  on public.contact_messages for insert to anon, authenticated
  with check (
    length(trim(name)) between 2 and 120
    and length(trim(email)) between 3 and 320
    and length(trim(message)) between 10 and 5000
  );

drop policy if exists "Admins can read contact messages" on public.contact_messages;
create policy "Admins can read contact messages"
  on public.contact_messages for select to authenticated
  using (exists (select 1 from public.admin_users where id = (select auth.uid())));

revoke all on table public.admin_users, public.trip_inquiries, public.contact_messages from anon, authenticated;

grant select on public.admin_users to authenticated;
grant insert on public.trip_inquiries to anon, authenticated;
grant select, update (status) on public.trip_inquiries to authenticated;
grant insert on public.contact_messages to anon, authenticated;
grant select on public.contact_messages to authenticated;

-- After creating the first admin account in Authentication > Users, grant it access:
-- insert into public.admin_users (id, email)
-- select id, email from auth.users where email = 'admin@example.com';
