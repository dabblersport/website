-- Applied to the Dabbler Supabase project on 2026-12-29 (migration "website_messages").
-- Contact and Partner forms from dabbler.pro. Anyone may insert; only service_role can read.
create table public.website_messages (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  form text not null check (form in ('contact','partner')),
  name text not null check (char_length(name) between 1 and 200),
  email text check (char_length(email) <= 320),
  contact text check (char_length(contact) <= 320),
  role text check (char_length(role) <= 200),
  sport text check (char_length(sport) <= 100),
  topic text check (char_length(topic) <= 200),
  message text check (char_length(message) <= 5000),
  handled_at timestamptz,
  check (email is not null or contact is not null)
);
alter table public.website_messages enable row level security;
revoke all on public.website_messages from anon, authenticated;
grant insert (form, name, email, contact, role, sport, topic, message) on public.website_messages to anon, authenticated;
create policy website_messages_insert on public.website_messages for insert to anon, authenticated with check (handled_at is null);
