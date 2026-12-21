-- Run this in your Supabase SQL Editor

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  email text not null,
  phone text,
  role text not null check (role in ('client', 'freelancer')),
  skills text[] default '{}',
  bio text,
  onboarding_completed boolean not null default false,
  assessment_score int,
  created_at timestamptz not null default now()
);

create table if not exists public.assessments (
  user_id uuid primary key references auth.users(id) on delete cascade,
  skills text[] not null default '{}',
  questions jsonb not null default '[]'::jsonb,
  answers jsonb not null default '[]'::jsonb,
  score int not null default 0,
  status text not null default 'in_progress' check (status in ('in_progress', 'completed')),
  taken_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.assessments enable row level security;

-- Profiles RLS: users can only read, insert, and update their own row
create policy "Users can read own profile"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Users can insert own profile"
  on public.profiles for insert
  with check (auth.uid() = id);

create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = id);

-- Assessments RLS: users can read, insert, and update only while status != 'completed'
create policy "Users can read own assessment"
  on public.assessments for select
  using (auth.uid() = user_id);

create policy "Users can insert own assessment"
  on public.assessments for insert
  with check (auth.uid() = user_id);

create policy "Users can update own in-progress assessment"
  on public.assessments for update
  using (auth.uid() = user_id and status <> 'completed');
