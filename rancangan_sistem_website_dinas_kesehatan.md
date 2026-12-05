# Rancangan Sistem: Website Landing Page Dinas Kesehatan

Dokumen ini berisi cetak biru (blueprint) arsitektur sistem, desain database, fitur aplikasi, serta panduan deployment untuk pembuatan Website Landing Page Dinas Kesehatan menggunakan stack teknologi modern (**React + Vite** dan **Supabase**) yang di-hosting pada **cPanel**.

---

## 1. Arsitektur Sistem & Tech Stack

### A. Teknologi yang Digunakan
* **Frontend Framework:** React 18+ dengan **Vite** (Build tool super cepat, menghasilkan static files HTML/CSS/JS yang sangat kompatibel dengan cPanel).
* **Styling & UI:** Tailwind CSS + Lucide React (Ikon) / Shadcn UI (Komponen aksesibel standar pemerintahan).
* **Routing:** React Router DOM v6 (Menggunakan `BrowserRouter` dengan konfigurasi `.htaccess` di cPanel).
* **Backend & Database (BaaS):** **Supabase** (PostgreSQL Database, Authentication untuk Admin, dan Storage untuk menyimpan gambar berita/dokumen PDF).
* **State Management & Data Fetching:** TanStack Query (React Query) untuk caching data publik agar hemat kuota API Supabase.
* **Hosting:** Shared Hosting / Cloud Hosting berbasis **cPanel** (Apache/LiteSpeed).

### B. Alur Arsitektur Data
```text
[Pengunjung / Masyarakat] 
       │ (HTTPS)
       ▼
[cPanel Web Server (Static React Build)] 
       │ (REST API / Supabase JS Client)
       ▼
[Supabase Cloud]
  ├── PostgreSQL (Data Berita, Profil, Layanan, Statistik)
  ├── Supabase Storage (Gambar Artikel, Dokumen Unduhan, Foto Pejabat)
  └── Supabase Auth (Khusus Login Admin / Operator Dinkes)
```

---

## 2. Struktur Fitur & Halaman

### A. Halaman Publik (Landing Page & Sub-Halaman)
1. **Beranda (Landing Page):**
   * **Hero Section:** Banner informasi utama, pencarian cepat layanan, dan tombol darurat (Call Center 119 / PSC).
   * **Akses Cepat Layanan (Quick Links):** Cek Antrean Puskesmas, Perizinan Tenaga Kesehatan (SIP/STR), Layanan Pengaduan, Cek Data Kesehatan.
   * **Statistik Kesehatan Ringkas:** Infografis interaktif (Jumlah Puskesmas, RS Rujukan, Capaian Imunisasi, dll.).
   * **Berita & Artikel Kesehatan Terbaru:** 3-6 berita terkini dengan kategori (Info Sehat, Kegiatan Dinas, Pengumuman).
   * **Agenda Kegiatan & Galeri:** Jadwal penyuluhan, vaksinasi massal, atau kegiatan dinas.
   * **Tautan Terkait:** Kemenkes RI, BPJS Kesehatan, Pemda setempat, SatuSehat.
2. **Profil Dinas:**
   * Visi & Misi, Struktur Organisasi (Bagan), Tugas Pokok & Fungsi (Tupoksi), Profil Kepala Dinas & Pejabat Struktural.
3. **Layanan Publik:**
   * Daftar layanan beserta Standar Operasional Prosedur (SOP), persyaratan, dan alur pelayanan.
4. **Pusat Informasi & Unduhan (PPID):**
   * Dokumen publik (Renstra, Lakip, Profil Kesehatan Tahunan dalam format PDF).
5. **Fasilitas Kesehatan (Faskes):**
   * Direktori Puskesmas, Rumah Sakit, dan Klinik beserta alamat, kontak, dan integrasi link Google Maps.
6. **Kontak & Pengaduan:**
   * Formulir aspirasi/pengaduan masyarakat (terintegrasi dengan integrasi SP4N-LAPOR! atau database internal).

