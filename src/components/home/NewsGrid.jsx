import { useQuery } from '@tanstack/react-query'
import { supabase } from '../../config/supabase'
import { Link } from 'react-router-dom'
import { Newspaper, Clock, MapPin } from 'lucide-react'

const categoryIcons = {
  'Info Sehat': Newspaper,
  'Kegiatan Dinas': Clock,
  Pengumuman: MapPin,
}

// Data berita dummy (temporary) untuk tampilan awal sebelum Supabase dikonfigurasi
const dummyPosts = [
  {
    id: 'dummy-1',
    title: 'Vaksinasi Massal Anak Usia Dini Dimulai',
    excerpt: 'Dinas Kesehatan meluncurkan program vaksinasi massal untuk anak usia dini guna mencegah penyakit menular.',
    slug: 'vaksinasi-masalkan-anak-usia-dini',
    category: { name: 'Kegiatan Dinas', slug: 'kegiatan-dinas' },
    thumbnail_url: 'https://images.unsplash.com/photo-1589787803203-3ad07d5a34f0?w=600&q=80',
    views: 1240,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    is_published: true,
    content: '<p>Dinas Kesehatan resmi meluncurkan program vaksinasi massal untuk anak usia dini. Program ini bertujuan untuk mencegah berbagai penyakit menular yang dapat dicegah melalui vaksinasi.</p>',
  },
  {
    id: 'dummy-2',
    title: 'Penyuluhan Gizi Seimbang di Puskesmas',
    excerpt: 'Edukasi gizi seimbang diberikan kepada masyarakat di seluruh Puskesmas kerja Dinas Kesehatan.',
    slug: 'penyuluhan-gizi-seimbang',
    category: { name: 'Info Sehat', slug: 'info-sehat' },
    thumbnail_url: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=600&q=80',
    views: 890,
    created_at: new Date(Date.now() - 86400000 * 2).toISOString(),
    updated_at: new Date(Date.now() - 86400000 * 2).toISOString(),
    is_published: true,
    content: '<p>Penyuluhan gizi seimbang rutin diadakan di seluruh Puskesmas untuk meningkatkan kesadaran masyarakat akan pentingnya pola makan sehat.</p>',
  },
  {
    id: 'dummy-3',
    title: 'Pengumuman Jadwal Pemeriksaan Kesehatan Gratis',
    excerpt: 'Jadwal pemeriksaan kesehatan gratis bulan ini telah tersedia. Kunjungi Puskesmas terdekat Anda.',
    slug: 'pengumuman-pemeriksaan-gratis',
    category: { name: 'Pengumuman', slug: 'pengumuman' },
    thumbnail_url: 'https://images.unsplash.com/photo-1551082805-d347154075ae?w=600&q=80',
    views: 560,
    created_at: new Date(Date.now() - 86400000 * 5).toISOString(),
    updated_at: new Date(Date.now() - 86400000 * 5).toISOString(),
    is_published: true,
    content: '<p>Dinas Kesehatan mengumumkan jadwal pemeriksaan kesehatan gratis bagi masyarakat. Pemeriksaan meliputi tekanan darah, gula darah, dan kolesterol.</p>',
  },
]

const supabaseConfigured =
  !!import.meta.env.VITE_SUPABASE_URL &&
  !!import.meta.env.VITE_SUPABASE_ANON_KEY &&
  import.meta.env.VITE_SUPABASE_URL.includes('supabase.co')

const fetchPosts = async () => {
  const { data, error } = await supabase
    .from('posts')
    .select(`
      *,
      categories (name, slug)
    `)
    .eq('is_published', true)
    .order('created_at', { ascending: false })
    .limit(6)
  if (error) throw error
  return data ?? []
}

