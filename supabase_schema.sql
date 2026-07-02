-- Ubuhanga marketplace schema
-- Run this in the Supabase SQL editor for your project.
-- Mirrors the RLS approach used in Biravan Shop: open `using (true)` policies
-- to get the app working end-to-end first, then tighten before going live.

create table if not exists artisan_profiles (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  trade_category text not null,
  location text not null,
  lat double precision,
  lng double precision,
  phone text not null,
  years_experience integer,
  hourly_rate numeric,
  bio text,
  verified boolean default false,
  created_at timestamptz default now()
);

create table if not exists portfolio_items (
  id uuid primary key default gen_random_uuid(),
  artisan_id uuid references artisan_profiles(id) on delete cascade,
  image_url text not null,
  caption text,
  created_at timestamptz default now()
);

create table if not exists job_requests (
  id uuid primary key default gen_random_uuid(),
  category text not null,
  description text not null,
  location text not null,
  lat double precision,
  lng double precision,
  budget numeric,
  contact_phone text not null,
  status text default 'open', -- open | assigned | completed | cancelled
  assigned_artisan_id uuid references artisan_profiles(id),
  created_at timestamptz default now()
);

create table if not exists reviews (
  id uuid primary key default gen_random_uuid(),
  artisan_id uuid references artisan_profiles(id) on delete cascade,
  job_id uuid references job_requests(id),
  client_name text,
  rating integer check (rating between 1 and 5),
  comment text,
  created_at timestamptz default now()
);

-- Row Level Security: start open, tighten once the app is functional.
alter table artisan_profiles enable row level security;
alter table portfolio_items enable row level security;
alter table job_requests enable row level security;
alter table reviews enable row level security;

create policy "Public read artisan_profiles" on artisan_profiles for select using (true);
create policy "Public insert artisan_profiles" on artisan_profiles for insert with check (true);

create policy "Public read portfolio_items" on portfolio_items for select using (true);
create policy "Public insert portfolio_items" on portfolio_items for insert with check (true);

create policy "Public read job_requests" on job_requests for select using (true);
create policy "Public insert job_requests" on job_requests for insert with check (true);

create policy "Public read reviews" on reviews for select using (true);
create policy "Public insert reviews" on reviews for insert with check (true);

-- Live tracking (stretch feature) uses Supabase Realtime Broadcast, which
-- does not require a table — the artisan's phone publishes to a channel
-- named `job-tracking-{jobId}` and the client's browser subscribes to the
-- same channel. See README.md for the publish-side code snippet.
