import { useState, useEffect } from 'react'
import { usePosts } from '../../hooks/usePosts'
import { supabase } from '../../config/supabase'
import { Newspaper, Trash2, Edit3, Plus, Search, ArrowRight, CloudUpload } from 'lucide-react'
import RichTextEditor from '../../components/admin/RichTextEditor'
import FileUploader from '../../components/admin/FileUploader'

export default function ManagePosts() {
  const { data: posts = [], isLoading } = usePosts({ published: false, limit: 50 })
  const [open, setOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState({
    title: '',
    slug: '',
    excerpt: '',
    content: '',
    thumbnail_url: '',
    category_id: '',
    is_published: true,
  })
  const [categories, setCategories] = useState([])
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    supabase.from('categories').select('*').order('name').then(({ data, error }) => {
      if (!error) setCategories(data ?? [])
    })
  }, [])

  const slugify = (text) => text.toLowerCase().replace(/[^\w\s-]/g, '').trim().replace(/\s+/g, '-')

  const openCreate = () => {
    setForm({ title: '', slug: '', excerpt: '', content: '', thumbnail_url: '', category_id: '', is_published: true })
    setEditing(null)
    setOpen(true)
  }

  const openEdit = (post) => {
    setForm({ ...post })
    setEditing(post)
    setOpen(true)
  }

  const save = async () => {
    setSaving(true)
    try {
      const payload = {
        title: form.title,
        slug: form.slug || slugify(form.title),
        excerpt: form.excerpt,
        content: form.content,
        thumbnail_url: form.thumbnail_url,
        category_id: form.category_id || null,
        is_published: form.is_published,
        updated_at: new Date().toISOString(),
      }
      if (editing) {
        await supabase.from('posts').update(payload).eq('id', editing.id)
      } else {
        payload.created_at = new Date().toISOString()
        await supabase.from('posts').insert([payload])
      }
      setOpen(false)
    } catch (err) {
      alert('Gagal menyimpan: ' + err.message)
    } finally {
      setSaving(false)
    }
  }

  const remove = async (id) => {
    if (!confirm('Hapus berita ini?')) return
    await supabase.from('posts').delete().eq('id', id)
  }

  if (isLoading) return <div className="py-10 text-center">Memuat...</div>

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-end gap-4">
        <div>
          <h1 className="text-2xl font-bold text-dinkes-dark">Manajemen Berita</h1>
          <p className="text-gray-600">Tambah, edit, atau hapus artikel dan berita kesehatan.</p>
        </div>
        <button
          onClick={openCreate}
          className="flex items-center gap-2 btn-primary"
        >
          <Plus className="w-4 h-4" /> Tambah Berita
        </button>
      </div>

      <div className="relative">
        <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
          <Search className="w-5 h-5 text-gray-400" />
        </div>
        <input
          type="text"
          placeholder="Cari berita..."
          className="block w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-dinkes-primary outline-none"
        />
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse border border-gray-200">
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
            {posts.map((post) => (
              <tr key={post.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-4 py-3">
                  <div className="font-medium text-gray-800">{post.title}</div>
                  <div className="text-xs text-gray-500">{post.slug}</div>
                </td>
                <td className="px-4 py-3 text-center">
                  <span className="text-xs px-2 py-1 rounded-full bg-gray-100 text-gray-600">
                    {post.categories?.name ?? 'Umum'}
                  </span>
                </td>
                <td className="px-4 py-3 text-center">
                  <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold ${
                    post.is_published ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'
                  }`}>
                    {post.is_published ? 'Terbit' : 'Draft'}
                  </span>
                </td>
                <td className="px-4 py-3 text-center text-sm text-gray-500">
                  {new Date(post.created_at).toLocaleDateString('id-ID')}
                </td>
                <td className="px-4 py-3 text-center">
                  <div className="flex items-center justify-center gap-2">
                    <button
                      onClick={() => openEdit(post)}
                      className="p-2 text-dinkes-primary hover:bg-dinkes-primary/10 rounded-lg" title="Edit"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => remove(post.id)}
                      className="p-2 text-red-500 hover:bg-red-50 rounded-lg" title="Hapus"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {posts.length === 0 && (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-gray-500">
                  Belum ada berita.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Modal Form */}
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm" onClick={() => setOpen(false)}>
        <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl p-6 md:p-8 m-4 max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
          <div className="flex justify-between items-start mb-6">
            <h3 className="text-xl font-bold text-dinkes-dark">{editing ? 'Edit Berita' : 'Tambah Berita'}</h3>
            <button onClick={() => setOpen(false)} className="text-gray-400 hover:text-gray-600">
              <span className="w-6 h-6 rounded-full flex items-center justify-center hover:bg-gray-100">&times;</span>
            </button>
          </div>

          <form onSubmit={(e) => { e.preventDefault(); save() }} className="space-y-5">
            <div className="grid md:grid-cols-2 gap-5">
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Judul Berita</label>
                <input
                  name="title"
                  value={form.title}
                  onChange={(e) => {
                    setForm({ ...form, title: e.target.value })
                    if (!form.slug) setForm({ ...form, slug: slugify(e.target.value) })
                  }}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-dinkes-primary outline-none"
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Slug URL</label>
                <input
                  name="slug"
                  value={form.slug}
                  onChange={(e) => setForm({ ...form, slug: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-dinkes-primary outline-none"
                  required
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Kategori</label>
              <select
                value={form.category_id}
                onChange={(e) => setForm({ ...form, category_id: e.target.value })}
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
                name="excerpt"
                value={form.excerpt}
                onChange={(e) => setForm({ ...form, excerpt: e.target.value })}
                rows="2"
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-dinkes-primary outline-none"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Isi Konten</label>
              <RichTextEditor value={form.content} onChange={(v) => setForm({ ...form, content: v })} />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Thumbnail (URL gambar)</label>
              <div className="flex gap-3">
                <input
                  name="thumbnail_url"
                  value={form.thumbnail_url}
                  onChange={(e) => setForm({ ...form, thumbnail_url: e.target.value })}
                  className="flex-1 px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-dinkes-primary outline-none"
                  placeholder="https://..."
                />
                <FileUploader onUpload={(url) => setForm({ ...form, thumbnail_url: url })} />
              </div>
            </div>
            <div className="flex items-center gap-3">
              <input
                id="publish"
                type="checkbox"
                checked={form.is_published}
                onChange={(e) => setForm({ ...form, is_published: e.target.checked })}
                className="rounded border-gray-300 text-dinkes-primary focus:ring-dinkes-primary"
              />
              <label htmlFor="publish" className="text-sm font-medium text-gray-700">
                Publish / Tampilkan di halaman publik
              </label>
            </div>
            <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="px-6 py-3 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50"
              >
                Batal
              </button>
              <button
                type="submit"
                disabled={saving}
                className="btn-primary disabled:opacity-50"
              >
                {saving ? 'Menyimpan...' : 'Simpan Berita'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

