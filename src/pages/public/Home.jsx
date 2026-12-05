import HeroSection from '../../components/home/HeroSection'
import QuickServices from '../../components/home/QuickServices'
import StatsSection from '../../components/home/StatsSection'
import NewsGrid from '../../components/home/NewsGrid'
import AgendaSection from '../../components/home/AgendaSection'

const relatedLinks = [
  { name: 'Kemenkes RI', url: 'https://www.kemenkes.go.id' },
  { name: 'BPJS Kesehatan', url: 'https://www.bpjs-kesehatan.go.id' },
  { name: 'SatuSehat', url: 'https://www.satusehat.id' },
  { name: 'Pemerintah Provinsi', url: '#' },
]

export default function Home() {
  return (
    <>
      <HeroSection />
      <QuickServices />
      <StatsSection />
      <NewsGrid />
      <AgendaSection />
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="section-title">Tautan Terkait</h2>
            <p className="text-gray-600">Instansi dan platform terkait kesehatan.</p>
          </div>
          <div className="grid md:grid-cols-4 gap-6">
            {relatedLinks.map((link) => (
              <a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="card p-6 text-center flex flex-col items-center justify-center gap-3 hover:bg-dinkes-primary/5 transition-colors"
              >
                <span className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-dinkes-primary text-xl group-hover:text-white group-hover:bg-dinkes-primary transition-colors">
                  🏥
                </span>
                <span className="text-sm font-semibold text-dinkes-dark group-hover:text-dinkes-primary transition-colors">
                  {link.name}
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

