import { useState } from 'react'
import { useSubmitComplaint } from '../../hooks/useAuth'
import { Mail, Phone, MapPin, Clock, AlertCircle } from 'lucide-react'

export default function Kontak() {
  const [form, setForm] = useState({
    reporter_name: '',
    contact_info: '',
    subject: '',
    message: '',
  })
  const [submitting, setSubmitting] = useState(false)
  const [status, setStatus] = useState(null) // 'success' | 'error'
  const { submitComplaint } = useSubmitComplaint()

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    setStatus(null)
    try {
      const { error } = await submitComplaint(form)
      if (error) throw error
      setStatus('success')
      setForm({ reporter_name: '', contact_info: '', subject: '', message: '' })
    } catch (err) {
      setStatus('error')
      console.error(err)
    } finally {
      setSubmitting(false)
    }
  }

  const contactItems = [
    { icon: MapPin, label: 'Alamat', value: 'Jl. Pahlawan No. 123, Kota' },
    { icon: Phone, label: 'Telepon', value: '0812-3456-7890', href: 'tel:081234567890' },
    { icon: Mail, label: 'Email', value: 'info@dinkes.example.com', href: 'mailto:info@dinkes.example.com' },
    { icon: Clock, label: 'Jam Operasional', value: 'Senin - Jumat, 08.00 - 16.00 WIB' },
    { icon: AlertCircle, label: 'Darurat', value: '119 (Gratis)', href: 'tel:119' },
  ]

  return (
    <section className="py-16 bg-dinkes-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-12">
          <div className="mb-8 lg:mb-0">
            <h2 className="section-title">Kontak & Pengaduan</h2>
            <p className="text-gray-600 mb-8">Kami siap melayani aspirasi, saran, dan pengaduan masyarakat terkait pelayanan kesehatan.</p>

            <div className="space-y-6">
              {contactItems.map((item, i) => (
                <div key={i} className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-dinkes-primary/10 flex items-center justify-center text-dinkes-primary flex-shrink-0">
                    <item.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-dinkes-dark">{item.label}</h4>
                    {item.href ? (
                      <a href={item.href} className="text-gray-600 hover:text-dinkes-primary hover:underline">
                        {item.value}
                      </a>
                    ) : (
                      <span className="text-gray-600">{item.value}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="card p-8 md:p-12">
            <h3 className="text-xl font-bold text-dinkes-dark mb-6">Formulir Pengaduan Masyarakat</h3>
            {status === 'success' && (
              <div className="mb-6 p-4 rounded-lg bg-green-50 text-green-700 text-sm flex items-center gap-3">
                <AlertCircle className="w-5 h-5 text-green-500" />
                Terima kasih! Pengaduan Anda telah kami terima dan akan diproses.
              </div>
            )}
            {status === 'error' && (
              <div className="mb-6 p-4 rounded-lg bg-red-50 text-red-700 text-sm flex items-center gap-3">
                <AlertCircle className="w-5 h-5 text-red-500" />
                Gagal mengirim pengaduan. Silakan coba lagi nanti.
              </div>
            )}
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid md:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Nama Lengkap</label>
                  <input
                    name="reporter_name"
                    value={form.reporter_name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-dinkes-primary focus:border-dinkes-primary outline-none"
                    placeholder="Masukkan nama lengkap"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Email atau No HP</label>
                  <input
                    name="contact_info"
                    value={form.contact_info}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-dinkes-primary focus:border-dinkes-primary outline-none"
                    placeholder="contoh@email.com atau 0812xxxx"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Subjek</label>
                <input
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-dinkes-primary focus:border-dinkes-primary outline-none"
                  placeholder="Judul pengaduan"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Pesan / Isi Pengaduan</label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  required
                  rows="5"
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-dinkes-primary focus:border-dinkes-primary outline-none"
                  placeholder="Ceritakan pengaduan Anda..."
                />
              </div>
              <button
                type="submit"
                disabled={submitting}
                className="w-full btn-primary disabled:opacity-50"
              >
                {submitting ? 'Mengirim...' : 'Kirim Pengaduan'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

