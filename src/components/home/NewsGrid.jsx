import { useQuery } from '@tanstack/react-query'
import { supabase } from '../../config/supabase'
import { Link } from 'react-router-dom'
import { Newspaper, Clock, MapPin } from 'lucide-react'

const categoryIcons = {
  'Info Sehat': Newspaper,
  'Kegiatan Dinas': Clock,
  Pengumuman: MapPin,
}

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
  })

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
    return (
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="section-title">Berita & Artikel Kesehatan</h2>
          </div>
          <div className="text-center text-gray-500">Gagal memuat berita. Silakan coba lagi nanti.</div>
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
          {posts.map((post) => {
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
          {posts.length === 0 && (
            <div className="lg:col-span-3 text-center py-12 text-gray-500">
              Belum ada berita yang dipublish.
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

