import { Link } from 'react-router-dom'
import {
  Stethoscope,
  UserCheck,
  FileCheck,
  Activity,
  Building2,
  ShieldCheck,
  Calendar,
  Mail,
} from 'lucide-react'

const quickLinks = [
  { title: 'Cek Antrean Puskesmas', icon: Activity, desc: 'Lihat antrean realtime di Puskesmas terdekat.', to: '#', iconColor: 'text-blue-500' },
  { title: 'Perizinan Tenaga Kesehatan', icon: UserCheck, desc: 'SIP, STR, dan perizinan praktik tenaga kesehatan.', to: '#', iconColor: 'text-teal-500' },
  { title: 'Layanan Pengaduan', icon: Mail, desc: 'Ajukan aspirasi dan pengaduan masyarakat.', to: '/kontak', iconColor: 'text-orange-500' },
  { title: 'Cek Data Kesehatan', icon: ShieldCheck, desc: 'Informasi data kesehatan masyarakat.', to: '#', iconColor: 'text-purple-500' },
]

export default function QuickServices() {
  return (
    <section className="py-16 bg-white border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="section-title">Akses Cepat Layanan</h2>
          <p className="text-gray-600">Pilih layanan yang Anda butuhkan dari Dinas Kesehatan.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {quickLinks.map((item) => (
            <Link
              key={item.title}
              to={item.to}
              className="card flex flex-col items-center justify-start p-6 group hover:-translate-y-1 cursor-pointer"
            >
              <div className="w-12 h-12 rounded-lg bg-gray-50 flex items-center justify-center mb-4 group-hover:bg-dinkes-primary group-hover:text-white transition-colors">
                <item.icon className={`w-6 h-6 ${item.iconColor}`} />
              </div>
              <h3 className="font-bold text-dinkes-dark mb-2 text-center text-sm leading-tight">{item.title}</h3>
              <p className="text-xs text-gray-500 text-center leading-relaxed">{item.desc}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

