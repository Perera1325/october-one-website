-- Run once in Supabase: SQL Editor > New query > paste > Run.
create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  locale text not null default 'en' check (locale in ('en', 'it')),
  name text check (char_length(name) <= 40),
  country text check (char_length(country) <= 40),
  song text not null check (song in ('no-more-shadows', 'ironic-joke', 'other')),
  rating smallint not null check (rating between 1 and 5),
  review text not null check (char_length(review) between 10 and 600),
  moment text check (char_length(moment) <= 120)
);

-- No public access: only the website's server, using the secret key, can read or write.
alter table public.reviews enable row level security;
revoke all on public.reviews from anon, authenticated;
grant select, insert on public.reviews to service_role;

-- To moderate: Table Editor > reviews > change "status" from pending to approved (or rejected).
