import { Activity, Building, ShieldCheck, Users, Calendar, Heart } from 'lucide-react'

// Data statistik kesehatan (dummy/infografis. Dinamis bisa diambil dari tabel statistik di masa depan)
const stats = [
  { label: 'Puskesmas', value: '12', icon: Building, desc: 'Terakreditasi di seluruh wilayah', color: 'text-blue-500' },
  { label: 'RS Rujukan', value: '4', icon: ShieldCheck, desc: 'Rumah sakit rujukan terpadu', color: 'text-green-500' },
  { label: 'Capaian Imunisasi', value: '92%', icon: Activity, desc: 'Cakupan imunisasi dasar lengkap', color: 'text-purple-500' },
  { label: 'Tenaga Kesehatan', value: '340', icon: Users, desc: 'Dokter, bidan, dan perawat', color: 'text-indigo-500' },
  { label: 'Kunjungan Bulanan', value: '12.500+', icon: Calendar, desc: 'Pasien layanan Puskesmas', color: 'text-orange-500' },
  { label: 'Keshatan Ibu & Anak', value: '88%', icon: Heart, desc: 'Persalinan dengan tenaga ahli', color: 'text-pink-500' },
]

export default function StatsSection() {
  return (
    <section className="py-16 bg-dinkes-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="section-title">Statistik Kesehatan</h2>
          <p className="text-gray-600">Infografis capaian program kesehatan tahun ini.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {stats.map((stat, i) => (
            <div key={stat.label} className="card p-6 text-center group">
              <div className={`w-12 h-12 rounded-xl bg-${stat.color.replace('text-', 'bg-')}/10 flex items-center justify-center mb-4 mx-auto group-hover:scale-110 transition-transform`}>
                <stat.icon className="w-6 h-6 {stat.color}" />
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
