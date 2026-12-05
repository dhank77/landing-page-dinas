import { useServices } from '../../hooks/useServices'
import { Stethoscope, UserCheck, FileCheck, Activity, Building2, ShieldCheck } from 'lucide-react'

const serviceIcons = {
  'stethoscope': Stethoscope,
  'user-check': UserCheck,
  'file-check': FileCheck,
  'activity': Activity,
  'building-2': Building2,
  'shield-check': ShieldCheck,
}

export default function Layanan() {
  const { data: services = [], isLoading } = useServices()

  if (isLoading) {
    return (
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title">Layanan Publik</h2>
          <div className="animate-pulse space-y-4">
            {[1,2,3].map(i => <div key={i} className="h-96 bg-gray-200 rounded-xl" />)}
          </div>
        </div>
      </section>
    )
  }

  const displayServices = services.length > 0 ? services : [
    { id: '1', title: 'Cek Antrean Puskesmas', short_desc: 'Lihat antrean realtime.', icon_name: 'activity', requirements: '', procedure: '', external_link: '#' },
    { id: '2', title: 'Perizinan Tenaga Kesehatan', short_desc: 'SIP, STR, dan praktik.', icon_name: 'user-check', requirements: '', procedure: '', external_link: '#' },
    { id: '3', title: 'Layanan Pengaduan', short_desc: 'Pengaduan masyarakat.', icon_name: 'file-check', requirements: '', procedure: '', external_link: '/kontak' },
  ]

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="section-title">Layanan Publik</h2>
          <p className="text-gray-600">Daftar layanan beserta SOP, persyaratan, dan alur pelayanan.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayServices.map((svc) => {
            const Icon = serviceIcons[svc.icon_name] || FileCheck
            return (
              <div key={svc.id} className="card p-6 hover:shadow-lg transition-shadow group cursor-pointer" onClick={() => svc.external_link && window.open(svc.external_link, '_blank')}>
                <div className="w-12 h-12 rounded-lg bg-dinkes-light flex items-center justify-center mb-4 group-hover:bg-dinkes-primary group-hover:text-white transition-colors">
                  <Icon className="w-6 h-6 text-dinkes-primary group-hover:text-white" />
                </div>
                <h3 className="font-bold text-dinkes-dark mb-2">{svc.title}</h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">{svc.short_desc}</p>
                {svc.requirements && (
                  <div className="mb-4">
                    <p className="text-xs font-semibold text-gray-500 uppercase mb-1">Persyaratan</p>
                    <p className="text-xs text-gray-700 line-clamp-3">{svc.requirements}</p>
                  </div>
                )}
                <a
                  href={svc.external_link || '#'}
                  target={svc.external_link ? '_blank' : undefined}
                  rel={svc.external_link ? 'noopener noreferrer' : undefined}
                  className="text-xs font-medium text-dinkes-primary flex items-center gap-1 hover:underline"
                >
                  Selengkapnya <span>→</span>
                </a>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