### B. Halaman Dashboard Admin (CMS Internal)
* *Dapat diakses melalui route khusus (misal: `/admin/login`).*
* **Manajemen Berita & Artikel:** Tambah, Edit, Hapus berita (Rich Text Editor).
* **Manajemen Dokumen (PPID):** Upload file PDF laporan/peraturan.
* **Manajemen Data Faskes & Statistik:** Update angka statistik kesehatan dan daftar Puskesmas.
* **Manajemen Pengaturan Website:** Ganti banner utama, nomor darurat, dan info kontak.

---

## 3. Perancangan Database (Supabase PostgreSQL)

Berikut adalah skema tabel yang perlu dibuat pada **SQL Editor** di dashboard Supabase:

```sql
-- 1. Tabel Kategori Berita
CREATE TABLE categories (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  slug VARCHAR(100) UNIQUE NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Tabel Berita & Artikel
CREATE TABLE posts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  slug VARCHAR(255) UNIQUE NOT NULL,
  excerpt TEXT,
  content TEXT NOT NULL,
  thumbnail_url TEXT,
  category_id UUID REFERENCES categories(id) ON DELETE SET NULL,
  is_published BOOLEAN DEFAULT true,
  views INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Tabel Layanan Publik
CREATE TABLE services (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title VARCHAR(150) NOT NULL,
  slug VARCHAR(150) UNIQUE NOT NULL,
  icon_name VARCHAR(50),
  short_desc TEXT,
  requirements TEXT, -- Format Markdown/HTML
  procedure TEXT,
  external_link TEXT, -- Jika mengarah ke aplikasi eksternal
  order_index INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. Tabel Fasilitas Kesehatan (Puskesmas/RS)
CREATE TABLE health_facilities (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name VARCHAR(150) NOT NULL,
  type VARCHAR(50) NOT NULL, -- 'Puskesmas', 'RSUD', 'Klinik', 'Labkesda'
  address TEXT NOT NULL,
  phone VARCHAR(30),
  maps_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. Tabel Dokumen Unduhan (PPID)
CREATE TABLE documents (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title VARCHAR(200) NOT NULL,
  category VARCHAR(100), -- 'Profil Kesehatan', 'Peraturan', 'Laporan Keuangan'
  file_url TEXT NOT NULL,
  file_size VARCHAR(20),
  published_year INT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. Tabel Pengaduan Masyarakat
CREATE TABLE complaints (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  reporter_name VARCHAR(100) NOT NULL,
  contact_info VARCHAR(100) NOT NULL, -- Email atau No HP
  subject VARCHAR(200) NOT NULL,
  message TEXT NOT NULL,
  status VARCHAR(20) DEFAULT 'pending', -- 'pending', 'processed', 'resolved'
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

### Kebijakan Keamanan (Row Level Security - RLS)
Wajib mengaktifkan RLS pada semua tabel di Supabase:
* **Public Read (`SELECT`):** Diizinkan untuk semua pengunjung (`anon`) pada tabel `categories`, `posts` (yang `is_published = true`), `services`, `health_facilities`, dan `documents`.
* **Public Insert (`INSERT`):** Hanya diizinkan pada tabel `complaints` agar masyarakat bisa mengirim pengaduan tanpa login.
* **Admin Full Access (`ALL`):** Diizinkan hanya untuk user yang terautentikasi (`authenticated`) untuk mengelola seluruh konten CMS.

---

## 4. Struktur Direktori Proyek (React + Vite)

```text
dinkes-landing-page/
├── public/
│   ├── .htaccess          # WAJIB untuk routing SPA di cPanel
│   ├── favicon.ico
│   └── logo-dinkes.png
├── src/
│   ├── components/
│   │   ├── common/        # Navbar, Footer, EmergencyFloatingButton
│   │   ├── home/          # HeroSection, QuickServices, NewsGrid, StatsSection
│   │   └── admin/         # SidebarAdmin, RichTextEditor, FileUploader
│   ├── config/
│   │   └── supabase.js    # Inisialisasi client Supabase
│   ├── hooks/             # Custom hooks (usePosts, useServices, useAuth)
│   ├── layouts/
│   │   ├── PublicLayout.jsx
│   │   └── AdminLayout.jsx
│   ├── pages/
│   │   ├── public/        # Home.jsx, Profil.jsx, Layanan.jsx, BeritaDetail.jsx, Faskes.jsx
│   │   └── admin/         # Login.jsx, Dashboard.jsx, ManagePosts.jsx
│   ├── App.jsx
│   └── main.jsx
├── .env                   # VITE_SUPABASE_URL & VITE_SUPABASE_ANON_KEY
├── index.html
├── package.json
└── vite.config.js
```

---

## 5. Panduan Konfigurasi & Deployment ke cPanel

Karena React + Vite menghasilkan aplikasi **Single Page Application (SPA)** statis, ada beberapa langkah krusial agar berjalan lancar di cPanel tanpa mengalami error *404 Not Found* saat halaman di-refresh.

### Langkah 1: Konfigurasi Environment Variable
Buat file `.env` di root proyek sebelum melakukan build:
```env
VITE_SUPABASE_URL=https://xxxxxxxxxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```
*(Catatan: Jangan pernah menaruh `SERVICE_ROLE_KEY` di frontend React).*

