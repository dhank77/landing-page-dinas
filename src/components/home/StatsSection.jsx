import { Activity, Building, ShieldCheck, Users } from 'lucide-react'

// Data statistik kesehatan (dinamis bisa diambil dari tabel statistik di masa depan)
const stats = [
  { label: 'Puskesmas', value: '12', icon: Building, desc: 'Terakreditasi di seluruh wilayah' },
  { label: 'RS Rujukan', value: '4', icon: ShieldCheck, desc: 'Rumah sakit rujukan terpadu' },
  { label: 'Capaian Imunisasi', value: '92%', icon: Activity, desc: 'Cakupan imunisasi dasar lengkap' },
  { label: 'Tenaga Kesehatan', value: '340', icon: Users, desc: 'Dokter, bidan, dan perawat' },
]

export default function StatsSection() {
  return (
    <section className="py-16 bg-dinkes-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="section-title">Statistik Kesehatan</h2>
          <p className="text-gray-600">Infografis capaian program kesehatan tahun ini.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat) => (
            <div key={stat.label} className="card p-6 text-center">
              <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center mb-4 mx-auto shadow-sm">
                <stat.icon className="w-5 h-5 text-dinkes-primary" />
              </div>
              <div className="text-3xl font-extrabold text-dinkes-dark mb-1">{stat.value}</div>
              <div className="text-sm font-semibold text-dinkes-dark">{stat.label}</div>
              <p className="text-xs text-gray-500 mt-1">{stat.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

