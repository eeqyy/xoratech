-- Xora — messages table, admin_users allowlist + hardened RLS
-- Jalankan di Supabase SQL Editor atau via `supabase db push`

create extension if not exists "pgcrypto";

-- 1. Daftar user admin yang diizinkan mengakses dashboard pesan
create table if not exists public.admin_users (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

alter table public.admin_users enable row level security;

-- Helper aman untuk mengecek apakah user saat ini terdaftar sebagai admin
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.admin_users
    where user_id = auth.uid()
  );
$$;

-- 2. Tabel pesan kontak dengan validasi panjang input
create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(trim(name)) between 1 and 120),
  email text not null check (char_length(trim(email)) between 3 and 254),
  phone text check (phone is null or char_length(phone) <= 40),
  service text check (service is null or char_length(service) <= 160),
  budget text check (budget is null or char_length(budget) <= 80),
  message text not null check (char_length(trim(message)) between 1 and 5000),
  status text not null default 'new' check (status in ('new', 'read', 'done')),
  created_at timestamptz not null default now()
);

alter table public.messages enable row level security;

-- Hapus policy lama jika re-run migration
drop policy if exists "Allow anonymous insert messages" on public.messages;
drop policy if exists "Allow public insert messages" on public.messages;
drop policy if exists "Admin select messages" on public.messages;
drop policy if exists "Admin update messages" on public.messages;

-- Izinkan pengunjung (anon & authenticated) mengirim pesan baru dengan status default 'new'
create policy "Allow public insert messages"
  on public.messages
  for insert
  to anon, authenticated
  with check (status = 'new');

-- Hanya user yang terdaftar di public.admin_users yang bisa membaca & mengubah status pesan
create policy "Admin select messages"
  on public.messages
  for select
  to authenticated
  using (public.is_admin());

create policy "Admin update messages"
  on public.messages
  for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- =============================================================================
-- LANGKAH SETUP ADMIN (jalankan di SQL Editor setelah membuat user di Auth):
-- 1. Matikan "Allow new users to sign up" di Authentication -> Providers -> Email.
-- 2. Tambahkan user di Authentication -> Users -> Add user.
-- 3. Daftarkan user tersebut sebagai admin:
--
--    insert into public.admin_users (user_id)
--    select id from auth.users where email = 'admin@xora.id';
-- =============================================================================
