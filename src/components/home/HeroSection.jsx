import { useState } from 'react'
import { Search, MapPin, Phone, Clock, Mail } from 'lucide-react'

const services = [
  { label: 'Cek Antrean Puskesmas', icon: Clock, href: '#' },
  { label: 'Perizinan Tenaga Kesehatan (SIP/STR)', icon: MapPin, href: '#' },
  { label: 'Layanan Pengaduan Masyarakat', icon: Mail, href: '/kontak' },
  { label: 'Cek Data Kesehatan', icon: Search, href: '#' },
]

export default function HeroSection() {
  const [query, setQuery] = useState('')

  return (
    <section className="relative bg-dinkes-dark text-white overflow-hidden py-20 md:py-32">
      <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-8 md:gap-12 items-center">
          <div className="lg:col-span-7">
            <span className="inline-block px-3 py-1 mb-6 bg-dinkes-primary/20 text-dinkes-primary text-xs font-bold tracking-wider rounded-full uppercase">
              Informasi Kesehatan Terkini
            </span>
            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-6 text-balance">
              Pelayanan Kesehatan Prima<br />
              untuk Masyarakat
            </h1>
            <p className="text-gray-300 text-lg md:text-xl mb-8 max-w-xl leading-relaxed">
              Website resmi Dinas Kesehatan menyediakan informasi layanan publik, fasilitas kesehatan,
              berita kesehatan, dan formulir pengaduan masyarakat yang terintegrasi dan mudah diakses.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="/layanan" className="btn-primary">
                Lihat Semua Layanan
              </a>
              <a href="/kontak" className="btn-secondary">
                Hubungi Kami
              </a>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 md:p-8 border border-white/20 shadow-2xl">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-dinkes-primary flex items-center justify-center">
                  <Search className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-sm font-bold text-white uppercase tracking-wider">Pencarian Cepat Layanan</h3>
              </div>
              <div className="space-y-3">
                {services.map((svc, i) => (
                  <a
                    key={svc.label}
                    href={svc.href}
                    className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-gray-200 text-sm hover:bg-white/10 hover:text-white transition-all group"
                  >
                    <svc.icon className="w-4 h-4 text-dinkes-primary group-hover:text-white" />
                    <span>{svc.label}</span>
                  </a>
                ))}
              </div>
              <div className="mt-8 pt-6 border-t border-white/10">
                <div className="flex items-center gap-3 mb-3">
                  <Phone className="w-5 h-5 text-dinkes-primary" />
                  <div>
                    <p className="text-xs text-gray-400 uppercase tracking-wider">Darurat</p>
                    <p className="font-bold text-white text-lg">119</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-dinkes-primary" />
                  <div>
                    <p className="text-xs text-gray-400 uppercase tracking-wider">Jam Operasional</p>
                    <p className="font-medium text-gray-300">Senin - Jumat, 08.00 - 16.00 WIB</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

