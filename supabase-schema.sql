-- Run this SQL once in your Supabase SQL Editor to enable the live contact form
-- (Free tier, Row-Level Security enabled so visitors can INSERT messages only)

create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  email text not null,
  topic text not null,
  message text not null
);

alter table public.contact_messages enable row level security;

-- Allow public visitors to submit contact messages via the anon key
create policy "Allow public insert on contact_messages"
  on public.contact_messages
  for insert
  to anon
  with check (true);

-- Only authenticated admin (you in Supabase dashboard) can read/delete messages
create policy "Allow authenticated read on contact_messages"
  on public.contact_messages
  for select
  to authenticated
  using (true);