export default function NewsGrid() {
  const { data: posts = [], isLoading, error } = useQuery({
    queryKey: ['posts'],
    queryFn: fetchPosts,
    enabled: supabaseConfigured,
    retry: 0,
  })

  // Gunakan data dummy jika Supabase belum dikonfigurasi atau query gagal
  const displayPosts = posts.length > 0 ? posts : dummyPosts
  const useDummy = posts.length === 0

  // Jika Supabase belum dikonfigurasi, tampilkan dummy segera tanpa loading
  if (!supabaseConfigured) {
    return (
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-8">
            <div>
              <h2 className="section-title">Berita & Artikel Kesehatan</h2>
              <p className="text-gray-600">Informasi terbaru dari Dinas Kesehatan.</p>
            </div>
            <Link
              to="#"
              className="text-sm font-medium text-dinkes-primary hover:underline flex items-center gap-1"
            >
              Lihat Semua <span>→</span>
            </Link>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {dummyPosts.map((post) => {
              const Icon = categoryIcons[post.category.name] || Newspaper
              return (
                <Link
                  key={post.id}
                  to={`/berita/${post.slug}`}
                  className="card hover:shadow-lg transition-shadow group"
                >
                  {post.thumbnail_url ? (
                    <div className="h-48 bg-gray-200 rounded-lg overflow-hidden mb-4">
                      <img
                        src={post.thumbnail_url}
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        loading="lazy"
                      />
                    </div>
                  ) : (
                    <div className="h-48 bg-gray-100 rounded-lg flex items-center justify-center mb-4">
                      <Newspaper className="w-12 h-12 text-gray-400" />
                    </div>
                  )}
                  <div className="flex items-center gap-2 mb-2">
                    <Icon className="w-4 h-4 text-dinkes-primary" />
                    <span className="text-xs font-semibold text-dinkes-dark uppercase tracking-wider">
                      {post.category.name}
                    </span>
                  </div>
                  <h3 className="font-bold text-dinkes-dark mb-2 line-clamp-2 group-hover:text-dinkes-primary transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-gray-600 text-sm line-clamp-2 mb-4">{post.excerpt}</p>
                  <div className="flex items-center justify-between text-xs text-gray-400">
                    <span>{new Date(post.created_at).toLocaleDateString('id-ID')}</span>
                    <span>{post.views} kali dibaca</span>
                  </div>
                </Link>
              )
            })}
          </div>
          <div className="mt-6 p-4 rounded-lg bg-yellow-50 border border-yellow-200 text-yellow-800 text-sm flex items-center gap-3">
            <Newspaper className="w-5 h-5" />
            <span>
              Menampilkan data contoh (dummy). Isi file <code className="font-mono text-xs">.env</code> dengan
              <code className="font-mono text-xs">VITE_SUPABASE_URL</code> dan
              <code className="font-mono text-xs">VITE_SUPABASE_ANON_KEY</code>, lalu jalankan
              <code className="font-mono text-xs">database_schema.sql</code> di Supabase untuk data asli.
            </span>
          </div>
        </div>
      </section>
    )
  }

  if (isLoading) {
    return (
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="section-title">Berita & Artikel Kesehatan</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="card p-6 animate-pulse">
                <div className="h-48 bg-gray-200 rounded-lg mb-4" />
                <h3 className="h-6 bg-gray-200 rounded w-3/4 mb-2" />
                <p className="h-4 bg-gray-200 rounded w-1/2" />
              </div>
            ))}
          </div>
        </div>
      </section>
    )
  }

  if (error) {
    // Fallback ke dummy data jika query gagal
    return (
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-8">
            <div>
              <h2 className="section-title">Berita & Artikel Kesehatan</h2>
              <p className="text-gray-600">Informasi terbaru dari Dinas Kesehatan.</p>
            </div>
            <Link
              to="#"
              className="text-sm font-medium text-dinkes-primary hover:underline flex items-center gap-1"
            >
              Lihat Semua <span>→</span>
            </Link>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {dummyPosts.map((post) => {
              const Icon = categoryIcons[post.category.name] || Newspaper
              return (
                <Link
                  key={post.id}
                  to={`/berita/${post.slug}`}
                  className="card hover:shadow-lg transition-shadow group"
                >
                  {post.thumbnail_url ? (
                    <div className="h-48 bg-gray-200 rounded-lg overflow-hidden mb-4">
                      <img
                        src={post.thumbnail_url}
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        loading="lazy"
                      />
                    </div>
                  ) : (
                    <div className="h-48 bg-gray-100 rounded-lg flex items-center justify-center mb-4">
                      <Newspaper className="w-12 h-12 text-gray-400" />
                    </div>
                  )}
                  <div className="flex items-center gap-2 mb-2">
                    <Icon className="w-4 h-4 text-dinkes-primary" />
                    <span className="text-xs font-semibold text-dinkes-dark uppercase tracking-wider">
                      {post.category.name}
                    </span>
                  </div>
                  <h3 className="font-bold text-dinkes-dark mb-2 line-clamp-2 group-hover:text-dinkes-primary transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-gray-600 text-sm line-clamp-2 mb-4">{post.excerpt}</p>
                  <div className="flex items-center justify-between text-xs text-gray-400">
                    <span>{new Date(post.created_at).toLocaleDateString('id-ID')}</span>
                    <span>{post.views} kali dibaca</span>
                  </div>
                </Link>
              )
            })}
          </div>
          <div className="mt-6 p-4 rounded-lg bg-yellow-50 border border-yellow-200 text-yellow-800 text-sm flex items-center gap-3">
            <Newspaper className="w-5 h-5" />
            <span>Gagal memuat data dari Supabase. Menampilkan data contoh (dummy).</span>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-8">
          <div>
            <h2 className="section-title">Berita & Artikel Kesehatan</h2>
            <p className="text-gray-600">Informasi terbaru dari Dinas Kesehatan.</p>
          </div>
          <Link
            to="#"
            className="text-sm font-medium text-dinkes-primary hover:underline flex items-center gap-1"
          >
            Lihat Semua <span>→</span>
          </Link>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayPosts.map((post) => {
            const Icon = categoryIcons[post.categories?.name] || Newspaper
            return (
              <Link
                key={post.id}
                to={`/berita/${post.slug}`}
                className="card hover:shadow-lg transition-shadow group"
              >
                {post.thumbnail_url ? (
                  <div className="h-48 bg-gray-200 rounded-lg overflow-hidden mb-4">
                    <img
                      src={post.thumbnail_url}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      loading="lazy"
                    />
                  </div>
                ) : (
                  <div className="h-48 bg-gray-100 rounded-lg flex items-center justify-center mb-4">
                    <Newspaper className="w-12 h-12 text-gray-400" />
                  </div>
                )}
                <div className="flex items-center gap-2 mb-2">
                  <Icon className="w-4 h-4 text-dinkes-primary" />
                  <span className="text-xs font-semibold text-dinkes-dark uppercase tracking-wider">
                    {post.categories?.name || 'Umum'}
                  </span>
                </div>
                <h3 className="font-bold text-dinkes-dark mb-2 line-clamp-2 group-hover:text-dinkes-primary transition-colors">
                  {post.title}
                </h3>
                <p className="text-gray-600 text-sm line-clamp-2 mb-4">{post.excerpt ?? ''}</p>
                <div className="flex items-center justify-between text-xs text-gray-400">
                  <span>{new Date(post.created_at).toLocaleDateString('id-ID')}</span>
                  <span>{post.views ?? 0} kali dibaca</span>
                </div>
              </Link>
            )
          })}
          {displayPosts.length === 0 && (
            <div className="lg:col-span-3 text-center py-12 text-gray-500">
              Belum ada berita yang dipublish.
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
