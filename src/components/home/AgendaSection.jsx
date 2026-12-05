import { Calendar, MapPin, Users, ShieldCheck } from 'lucide-react'

const agendaItems = [
  {
    title: 'Penyuluhan Gizi Seimbang',
    date: '15 Des 2026',
    location: 'Puskesmas Barat',
    type: 'Penyuluhan',
    icon: Users,
  },
  {
    title: 'Vaksinasi Massal Anak',
    date: '20 Des 2026',
    location: 'Balai Raya RT 03',
    type: 'Vaksinasi',
    icon: ShieldCheck,
  },
  {
    title: 'Pemeriksaan Kesehatan Gratis',
    date: '25 Des 2026',
    location: 'Puskesmas Timur',
    type: 'Pemeriksaan',
    icon: MapPin,
  },
]

export default function AgendaSection() {
  return (
    <section className="py-16 bg-dinkes-light border-y border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="section-title">Agenda Kegiatan & Galeri</h2>
          <p className="text-gray-600">Jadwal kegiatan kesehatan dan penyuluhan terdekat.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {agendaItems.map((item) => (
            <div key={item.title} className="card p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 rounded bg-dinkes-primary/10 flex items-center justify-center text-dinkes-primary">
                  <item.icon className="w-5 h-5" />
                </div>
                <span className="text-xs font-bold text-dinkes-dark uppercase tracking-wider">
                  {item.type}
                </span>
              </div>
              <h3 className="font-bold text-dinkes-dark mb-2">{item.title}</h3>
              <p className="text-gray-600 text-sm mb-4">
                <span className="flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  {item.date}
                </span>
              </p>
              <div className="flex items-center gap-2 text-xs text-gray-500">
                <MapPin className="w-3 h-3" />
                <span>{item.location}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

