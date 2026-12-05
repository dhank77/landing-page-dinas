import { Link, useLocation } from 'react-router-dom'
import { useState } from 'react'
import {
  Menu,
  X,
  Search,
  Phone,
  MapPin,
  Clock,
  ShieldCheck,
  Building2,
  Calendar,
} from 'lucide-react'

const navItems = [
  { href: '/', label: 'Beranda' },
  { href: '/profil', label: 'Profil' },
  { href: '/layanan', label: 'Layanan' },
  { href: '/berita', label: 'Berita' },
  { href: '/faskes', label: 'Fasilitas Kesehatan' },
  { href: '/unduhan', label: 'Unduhan PPID' },
  { href: '/kontak', label: 'Kontak & Pengaduan' },
]

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()
  const isActive = (href) => location.pathname === href || (href !== '/' && location.pathname.startsWith(href))

  return (
    <nav className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link to="/" className="flex items-center gap-2 font-bold text-dinkes-dark text-lg tracking-tight">
            <span className="w-8 h-8 rounded bg-dinkes-primary flex items-center justify-center text-white font-bold">
              D
            </span>
            <span className="font-bold">Dinas<span className="text-dinkes-primary">Kesehatan</span></span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                className={`text-sm font-medium transition-colors ${
                  isActive(item.href) ? 'text-dinkes-primary' : 'text-gray-600 hover:text-dinkes-primary'
                }`}
              >
                {item.label}
              </Link>
            ))}
            <a
              href="tel:119"
              className="hidden md:flex items-center gap-2 text-sm font-medium text-dinkes-primary hover:underline"
            >
              <Phone className="w-4 h-4" /> 119
            </a>
          </div>

          <div className="flex items-center gap-3">
            <button
              className="md:hidden text-gray-600 hover:text-gray-900"
              onClick={() => setMobileOpen((o) => !o)}
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-white border-b border-gray-100">
          <div className="px-4 py-4 space-y-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                onClick={() => setMobileOpen(false)}
                className={`block px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                  isActive(item.href) ? 'bg-dinkes-primary/10 text-dinkes-primary' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`}
              >
                {item.label}
              </Link>
            ))}
            <a
              href="tel:119"
              onClick={() => setMobileOpen(false)}
              className="block px-4 py-3 rounded-lg text-sm font-medium text-dinkes-primary hover:bg-gray-50 flex items-center gap-2"
            >
              <Phone className="w-4 h-4" /> Call Center 119
            </a>
          </div>
        </div>
      )}
    </nav>
  )
}

