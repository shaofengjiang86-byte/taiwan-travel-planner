-- ============================================================
-- Formosa GO 福爾摩沙GO v2 — Supabase 資料庫結構
-- 用法：Supabase Dashboard → SQL Editor → 貼上全部 → Run
-- 內容：profiles / trips / favorites / activity 四張表、
--       Row Level Security 權限、註冊自動建 profile 觸發器
-- ============================================================

-- ---------- 資料表 ----------
create table if not exists public.profiles (
  id         uuid primary key references auth.users(id) on delete cascade,
  account    text not null unique,               -- Email
  name       text not null,
  role       text not null default 'user'   check (role in ('user','admin')),
  status     text not null default 'active' check (status in ('active','disabled')),
  region     text default '北部',
  created_at timestamptz not null default now()
);

create table if not exists public.trips (
  id         uuid primary key default gen_random_uuid(),
  owner      uuid not null references public.profiles(id) on delete cascade,
  title      text not null,
  days       int  not null default 1 check (days between 1 and 7),
  plan       jsonb not null default '[]'::jsonb,  -- [["taipei101"],["jiufen","shifen"]]
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.favorites (
  user_id    uuid not null references public.profiles(id) on delete cascade,
  spot_id    text not null,
  created_at timestamptz not null default now(),
  primary key (user_id, spot_id)
);

create table if not exists public.activity (
  id         bigint generated always as identity primary key,
  user_id    uuid references public.profiles(id) on delete set null,
  text       text not null,
  created_at timestamptz not null default now()
);

-- ---------- 管理員判斷（security definer 避免 RLS 遞迴） ----------
create or replace function public.is_admin()
returns boolean
language sql stable security definer set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin' and status = 'active'
  );
$$;

-- ---------- 開啟 RLS ----------
alter table public.profiles  enable row level security;
alter table public.trips     enable row level security;
alter table public.favorites enable row level security;
alter table public.activity  enable row level security;

-- ---------- 權限政策：一般用戶只能碰自己的資料，管理員可管理全部 ----------
drop policy if exists "profiles_select" on public.profiles;
create policy "profiles_select" on public.profiles
  for select to authenticated
  using (id = auth.uid() or public.is_admin());

drop policy if exists "profiles_insert" on public.profiles;
create policy "profiles_insert" on public.profiles
  for insert to authenticated
  with check (id = auth.uid());

drop policy if exists "profiles_update" on public.profiles;
create policy "profiles_update" on public.profiles
  for update to authenticated
  using (id = auth.uid() or public.is_admin())
  with check (id = auth.uid() or public.is_admin());

drop policy if exists "profiles_delete" on public.profiles;
create policy "profiles_delete" on public.profiles
  for delete to authenticated
  using (public.is_admin());

drop policy if exists "trips_select" on public.trips;
create policy "trips_select" on public.trips
  for select to authenticated
  using (owner = auth.uid() or public.is_admin());

drop policy if exists "trips_insert" on public.trips;
create policy "trips_insert" on public.trips
  for insert to authenticated
  with check (owner = auth.uid());

drop policy if exists "trips_update" on public.trips;
create policy "trips_update" on public.trips
  for update to authenticated
  using (owner = auth.uid() or public.is_admin())
  with check (owner = auth.uid() or public.is_admin());

drop policy if exists "trips_delete" on public.trips;
create policy "trips_delete" on public.trips
  for delete to authenticated
  using (owner = auth.uid() or public.is_admin());

drop policy if exists "favorites_select" on public.favorites;
create policy "favorites_select" on public.favorites
  for select to authenticated
  using (user_id = auth.uid() or public.is_admin());

drop policy if exists "favorites_insert" on public.favorites;
create policy "favorites_insert" on public.favorites
  for insert to authenticated
  with check (user_id = auth.uid());

drop policy if exists "favorites_delete" on public.favorites;
create policy "favorites_delete" on public.favorites
  for delete to authenticated
  using (user_id = auth.uid());

drop policy if exists "activity_select" on public.activity;
create policy "activity_select" on public.activity
  for select to authenticated
  using (user_id = auth.uid() or public.is_admin());

drop policy if exists "activity_insert" on public.activity;
create policy "activity_insert" on public.activity
  for insert to authenticated
  with check (user_id = auth.uid());

-- ---------- 防止一般用戶自己改角色/狀態 ----------
create or replace function public.guard_profile_privileges()
returns trigger
language plpgsql security definer set search_path = public
as $$
begin
  if not public.is_admin()
     and (new.role is distinct from old.role
          or new.status is distinct from old.status) then
    raise exception '只有管理員可以變更角色或狀態';
  end if;
  return new;
end;
$$;

drop trigger if exists guard_profile_privileges on public.profiles;
create trigger guard_profile_privileges
  before update on public.profiles
  for each row execute function public.guard_profile_privileges();

-- ---------- 註冊後自動建立 profile ----------
create or replace function public.handle_new_user()
returns trigger
language plpgsql security definer set search_path = public
as $$
begin
  insert into public.profiles (id, account, name)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data ->> 'name', split_part(new.email, '@', 1))
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ---------- Data API 存取授權（新專案預設不自動曝露資料表，必須 grant） ----------
grant usage on schema public to anon, authenticated;
grant select, insert, update, delete
  on public.profiles, public.trips, public.favorites, public.activity
  to authenticated;
grant usage, select on sequence public.activity_id_seq to authenticated;
-- anon（未登入）不授予任何資料表權限

-- ============================================================
-- 設定管理員（先在網站用你的 Email 註冊，再執行下面這行，
-- 把 your-email@example.com 換成你的 Email）：
--
-- update public.profiles set role = 'admin'
-- where account = 'your-email@example.com';
-- ============================================================
