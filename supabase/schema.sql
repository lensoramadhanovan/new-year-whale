-- =====================================================================
-- New Year Wish Wall - Supabase Schema & Strict Read/Insert-Only RLS
-- =====================================================================
-- Prinsip Keamanan:
-- Pengunjung yang scan QR (/wish) menggunakan anon key dan HANYA BISA:
--   1. Membaca wish yang tidak disembunyikan (is_hidden = false) -> opsional untuk /display
--   2. Menambahkan (INSERT) wish baru (dibatasi validasi panjang teks & is_hidden = false)
-- Pengunjung TIDAK BISA:
--   - UPDATE / edit wish siapa pun
--   - DELETE / hapus wish siapa pun
--   - Mengubah status moderasi / clear queue
-- Semua aksi moderasi dijalankan lewat API route server dengan SUPABASE_SERVICE_ROLE_KEY + PIN.

create extension if not exists "pgcrypto";

create table if not exists public.wishes (
  id uuid primary key default gen_random_uuid(),
  event_id text not null default 'ny2027' check (char_length(event_id) between 2 and 32),
  name text not null default 'Anonim' check (char_length(name) <= 40),
  message text not null check (char_length(trim(message)) between 2 and 120),
  theme text not null default 'gold' check (theme in ('gold', 'cyan', 'rose', 'emerald')),
  is_hidden boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists idx_wishes_event_created
  on public.wishes (event_id, created_at desc);

-- Aktifkan Row Level Security (RLS)
alter table public.wishes enable row level security;

-- Bersihkan policy lama jika ada
drop policy if exists "Public can read visible wishes" on public.wishes;
drop policy if exists "Public can only insert clean wishes" on public.wishes;

-- 1. READ: Hanya wish yang tidak disembunyikan (untuk layar LED /display)
create policy "Public can read visible wishes"
  on public.wishes
  for select
  to anon, authenticated
  using (is_hidden = false);

-- 2. INSERT: Pengunjung boleh kirim wish baru, wajib is_hidden = false
create policy "Public can only insert clean wishes"
  on public.wishes
  for insert
  to anon, authenticated
  with check (
    is_hidden = false
    and char_length(trim(message)) between 2 and 120
    and char_length(name) <= 40
    and theme in ('gold', 'cyan', 'rose', 'emerald')
  );

-- TIDAK ADA policy UPDATE atau DELETE untuk role anon/authenticated!
-- Sehingga pengunjung yang scan QR benar-benar mustahil mengubah atau menghapus apapun.

-- Aktifkan Supabase Realtime untuk tabel wishes
alter publication supabase_realtime add table public.wishes;
