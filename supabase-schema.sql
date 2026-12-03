-- Run this in your Supabase SQL Editor to create CyberShield tables

create table if not exists public.schools (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  domain text not null,
  admin_email text not null,
  admin_password text,
  status text not null default 'pending', -- 'pending' | 'approved' | 'rejected'
  created_at timestamptz default now()
);

create table if not exists public.teachers (
  id uuid default gen_random_uuid() primary key,
  school_id uuid references public.schools(id) on delete cascade,
  name text not null,
  email text not null unique,
  created_at timestamptz default now()
);

create table if not exists public.students (
  id uuid default gen_random_uuid() primary key,
  school_id uuid references public.schools(id) on delete cascade,
  card_id text not null,
  name text not null,
  class_grade text not null,
  section text,
  roll_no text,
  mobile text,
  password text not null default 'test123',
  status text not null default 'pending_enquiry',
  score integer not null default 0,
  created_at timestamptz default now()
);

-- Enable Row Level Security (RLS)
alter table public.schools enable row level security;
alter table public.teachers enable row level security;
alter table public.students enable row level security;

-- Basic policies for MVP demo (tighten for production)
create policy "Allow public read schools" on public.schools for select using (true);
create policy "Allow public insert schools" on public.schools for insert with check (true);
create policy "Allow public update schools" on public.schools for update using (true);
create policy "Allow public read teachers" on public.teachers for select using (true);
create policy "Allow public insert teachers" on public.teachers for insert with check (true);
create policy "Allow public read students" on public.students for select using (true);
create policy "Allow public insert students" on public.students for insert with check (true);
create policy "Allow public update students" on public.students for update using (true);
