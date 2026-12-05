-- ============================================================================
-- Skema Database Website Landing Page Dinas Kesehatan
-- Jalankan di Supabase Dashboard > SQL Editor
-- ============================================================================

-- Ekstensi untuk UUID
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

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

-- Fungsi untuk meningkatkan jumlah views berita
CREATE OR REPLACE FUNCTION increment_post_views(post_id UUID)
RETURNS VOID AS $$
BEGIN
  UPDATE posts SET views = views + 1 WHERE id = post_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 3. Tabel Layanan Publik
CREATE TABLE services (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title VARCHAR(150) NOT NULL,
  slug VARCHAR(150) UNIQUE NOT NULL,
  icon_name VARCHAR(50),
  short_desc TEXT,
  requirements TEXT,
  procedure TEXT,
  external_link TEXT,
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
  contact_info VARCHAR(100) NOT NULL,
  subject VARCHAR(200) NOT NULL,
  message TEXT NOT NULL,
  status VARCHAR(20) DEFAULT 'pending',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================================
-- Row Level Security (RLS)
-- ============================================================================

ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE services ENABLE ROW LEVEL SECURITY;
ALTER TABLE health_facilities ENABLE ROW LEVEL SECURITY;
ALTER TABLE documents ENABLE ROW LEVEL SECURITY;
ALTER TABLE complaints ENABLE ROW LEVEL SECURITY;

-- Public read (anon) pada tabel publik
CREATE POLICY "Public read categories" ON categories FOR SELECT TO anon USING (true);
CREATE POLICY "Public read published posts" ON posts FOR SELECT TO anon USING (is_published = true);
CREATE POLICY "Public read services" ON services FOR SELECT TO anon USING (true);
CREATE POLICY "Public read health_facilities" ON health_facilities FOR SELECT TO anon USING (true);
CREATE POLICY "Public read documents" ON documents FOR SELECT TO anon USING (true);

-- Public insert hanya pada complaints (masyarakat dapat mengirim pengaduan tanpa login)
CREATE POLICY "Public insert complaints" ON complaints FOR INSERT TO anon WITH CHECK (true);

-- Admin full access (authenticated) untuk seluruh tabel CMS
CREATE POLICY "Admin all categories" ON categories FOR ALL TO authenticated USING (true);
CREATE POLICY "Admin all posts" ON posts FOR ALL TO authenticated USING (true);
CREATE POLICY "Admin all services" ON services FOR ALL TO authenticated USING (true);
CREATE POLICY "Admin all health_facilities" ON health_facilities FOR ALL TO authenticated USING (true);
CREATE POLICY "Admin all documents" ON documents FOR ALL TO authenticated USING (true);
CREATE POLICY "Admin all complaints" ON complaints FOR ALL TO authenticated USING (true);

-- ============================================================================
-- Seed data awal (contoh)
-- ============================================================================

INSERT INTO categories (name, slug) VALUES
  ('Info Sehat', 'info-sehat'),
  ('Kegiatan Dinas', 'kegiatan-dinas'),
  ('Pengumuman', 'pengumuman')
ON CONFLICT (slug) DO NOTHING;

INSERT INTO services (title, slug, icon_name, short_desc, order_index) VALUES
  ('Cek Antrean Puskesmas', 'cek-antrean-puskesmas', 'Activity', 'Lihat antrean realtime di Puskesmas terdekat.', 1),
  ('Perizinan Tenaga Kesehatan (SIP/STR)', 'perizinan-tenaga-kesehatan', 'UserCheck', 'SIP, STR, dan perizinan praktik tenaga kesehatan.', 2),
  ('Layanan Pengaduan Masyarakat', 'layanan-pengaduan', 'Mail', 'Ajukan aspirasi dan pengaduan masyarakat.', 3),
  ('Cek Data Kesehatan', 'cek-data-kesehatan', 'ShieldCheck', 'Informasi data kesehatan masyarakat.', 4)
ON CONFLICT (slug) DO NOTHING;

-- ============================================================================
-- Selesai
-- ============================================================================
