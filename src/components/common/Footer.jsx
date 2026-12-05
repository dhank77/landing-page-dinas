import {
  MapPin,
  Phone,
  Clock,
  Mail,
  Globe,
  Facebook,
  Instagram,
  Twitter,
  Youtube,
} from 'lucide-react'

const contactInfo = {
  name: 'Dinas Kesehatan Kabupaten / Kota',
  address: 'Jl. Pahlawan No. 123, Kota',
  phone: '0812-3456-7890',
  email: 'info@dinkes.example.com',
  website: 'www.dinkes.example.com',
  hours: 'Senin - Jumat, 08.00 - 16.00 WIB',
}

const footerLinks = {
  layanan: [
    { label: 'Cek Antrean Puskesmas', href: '#' },
    { label: 'Perizinan Tenaga Kesehatan', href: '#' },
    { label: 'Layanan Pengaduan', href: '#' },
    { label: 'Cek Data Kesehatan', href: '#' },
  ],
  informasi: [
    { label: 'Profil Dinas', href: '/profil' },
    { label: 'Berita Terkini', href: '#' },
    { label: 'Agenda Kegiatan', href: '#' },
    { label: 'Unduhan PPID', href: '/unduhan' },
  ],
  terkait: [
    { label: 'Kemenkes RI', href: 'https://www.kemenkes.go.id', external: true },
    { label: 'BPJS Kesehatan', href: 'https://www.bpjs-kesehatan.go.id', external: true },
    { label: 'SatuSehat', href: 'https://www.satusehat.id', external: true },
  ],
}

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-dinkes-dark text-gray-200 border-t border-gray-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-8 h-8 rounded bg-dinkes-primary flex items-center justify-center text-white font-bold">
                D
              </span>
              <span className="font-bold text-white text-lg tracking-tight">
                Dinas<span className="text-dinkes-primary">Kesehatan</span>
              </span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed mb-6">
              Melayani informasi kesehatan, layanan publik, dan fasilitas kesehatan untuk masyarakat dengan komitmen prima dan terpadu.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded bg-gray-700 flex items-center justify-center text-white hover:bg-dinkes-primary transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded bg-gray-700 flex items-center justify-center text-white hover:bg-dinkes-primary transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded bg-gray-700 flex items-center justify-center text-white hover:bg-dinkes-primary transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded bg-gray-700 flex items-center justify-center text-white hover:bg-dinkes-primary transition-colors">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-6">Layanan</h3>
            <ul className="space-y-3 text-sm text-gray-400">
              {footerLinks.layanan.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="hover:text-dinkes-primary transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-6">Informasi</h3>
            <ul className="space-y-3 text-sm text-gray-400">
              {footerLinks.informasi.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="hover:text-dinkes-primary transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-6">Tautan Terkait</h3>
            <ul className="space-y-3 text-sm text-gray-400">
              {footerLinks.terkait.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noopener noreferrer' : undefined}
                    className="hover:text-dinkes-primary transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
            <p>
              &copy; {year} Dinas Kesehatan. Hak Cipta Dilindungi.
            </p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-white transition-colors">Kebijakan Privasi</a>
              <a href="#" className="hover:text-white transition-colors">Sitemap</a>
              <a href="#" className="hover:text-white transition-colors">PPID</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

