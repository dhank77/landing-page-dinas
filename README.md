# Website Landing Page Dinas Kesehatan

Stack: **React 18 + Vite + Tailwind CSS + Supabase + TanStack Query + React Router DOM**

Dibangun sesuai rancangan sistem dan siap diunggah ke hosting **cPanel**.

---

## 1. Persiapan Supabase

1. Buat proyek baru di [Supabase](https://supabase.com).
2. Buka **SQL Editor**, jalankan seluruh isi file `database_schema.sql` (membuat tabel, RLS, dan data contoh).
3. Buat bucket Storage berikut (public):
   - `article-images` — untuk gambar thumbnail berita
   - `documents` — untuk file PDF unduhan PPID
4. Di **Authentication > Users**, buat akun admin (email & kata sandi) untuk login CMS di `/admin/login`.
5. Salin **Project URL** dan **anon (public) key** dari **Settings > API**.

## 2. Konfigurasi Environment

Buat file `.env` di root proyek (salindan sesuaikan dari `.env.example`):

```env
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-public-key
```

> ⚠️ Jangan pernah menaruh `SERVICE_ROLE_KEY` di frontend dan jangan commit `.env` ke repositori publik.

## 3. Instal & Jalankan Secara Lokal

```bash
npm install
npm run dev
```

Aplikasi akan berjalan di `http://localhost:5173`.

## 4. Build Produksi

```bash
npm run build
```

Hasil build berada di folder `dist/`.

## 5. Deployment ke cPanel

1. Masuk ke **cPanel > File Manager**, buka direktori `public_html` (atau folder subdomain).
2. Kompress seluruh **isi** folder `dist/` (file `index.html` dan `.htaccess` harus berada di root zip, bukan di dalam sub-folder `dist`).
3. Unggah file `.zip` melalui cPanel, lalu **Extract**.
4. Aktifkan **Show Hidden Files** dan verifikasi `.htaccess` ada di `public_html`.
5. Aktifkan **SSL/HTTPS** (AutoSSL) agar koneksi ke Supabase aman.

## 6. Struktur Fitur

- **Publik:** Beranda, Profil, Layanan, Berita Detail, Fasilitas Kesehatan, Unduhan PPID, Kontak & Pengaduan
- **Admin CMS (`/admin/login`):** Manajemen Berita, Dokumen PPID, Dashboard

## 7. Aksesibilitas

Widget aksesibilitas (ukuran font, kontras tinggi, grayscale) tersedia di sudut layar kanan bawah.
