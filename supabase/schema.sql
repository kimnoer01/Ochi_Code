-- Run this migration in the Supabase SQL editor.
create table if not exists profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text unique,
  name text,
  avatar_url text,
  terms_accepted_at timestamptz,
  theme text default 'light',
  total_points integer default 0
);

create table if not exists classes (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text unique not null,
  level text not null,
  description text,
  is_free boolean default false
);

create table if not exists categories (
  id uuid primary key default gen_random_uuid(),
  class_id uuid references classes(id) on delete cascade,
  title text not null,
  description text,
  price integer default 5000,
  sort_order integer default 0
);

create table if not exists lessons (
  id uuid primary key default gen_random_uuid(),
  category_id uuid references categories(id) on delete cascade,
  title text not null,
  content text,
  starter_code text,
  solution text,
  sort_order integer default 0
);

create table if not exists subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id) on delete cascade,
  category_id uuid references categories(id) on delete cascade,
  payment_status text default 'pending',
  paid_at timestamptz,
  expires_at timestamptz
);

create table if not exists progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id) on delete cascade,
  lesson_id uuid references lessons(id) on delete cascade,
  completed boolean default false,
  score integer default 0,
  code text,
  updated_at timestamptz default now(),
  unique(user_id, lesson_id)
);

alter table profiles enable row level security;
alter table subscriptions enable row level security;
alter table progress enable row level security;

create policy "Users read own profile" on profiles for select using (auth.uid() = id);
create policy "Users update own profile" on profiles for update using (auth.uid() = id);
create policy "Users read own subscriptions" on subscriptions for select using (auth.uid() = user_id);
create policy "Users manage own progress" on progress for all using (auth.uid() = user_id);
