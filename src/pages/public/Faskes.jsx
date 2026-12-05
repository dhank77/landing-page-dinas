import { useFacilities } from '../../hooks/useFacilities'
import { MapPin, Phone, Building, Hospital, Plus, Users } from 'lucide-react'

const typeIcons = {
  Puskesmas: Building,
  RSUD: Hospital,
  Klinik: Plus,
  Labkesda: Users,
}

export default function Faskes() {
  const { data: facilities = [], isLoading } = useFacilities()

  if (isLoading) {
    return (
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title">Fasilitas Kesehatan</h2>
          <div className="animate-pulse space-y-4">
            {[1,2,3].map(i => <div key={i} className="h-80 bg-gray-200 rounded-xl" />)}
          </div>
        </div>
      </section>
    )
  }

  const types = ['Puskesmas', 'RSUD', 'Klinik', 'Labkesda']
  const display = facilities.length > 0 ? facilities : [
    { id: '1', name: 'Puskesmas Sejahtera', type: 'Puskesmas', address: 'Jl. Mawar No. 1', phone: '08123456789', maps_url: '#' },
  ]

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="section-title">Fasilitas Kesehatan</h2>
          <p className="text-gray-600">Direktori Puskesmas, Rumah Sakit, Klinik, dan Laboratorium.</p>
        </div>

        <div className="flex gap-2 mb-8 overflow-x-auto pb-2 scrollbar-hide">
          {types.map((t) => (
            <button key={t} className="px-4 py-2 rounded-full border border-gray-200 bg-white text-sm font-medium text-gray-600 hover:border-dinkes-primary hover:text-dinkes-primary transition-colors whitespace-nowrap">
              {t}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {display.map((f) => {
            const Icon = typeIcons[f.type] || Building
            return (
              <div key={f.id} className="card p-6 hover:shadow-lg transition-shadow group">
                <div className="flex items-center justify-between mb-3">
                  <div className="w-8 h-8 rounded bg-gray-100 flex items-center justify-center text-gray-600 group-hover:bg-dinkes-primary group-hover:text-white transition-colors">
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-bold text-dinkes-dark uppercase tracking-wider">{f.type}</span>
                </div>
                <h3 className="font-bold text-dinkes-dark mb-1">{f.name}</h3>
                <p className="text-gray-600 text-sm mb-3 line-clamp-2">{f.address}</p>
                <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
                  <Phone className="w-3 h-3" />
                  <span>{f.phone || '-'} </span>
                </div>
                <a
                  href={f.maps_url || '#'}
                  target={f.maps_url ? '_blank' : undefined}
                  rel={f.maps_url ? 'noopener noreferrer' : undefined}
                  className="text-xs font-medium text-dinkes-primary flex items-center gap-1 hover:underline w-fit"
                >
                  Buka di Google Maps <span>→</span>
                </a>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