### Langkah 2: Buat File `.htaccess`
Buat file bernama `.htaccess` di dalam folder `public/` proyek Anda agar saat proses build otomatis tersalin ke folder `dist/`. Isi dengan kode berikut:

```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteCond %{REQUEST_FILENAME} !-l
  RewriteRule . /index.html [L]
</IfModule>
```
*Fungsi: Mengarahkan semua request URL (misal: `dinkes.go.id/berita/judul-artikel`) kembali ke `index.html` agar ditangani oleh React Router.*

### Langkah 3: Proses Build Aplikasi
Jalankan perintah berikut di terminal komputer lokal Anda:
```bash
npm install
npm run build
```
Perintah ini akan menghasilkan folder `dist/` yang berisi file produksi yang sudah dioptimasi.

### Langkah 4: Upload ke cPanel
1. Masuk ke dashboard **cPanel** hosting Dinas Kesehatan.
2. Buka menu **File Manager**, lalu masuk ke direktori `public_html` (atau folder subdomain jika menggunakan subdomain seperti `dinkes.namakabupaten.go.id`).
3. Kompres seluruh **isi** di dalam folder `dist/` menjadi satu file `.zip` (pastikan file `index.html` dan `.htaccess` berada langsung di root zip, bukan di dalam sub-folder `dist`).
4. Klik **Upload** di File Manager cPanel, pilih file `.zip` tersebut.
5. Setelah selesai, klik kanan pada file `.zip` dan pilih **Extract**.
6. Pastikan pengaturan **Show Hidden Files** di File Manager cPanel aktif untuk memverifikasi bahwa file `.htaccess` sudah ada di dalam `public_html`.
7. Aktifkan **SSL (HTTPS)** melalui menu *SSL/TLS Status* atau *AutoSSL* di cPanel agar koneksi ke Supabase berjalan aman.

---

## 6. Standar & Rekomendasi Tambahan (Khusus Pemerintahan)

1. **Aksesibilitas (Disabilitas):** Tambahkan widget aksesibilitas sederhana di sudut layar (atur ukuran font, kontras tinggi, mode grayscale) sesuai standar website instansi pemerintah.
2. **Keamanan Form:** Terapkan **Cloudflare Turnstile** atau **Google reCAPTCHA** pada form Pengaduan Masyarakat dan halaman Login Admin untuk mencegah spam bot.
3. **Optimasi Gambar:** Gunakan format gambar `.webp` saat mengunggah foto berita ke Supabase Storage agar waktu muat halaman (PageSpeed) tetap cepat meski diakses melalui jaringan seluler lambat.
4. **Backup Berkala:** Aktifkan fitur backup otomatis pada Supabase dan cPanel secara berkala.