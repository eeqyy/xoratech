# XORA — Website Development, Aplikasi & IT Support

Website company profile & landing untuk **Xora**, penyedia jasa pengembangan website, aplikasi
mobile/web, dan solusi IT — dengan gaya desain *minimalism + pixelated*.

## Tech Stack

- **React 19 + Vite 8** (dengan route code-splitting via `React.lazy`)
- **Tailwind CSS v4**
- **React Router v7**
- **Supabase** (PostgreSQL + Auth + RLS berbasis `admin_users`) untuk form pesan & dashboard admin
- **Animasi scroll-driven** (Framer Motion + Lenis): `ScrollReveal`, `ScrollHeading`, `ScrubHeading`, `MaskedTextPressure`, horizontal scroll, parallax

## Struktur Halaman

| Rute | Halaman |
|------|---------|
| `/` | Beranda (hero, layanan, keunggulan, portofolio, proses, statistik, testimoni, CTA) |
| `/layanan` | Indeks semua layanan (3 kategori, 25 sub-layanan) |
| `/layanan/:kategori` | Landing per kategori (`website` / `application` / `software`) |
| `/layanan/:kategori/:slug` | Detail layanan, estimasi harga & waktu, serta FAQ |
| `/portofolio` | Grid portofolio dengan filter & modal studi kasus |
| `/tentang` | Profil, visi & misi |
| `/kontak` | Form pesan proyek → Supabase |
| `/admin` | Login admin & manajemen pesan masuk (akses langsung via URL) |

## Setup Lokal

```bash
npm install
cp .env.example .env   # lalu isi kredensial Supabase
npm run dev
```

### 1. Buat Project di Supabase

1. Buat project baru di [supabase.com](https://supabase.com)
2. Buka **SQL Editor** dan jalankan isi `supabase/migrations/001_messages.sql`
3. Salin `Project URL` & `anon public key` → isi ke `.env`

### 2. Aktifkan Form Kontak & Admin (Aman)

- **Form kontak**: otomatis aktif setelah `.env` terisi (tabel `messages` mengizinkan `INSERT` publik dengan status default `new`).
- **Login admin**:
  1. Nonaktifkan **Allow new users to sign up** di **Authentication → Providers → Email**.
  2. Buat user admin di **Authentication → Users → Add user** (email/password).
  3. Daftarkan user tersebut ke allowlist `public.admin_users` melalui SQL Editor:
     ```sql
     insert into public.admin_users (user_id)
     select id from auth.users where email = 'admin@xora.id';
     ```
- **Halaman admin**: buka `/admin` secara langsung untuk login dan mengelola daftar pesan.

> Catatan: data kontak/sosmed terpusat di `src/data/site.js`, sementara data portofolio/layanan/testimoni berada di `src/data/*.js`.

## Perintah

```bash
npm run dev      # dev server
npm run build    # production build
npm run preview  # preview build
npm run lint     # oxlint
```

## Warna

| Token | Nilai | Penggunaan |
|-------|-------|-----------|
| `primary` | `#093FB4` | Aksen utama, tombol, border |
| `cream` | `#FFFCFB` | Background terang |
| `primary-deep` | `#020F2C` | Section / panel gelap |
| `pixel` | `#3DF0C4` | Highlight aksen pada background gelap |

Semua token warna bisa diubah di `src/index.css` (blok `@theme`).
