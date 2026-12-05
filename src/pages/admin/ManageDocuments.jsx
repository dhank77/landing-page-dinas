import { useState, useEffect } from 'react'
import { FileText, Trash2, Download, Plus, Search, Edit3 } from 'lucide-react'
import { supabase } from '../../config/supabase'
import FileUploader from '../../components/admin/FileUploader'

const BUCKET = 'documents'

export default function ManageDocuments() {
  const [documents, setDocuments] = useState([])
  const [loading, setLoading] = useState(true)
  const [open, setOpen] = useState(false)
  const [form, setForm] = useState({
    title: '',
    category: '',
    file_url: '',
    file_size: '',
    published_year: '',
  })
  const [editing, setEditing] = useState(null)
  const [saving, setSaving] = useState(false)

  const fetchDocs = async () => {
    const { data, error } = await supabase.from('documents').select('*').order('created_at', { ascending: false })
    if (!error) setDocuments(data ?? [])
    setLoading(false)
  }

  useEffect(() => {
    fetchDocs()
  }, [])

  const openCreate = () => {
    setForm({ title: '', category: '', file_url: '', file_size: '', published_year: '' })
    setEditing(null)
    setOpen(true)
  }

  const openEdit = (doc) => {
    setForm({ ...doc })
    setEditing(doc)
    setOpen(true)
  }

  const save = async () => {
    setSaving(true)
    try {
      const payload = {
        title: form.title,
        category: form.category,
        file_url: form.file_url,
        file_size: form.file_size,
        published_year: form.published_year ? parseInt(form.published_year) : null,
      }
      if (editing) {
        await supabase.from('documents').update(payload).eq('id', editing.id)
      } else {
        await supabase.from('documents').insert([payload])
      }
      setOpen(false)
      fetchDocs()
    } catch (err) {
      alert('Gagal menyimpan: ' + err.message)
    } finally {
      setSaving(false)
    }
  }

  const remove = async (id) => {
    if (!confirm('Hapus dokumen ini?')) return
    await supabase.from('documents').delete().eq('id', id)
    fetchDocs()
  }

  const cats = ['Profil Kesehatan', 'Peraturan', 'Laporan Keuangan', 'Renstra', 'Lakip']

  if (loading) return <div className="py-10 text-center">Memuat...</div>

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-end gap-4">
        <div>
          <h1 className="text-2xl font-bold text-dinkes-dark">Manajemen Dokumen PPID</h1>
          <p className="text-gray-600">Unggah dan kelola dokumen publik dalam format PDF.</p>
        </div>
        <button onClick={openCreate} className="flex items-center gap-2 btn-primary">
          <Plus className="w-4 h-4" /> Unggah Dokumen
        </button>
      </div>

      <div className="relative">
        <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
          <Search className="w-5 h-5 text-gray-400" />
        </div>
        <input
          type="text"
          placeholder="Cari dokumen..."
          className="block w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-dinkes-primary outline-none"
        />
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse border border-gray-200">
          <thead>
            <tr className="bg-gray-50 text-gray-600 text-xs uppercase border-b border-gray-200">
              <th className="px-4 py-3">Judul</th>
              <th className="px-4 py-3 text-center">Kategori</th>
              <th className="px-4 py-3 text-center">Tahun</th>
              <th className="px-4 py-3 text-center">Ukuran</th>
              <th className="px-4 py-3 text-center">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {documents.map((doc) => (
              <tr key={doc.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-4 py-3 font-medium text-gray-800">{doc.title}</td>
                <td className="px-4 py-3 text-center">
                  <span className="text-xs px-2 py-1 rounded-full bg-gray-100 text-gray-600">{doc.category}</span>
                </td>
                <td className="px-4 py-3 text-center text-sm text-gray-500">{doc.published_year ?? '-'}</td>
                <td className="px-4 py-3 text-center text-sm text-gray-500">{doc.file_size ?? '-'}</td>
                <td className="px-4 py-3 text-center">
                  <div className="flex items-center justify-center gap-2">
                    <a href={doc.file_url} target="_blank" rel="noopener noreferrer" className="p-2 text-dinkes-primary hover:bg-dinkes-primary/10 rounded-lg" title="Buka">
                      <Download className="w-4 h-4" />
                    </a>
                    <button onClick={() => openEdit(doc)} className="p-2 text-dinkes-primary hover:bg-dinkes-primary/10 rounded-lg" title="Edit">
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button onClick={() => remove(doc.id)} className="p-2 text-red-500 hover:bg-red-50 rounded-lg" title="Hapus">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {documents.length === 0 && (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-gray-500">
                  Belum ada dokumen.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm" onClick={() => setOpen(false)}>
        <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6 m-4 max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
          <div className="flex justify-between items-start mb-6">
            <h3 className="text-xl font-bold text-dinkes-dark">{editing ? 'Edit Dokumen' : 'Tambah Dokumen'}</h3>
            <button onClick={() => setOpen(false)} className="text-gray-400 hover:text-gray-600">
              <span className="w-6 h-6 rounded-full flex items-center justify-center hover:bg-gray-100">&times;</span>
            </button>
          </div>

          <form onSubmit={(e) => { e.preventDefault(); save() }} className="space-y-5">
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Judul Dokumen</label>
              <input
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-dinkes-primary outline-none"
                required
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Kategori</label>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-dinkes-primary outline-none"
              >
                {cats.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div className="grid md:grid-cols-2 gap-5">
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Tahun Terbit</label>
                <input
                  type="number"
                  value={form.published_year}
                  onChange={(e) => setForm({ ...form, published_year: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-dinkes-primary outline-none"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Ukuran File (mis. 2.4 MB)</label>
                <input
                  value={form.file_size}
                  onChange={(e) => setForm({ ...form, file_size: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-dinkes-primary outline-none"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">URL File (dari Storage)</label>
              <div className="flex gap-3">
                <input
                  value={form.file_url}
                  onChange={(e) => setForm({ ...form, file_url: e.target.value })}
                  className="flex-1 px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-dinkes-primary outline-none"
                  placeholder="https://..."
                />
                <FileUploader onUpload={(url) => setForm({ ...form, file_url: url })} acceptedTypes=".pdf" />
              </div>
            </div>
            <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
              <button type="button" onClick={() => setOpen(false)} className="px-6 py-3 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50">
                Batal
              </button>
              <button type="submit" disabled={saving} className="btn-primary disabled:opacity-50">
                {saving ? 'Menyimpan...' : 'Simpan Dokumen'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}



