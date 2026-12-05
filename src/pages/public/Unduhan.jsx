import { useDocuments } from '../../hooks/useDocuments'
import { FileText, Download, Building2, Activity, ShieldCheck } from 'lucide-react'

const docCategories = ['Profil Kesehatan', 'Peraturan', 'Laporan Keuangan', 'Renstra', 'Lakip']

const catIcons = {
  'Profil Kesehatan': Building2,
  Peraturan: FileText,
  'Laporan Keuangan': Activity,
  Renstra: ShieldCheck,
  Lakip: FileText,
}

export default function Unduhan() {
  const { data: documents = [], isLoading } = useDocuments()

  if (isLoading) {
    return (
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title">Pusat Informasi & Unduhan (PPID)</h2>
          <div className="animate-pulse space-y-4">
            {[1,2,3].map(i => <div key={i} className="h-20 bg-gray-200 rounded-xl" />)}
          </div>
        </div>
      </section>
    )
  }

  const displayDocs = documents.length > 0 ? documents : [
    { id: '1', title: 'Renstra Dinas Kesehatan 2025-2029', category: 'Renstra', file_url: '#', published_year: 2025, file_size: '2.4 MB' },
    { id: '2', title: 'Laporan Kinerja Tahunan 2024', category: 'Laporan Keuangan', file_url: '#', published_year: 2024, file_size: '5.1 MB' },
  ]

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="section-title">Pusat Informasi & Unduhan (PPID)</h2>
          <p className="text-gray-600">Dokumen publik, Renstra, laporan, dan peraturan tersedia untuk diunduh.</p>
        </div>

        <div className="flex flex-wrap gap-2 mb-8">
          {docCategories.map((cat) => (
            <button key={cat} className="px-4 py-2 rounded-full border border-gray-200 bg-white text-sm font-medium text-gray-600 hover:border-dinkes-primary hover:text-dinkes-primary transition-colors whitespace-nowrap">
              {cat}
            </button>
          ))}
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse border border-gray-200">
            <thead>
              <tr className="bg-gray-50 text-gray-600 text-xs uppercase border-b border-gray-200">
                <th className="px-4 py-3 font-semibold">Judul Dokumen</th>
                <th className="px-4 py-3 font-semibold text-center">Kategori</th>
                <th className="px-4 py-3 font-semibold text-center">Tahun</th>
                <th className="px-4 py-3 font-semibold text-center">Ukuran</th>
                <th className="px-4 py-3 font-semibold text-center">Unduh</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {displayDocs.map((doc) => {
                const Icon = catIcons[doc.category] || FileText
                return (
                  <tr key={doc.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded bg-dinkes-light flex items-center justify-center text-dinkes-primary">
                          <Icon className="w-4 h-4" />
                        </div>
                        <span className="font-medium text-gray-800">{doc.title}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-600 text-center">{doc.category}</td>
                    <td className="px-4 py-3 text-sm text-gray-600 text-center">{doc.published_year ?? '-'}</td>
                    <td className="px-4 py-3 text-sm text-gray-600 text-center">{doc.file_size ?? '-'}</td>
                    <td className="px-4 py-3 text-center">
                      <a
                        href={doc.file_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-1 px-3 py-1.5 bg-dinkes-primary text-white text-xs rounded hover:bg-teal-700 transition-colors"
                      >
                        <Download className="w-3 h-3" /> Unduh
                      </a>
                    </td>
                  </tr>
                )
              })}
              {displayDocs.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center text-gray-500">
                    Belum ada dokumen yang tersedia.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}

