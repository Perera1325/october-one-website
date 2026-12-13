-- Run once in Supabase (SQL Editor) after reviews.sql. Fan map and newsletter.
create table if not exists public.fan_countries (
  id bigint generated always as identity primary key,
  day date not null default current_date,
  country char(2) not null check (country ~ '^[A-Z]{2}$')
);
create or replace view public.fan_country_totals with (security_invoker = true) as
  select country, count(*)::int as total from public.fan_countries group by country;

create table if not exists public.subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null unique check (char_length(email) <= 200),
  locale text not null default 'en' check (locale in ('en', 'it')),
  status text not null default 'pending' check (status in ('pending', 'confirmed', 'unsubscribed')),
  token uuid not null default gen_random_uuid(),
  consent_at timestamptz not null default now(),
  confirmed_at timestamptz,
  last_sent_at timestamptz
);

-- No public access: only the website's server, using the secret key.
alter table public.fan_countries enable row level security;
alter table public.subscribers enable row level security;
revoke all on public.fan_countries, public.fan_country_totals, public.subscribers from anon, authenticated;
grant select, insert on public.fan_countries to service_role;
grant select on public.fan_country_totals to service_role;
grant select, insert, update on public.subscribers to service_role;

-- To send news, export only the rows with status = 'confirmed', and include each person's
-- unsubscribe link: https://YOUR-SITE/api/newsletter/unsubscribe?token=THEIR-TOKEN&lang=en
