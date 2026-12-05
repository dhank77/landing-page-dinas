import { useState, useEffect, useMemo } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { usePosts } from '../../hooks/usePosts'
import { supabase } from '../../config/supabase'
import { Newspaper, Trash2, Edit3, Plus, Search, Eye, X, AlertCircle, CheckCircle2 } from 'lucide-react'
import RichTextEditor from '../../components/admin/RichTextEditor'
import FileUploader from '../../components/admin/FileUploader'

const emptyForm = {
  title: '',
  slug: '',
  excerpt: '',
  content: '',
  thumbnail_url: '',
  category_id: '',
  is_published: true,
}

export default function ManagePosts() {
  const queryClient = useQueryClient()
  const { data: posts = [], isLoading, error } = usePosts({ published: false, limit: 100 })
  const [open, setOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(emptyForm)
  const [categories, setCategories] = useState([])
  const [saving, setSaving] = useState(false)
  const [search, setSearch] = useState('')
  const [toast, setToast] = useState(null) // { type, message }
  const [deleting, setDeleting] = useState(null)

  useEffect(() => {
    supabase.from('categories').select('*').order('name').then(({ data, error }) => {
      if (!error) setCategories(data ?? [])
    })
  }, [])

  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(null), 4000)
    return () => clearTimeout(t)
  }, [toast])

  const slugify = (text) =>
    text.toLowerCase().replace(/[^\w\s-]/g, '').trim().replace(/\s+/g, '-')

  const openCreate = () => {
    setForm(emptyForm)
    setEditing(null)
    setOpen(true)
  }

  const openEdit = (post) => {
    setForm({
      title: post.title ?? '',
      slug: post.slug ?? '',
      excerpt: post.excerpt ?? '',
      content: post.content ?? '',
      thumbnail_url: post.thumbnail_url ?? '',
      category_id: post.category_id ?? '',
      is_published: post.is_published ?? true,
    })
    setEditing(post)
    setOpen(true)
  }

  const closeModal = () => {
    if (saving) return
    setOpen(false)
    setEditing(null)
  }

  const save = async (e) => {
    e?.preventDefault()
    setSaving(true)
    try {
      const payload = {
        title: form.title,
        slug: form.slug || slugify(form.title),
        excerpt: form.excerpt || null,
        content: form.content || '',
        thumbnail_url: form.thumbnail_url || null,
        category_id: form.category_id || null,
        is_published: form.is_published,
        updated_at: new Date().toISOString(),
      }

      let result
      if (editing) {
        result = await supabase.from('posts').update(payload).eq('id', editing.id).select().single()
      } else {
        payload.created_at = new Date().toISOString()
        result = await supabase.from('posts').insert([payload]).select().single()
      }

      if (result.error) throw result.error

      await queryClient.invalidateQueries({ queryKey: ['posts'] })
      setToast({ type: 'success', message: editing ? 'Berita berhasil diperbarui.' : 'Berita berhasil ditambahkan.' })
      closeModal()
    } catch (err) {
      setToast({ type: 'error', message: 'Gagal menyimpan: ' + (err?.message ?? 'unknown') })
    } finally {
      setSaving(false)
    }
  }

  const remove = async (post) => {
    if (!window.confirm(`Hapus berita "${post.title}"? Tindakan ini tidak dapat dibatalkan.`)) return
    setDeleting(post.id)
    try {
      const { error } = await supabase.from('posts').delete().eq('id', post.id)
      if (error) throw error
      await queryClient.invalidateQueries({ queryKey: ['posts'] })
      setToast({ type: 'success', message: 'Berita berhasil dihapus.' })
    } catch (err) {
      setToast({ type: 'error', message: 'Gagal menghapus: ' + (err?.message ?? 'unknown') })
    } finally {
      setDeleting(null)
    }
  }

  const togglePublish = async (post) => {
    try {
      const { error } = await supabase
        .from('posts')
        .update({ is_published: !post.is_published, updated_at: new Date().toISOString() })
        .eq('id', post.id)
      if (error) throw error
      await queryClient.invalidateQueries({ queryKey: ['posts'] })
      setToast({ type: 'success', message: post.is_published ? 'Berita dijadikan draft.' : 'Berita dipublish.' })
    } catch (err) {
      setToast({ type: 'error', message: 'Gagal mengubah status: ' + (err?.message ?? 'unknown') })
    }
  }

  const filteredPosts = useMemo(() => {
    const q = search.trim().toLowerCase()
    if (!q) return posts
    return posts.filter(
      (p) =>
        p.title?.toLowerCase().includes(q) ||
        p.slug?.toLowerCase().includes(q) ||
        p.categories?.name?.toLowerCase().includes(q),
    )
  }, [posts, search])

  const formatDate = (d) => {
    if (!d) return '-'
    const date = new Date(d)
    return isNaN(date.getTime()) ? '-' : date.toLocaleDateString('id-ID')
  }

  return (
    <div className="space-y-6">
      {/* Toast */}
      {toast && (
        <div
          className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm border ${
            toast.type === 'success'
              ? 'bg-green-50 border-green-200 text-green-800'
              : 'bg-red-50 border-red-200 text-red-800'
          }`}
        >
          {toast.type === 'success' ? (
            <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
          ) : (
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
          )}
          <span className="flex-1">{toast.message}</span>
          <button onClick={() => setToast(null)} className="opacity-60 hover:opacity-100">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 className="text-2xl font-bold text-dinkes-dark">Manajemen Berita</h1>
          <p className="text-gray-600">
            Tambah, edit, hapus, dan atur status publikasi artikel kesehatan.
          </p>
        </div>
        <button onClick={openCreate} className="flex items-center gap-2 btn-primary">
          <Plus className="w-4 h-4" /> Tambah Berita
        </button>
      </div>

      {/* Search + count */}
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
        <div className="relative w-full sm:max-w-sm">
          <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
            <Search className="w-5 h-5 text-gray-400" />
          </div>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari judul, slug, atau kategori..."
            className="block w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-dinkes-primary outline-none"
          />
        </div>
        <span className="text-sm text-gray-500 whitespace-nowrap">
          {filteredPosts.length} berita ditemukan
        </span>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-x-auto shadow-sm">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 text-gray-600 text-xs uppercase border-b border-gray-200">
              <th className="px-4 py-3">Judul</th>
              <th className="px-4 py-3 text-center">Kategori</th>
              <th className="px-4 py-3 text-center">Status</th>
              <th className="px-4 py-3 text-center">Dibuat</th>
              <th className="px-4 py-3 text-center">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {isLoading && (
              <tr>
                <td colSpan={5} className="px-4 py-10 text-center text-gray-500">
                  Memuat berita...
                </td>
              </tr>
            )}
            {error && (
              <tr>
                <td colSpan={5} className="px-4 py-10 text-center text-red-600">
                  Gagal memuat berita: {error?.message}
                </td>
              </tr>
            )}
            {!isLoading && !error && filteredPosts.length === 0 && (
              <tr>
                <td colSpan={5} className="px-4 py-10 text-center text-gray-500">
                  {search ? 'Tidak ada berita yang cocok.' : 'Belum ada berita. Klik "Tambah Berita".'}
                </td>
              </tr>
            )}
            {filteredPosts.map((post) => (
              <tr key={post.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    {post.thumbnail_url ? (
                      <img
                        src={post.thumbnail_url}
                        alt=""
                        className="w-12 h-12 rounded-lg object-cover flex-shrink-0"
                      />
                    ) : (
                      <div className="w-12 h-12 rounded-lg bg-gray-100 flex items-center justify-center flex-shrink-0">
                        <Newspaper className="w-5 h-5 text-gray-400" />
                      </div>
                    )}
                    <div className="min-w-0">
                      <div className="font-medium text-gray-800 truncate max-w-xs">{post.title}</div>
                      <div className="text-xs text-gray-500 truncate max-w-xs">{post.slug}</div>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3 text-center">
                  <span className="text-xs px-2 py-1 rounded-full bg-gray-100 text-gray-600">
                    {post.categories?.name ?? 'Umum'}
                  </span>
                </td>
                <td className="px-4 py-3 text-center">
                  <button
                    onClick={() => togglePublish(post)}
                    title="Klik untuk mengubah status"
                    className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold ${
                      post.is_published
                        ? 'bg-green-100 text-green-700 hover:bg-green-200'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {post.is_published ? 'Terbit' : 'Draft'}
                  </button>
                </td>
                <td className="px-4 py-3 text-center text-sm text-gray-500">
                  {formatDate(post.created_at)}
                </td>
                <td className="px-4 py-3 text-center">
                  <div className="flex items-center justify-center gap-1">
                    <a
                      href={`/berita/${post.slug}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 text-gray-500 hover:bg-gray-100 rounded-lg"
                      title="Lihat di halaman publik"
                    >
                      <Eye className="w-4 h-4" />
                    </a>
                    <button
                      onClick={() => openEdit(post)}
                      className="p-2 text-dinkes-primary hover:bg-dinkes-primary/10 rounded-lg"
                      title="Edit"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => remove(post)}
                      disabled={deleting === post.id}
                      className="p-2 text-red-500 hover:bg-red-50 rounded-lg disabled:opacity-40"
                      title="Hapus"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal Form */}
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) closeModal()
          }}
        >
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl p-6 md:p-8 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h3 className="text-xl font-bold text-dinkes-dark">
                  {editing ? 'Edit Berita' : 'Tambah Berita'}
                </h3>
                <p className="text-sm text-gray-500 mt-1">
                  Isi detail artikel di bawah ini.
                </p>
              </div>
              <button
                type="button"
                onClick={closeModal}
                className="text-gray-400 hover:text-gray-600 p-1"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <form onSubmit={save} className="space-y-5">
              <div className="grid md:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Judul Berita *</label>
                  <input
                    value={form.title}
                    onChange={(e) => {
                      const title = e.target.value
                      setForm((f) => ({
                        ...f,
                        title,
                        slug: f.slug || slugify(title),
                      }))
                    }}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-dinkes-primary outline-none"
                    placeholder="Judul artikel"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Slug URL *</label>
                  <input
                    value={form.slug}
                    onChange={(e) => setForm((f) => ({ ...f, slug: e.target.value }))}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-dinkes-primary outline-none"
                    placeholder="slug-artikel"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Kategori</label>
                <select
                  value={form.category_id}
                  onChange={(e) => setForm((f) => ({ ...f, category_id: e.target.value }))}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-dinkes-primary outline-none"
                >
                  <option value="">Pilih kategori</option>
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Excerpt (Ringkasan)</label>
                <textarea
                  value={form.excerpt}
                  onChange={(e) => setForm((f) => ({ ...f, excerpt: e.target.value }))}
                  rows="2"
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-dinkes-primary outline-none"
                  placeholder="Ringkasan singkat artikel..."
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Isi Konten *</label>
                <RichTextEditor
                  value={form.content}
                  onChange={(v) => setForm((f) => ({ ...f, content: v }))}
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Thumbnail (URL gambar)</label>
                {form.thumbnail_url && (
                  <div className="relative mb-2">
                    <img
                      src={form.thumbnail_url}
                      alt="Pratinjau thumbnail"
                      className="h-32 w-full object-cover rounded-lg"
                    />
                    <button
                      type="button"
                      onClick={() => setForm((f) => ({ ...f, thumbnail_url: '' }))}
                      className="absolute top-2 right-2 p-1 bg-white/90 rounded-full text-gray-600 hover:text-red-600"
                      title="Hapus thumbnail"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                )}
                <input
                  value={form.thumbnail_url}
                  onChange={(e) => setForm((f) => ({ ...f, thumbnail_url: e.target.value }))}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-dinkes-primary outline-none mb-2"
                  placeholder="https://... (atau unggah di bawah)"
                />
                <FileUploader
                  onUpload={(url) => setForm((f) => ({ ...f, thumbnail_url: url }))}
                  acceptedTypes=".jpg,.jpeg,.png,.webp"
                />
              </div>

              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.is_published}
                  onChange={(e) => setForm((f) => ({ ...f, is_published: e.target.checked }))}
                  className="rounded border-gray-300 text-dinkes-primary focus:ring-dinkes-primary"
                />
                <span className="text-sm font-medium text-gray-700">
                  Publish / tampilkan di halaman publik
                </span>
              </label>

              <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
                <button
                  type="button"
                  onClick={closeModal}
                  className="px-6 py-3 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50"
                >
                  Batal
                </button>
                <button type="submit" disabled={saving} className="btn-primary disabled:opacity-50">
                  {saving ? 'Menyimpan...' : editing ? 'Simpan Perubahan' : 'Simpan Berita'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
