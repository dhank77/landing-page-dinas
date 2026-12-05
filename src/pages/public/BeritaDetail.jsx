import { useParams } from 'react-router-dom'
import { usePostBySlug } from '../../hooks/usePosts'
import { useEffect } from 'react'
import { Newspaper, Clock, User, Tag } from 'lucide-react'

export default function BeritaDetail() {
  const { slug } = useParams()
  const { data: post, isLoading, error } = usePostBySlug(slug)

  useEffect(() => {
    // TODO: increment views via RPC when post loaded
  }, [post?.id])

  if (isLoading) {
    return (
      <section className="py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="animate-pulse h-96 bg-gray-200 rounded-xl mb-6" />
          <div className="animate-pulse h-6 bg-gray-200 rounded w-1/2 mb-3" />
          <div className="animate-pulse h-4 bg-gray-200 rounded w-3/4" />
        </div>
      </section>
    )
  }

  if (error || !post) {
    return (
      <section className="py-16 text-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-dinkes-dark mb-4">Berita Tidak Ditemukan</h2>
          <p className="text-gray-600">Artikel yang Anda cari tidak tersedia atau telah dihilangkan.</p>
        </div>
      </section>
    )
  }

  return (
    <section className="py-16 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <article className="card overflow-hidden">
          {post.thumbnail_url ? (
            <img src={post.thumbnail_url} alt={post.title} className="w-full h-64 object-cover" />
          ) : (
            <div className="h-64 bg-gray-100 flex items-center justify-center">
              <Newspaper className="w-16 h-16 text-gray-400" />
            </div>
          )}
          <div className="p-6 md:p-8">
            <div className="flex flex-wrap items-center gap-2 mb-4 text-xs text-gray-500">
              <span>{new Date(post.created_at).toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
              <span>/</span>
              <span>{post.categories?.name ?? 'Umum'}</span>
              <span>/</span>
              <span>{post.views ?? 0} dibaca</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-dinkes-dark mb-6 leading-tight">{post.title}</h1>
            <div className="prose prose-lg text-gray-700 leading-relaxed mb-8" dangerouslySetInnerHTML={{ __html: post.content }} />
            <div className="border-t border-gray-100 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
              <div className="flex items-center gap-2">
                <User className="w-4 h-4" />
                <span>Dinas Kesehatan</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span>{new Date(post.updated_at ?? post.created_at).toLocaleDateString('id-ID')}</span>
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  )
}

