import { useState, useEffect } from 'react'
import { Search, MapPin, Phone, Clock, Mail, Play, Pause } from 'lucide-react'

const services = [
  { label: 'Cek Antrean Puskesmas', icon: Clock, href: '#' },
  { label: 'Perizinan Tenaga Kesehatan (SIP/STR)', icon: MapPin, href: '#' },
  { label: 'Layanan Pengaduan Masyarakat', icon: Mail, href: '/kontak' },
  { label: 'Cek Data Kesehatan', icon: Search, href: '#' },
]

// Data banner dummy untuk slideshow hero
const bannerData = [
  {
    id: 1,
    title: 'Vaksinasi Massal Anak Usia Dini',
    subtitle: 'Lindungi anak Anda dari berbagai penyakit berbahaya.',
    image: 'https://images.unsplash.com/photo-1589787803203-3ad07d5a34f0?w=800&q=80',
    cta: 'Jadwal Vaksinasi',
    ctaHref: '#',
  },
  {
    id: 2,
    title: 'Penyuluhan Gizi Seimbang',
    subtitle: 'Tetap jaga pola makan sehat bagi seluruh keluarga.',
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&q=80',
    cta: 'Lihat Jadwal',
    ctaHref: '#',
  },
  {
    id: 3,
    title: 'Pemeriksaan Kesehatan Gratis',
    subtitle: 'Kunjungi Puskesmas terdekat untuk pemeriksaan rutin.',
    image: 'https://images.unsplash.com/photo-1551082805-d347154075ae?w=800&q=80',
    cta: 'Cek Antrean',
    ctaHref: '#',
  },
]

export default function HeroSection() {
  const [query, setQuery] = useState('')
  const [currentBanner, setCurrentBanner] = useState(0)
  const [isPlaying, setIsPlaying] = useState(true)

  useEffect(() => {
    if (!isPlaying) return
    const timer = setInterval(() => {
      setCurrentBanner((prev) => (prev + 1) % bannerData.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [isPlaying])

  const activeBanner = bannerData[currentBanner]

  return (
    <section className="relative overflow-hidden py-20 md:py-32">
      {/* Banner Slideshow Background */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ease-in-out"
          style={{ opacity: 0.55 }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-b from-dinkes-dark/80 via-dinkes-dark/60 to-dinkes-dark" />
        {/* Banner image will be set via inline style on the overlay below */}
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        <div className="grid lg:grid-cols-12 gap-8 md:gap-12 items-center">
          <div className="lg:col-span-7 animate-fade-in">
            <span className="inline-block px-3 py-1 mb-6 bg-dinkes-primary/20 text-dinkes-primary text-xs font-bold tracking-wider rounded-full uppercase">
              Informasi Kesehatan Terkini
            </span>
            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-6 text-white text-balance">
              {activeBanner.title}
            </h1>
            <p className="text-gray-200 text-lg md:text-xl mb-8 max-w-xl leading-relaxed">
              {activeBanner.subtitle}
            </p>
            <div className="flex flex-wrap gap-4">
              <a href={activeBanner.ctaHref} className="btn-primary">
                {activeBanner.cta}
              </a>
              <a href="/layanan" className="btn-secondary">
                Lihat Semua Layanan
              </a>
            </div>

            {/* Banner indicator dots */}
            <div className="mt-8 flex gap-2 justify-center">
              {bannerData.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentBanner(i)}
                  className={`w-2.5 h-2.5 rounded-full transition-all ${
                    i === currentBanner
                      ? 'bg-dinkes-primary w-6'
                      : 'bg-white/30 hover:bg-white/50'
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 md:p-8 border border-white/20 shadow-2xl">
              {/* Banner image preview on right card */}
              <div
                className="h-32 rounded-xl bg-cover bg-center mb-4 shadow-inner border border-white/10"
                style={{
                  backgroundImage: `url(${activeBanner.image})`,
                }}
              />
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

              {/* Play/Pause control for banner */}
              <div className="mt-6 flex items-center gap-2 text-xs">
                <button
                  onClick={() => setIsPlaying((p) => !p)}
                  className="flex items-center gap-1 text-gray-300 hover:text-white"
                >
                  {isPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                  <span>{isPlaying ? 'Pause' : 'Putar'} slideshow</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
