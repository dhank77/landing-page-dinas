import { useState, useEffect } from 'react'
import { LayoutDashboard, Newspaper, FileText, Users, Activity, ShieldCheck } from 'lucide-react'

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    posts: 0,
    services: 0,
    facilities: 0,
    complaints: 0,
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [p, s, f, c] = await Promise.all([
          fetch('/api/.well-known/stats').then(r => r.json()).catch(() => ({ count: 0 })),
        ])
        setStats({ posts: p.count || 0, services: 0, facilities: 0, complaints: 0 })
      } catch (e) {
        // ignore
      } finally {
        setLoading(false)
      }
    }
    fetchStats()
  }, [])

  const cards = [
    { label: 'Berita Terbit', value: stats.posts, icon: Newspaper, color: 'text-blue-500' },
    { label: 'Layanan Publik', value: stats.services, icon: Activity, color: 'text-teal-500' },
    { label: 'Fasilitas Kesehatan', value: stats.facilities, icon: ShieldCheck, color: 'text-green-500' },
    { label: 'Pengaduan Masuk', value: stats.complaints, icon: FileText, color: 'text-orange-500' },
  ]

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-dinkes-dark mb-2">Dashboard CMS</h1>
        <p className="text-gray-600">Selamat datang di sistem manajemen konten Dinas Kesehatan.</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((card) => (
          <div key={card.label} className="card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500 uppercase tracking-wider">{card.label}</p>
                <p className="text-3xl font-bold text-dinkes-dark">{card.value}</p>
              </div>
              <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center text-gray-500">
                <card.icon className="w-5 h-5" />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="card p-6">
          <h3 className="font-bold text-dinkes-dark mb-4">Aksi Cepat</h3>
          <div className="space-y-3">
            <a href="/admin/posts" className="flex items-center gap-3 px-4 py-3 rounded-lg border border-gray-200 bg-white text-gray-700 hover:bg-dinkes-primary/5 hover:text-dinkes-primary transition-colors">
              <Newspaper className="w-4 h-4" /> Kelola Berita
            </a>
            <a href="/admin/documents" className="flex items-center gap-3 px-4 py-3 rounded-lg border border-gray-200 bg-white text-gray-700 hover:bg-dinkes-primary/5 hover:text-dinkes-primary transition-colors">
              <FileText className="w-4 h-4" /> Kelola Dokumen PPID
            </a>
          </div>
        </div>
        <div className="card p-6">
          <h3 className="font-bold text-dinkes-dark mb-4">Info Singkat</h3>
          <p className="text-sm text-gray-600 leading-relaxed">
            Gunakan menu di sebelah kiri untuk mengelola konten website. Semua perubahan akan langsung tercermin di halaman publik setelah disimpan.
          </p>
        </div>
      </div>
    </div>
  )
}

