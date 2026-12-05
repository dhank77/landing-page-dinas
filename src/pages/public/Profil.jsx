import { Building2, Users, Mail, Clock, FileText, ShieldCheck } from 'lucide-react'

const visiMisi = {
  visi:
    'Terwujudnya masyarakat sehat, sejahtera, dan berdaya saing melalui pelayanan kesehatan prima, terpadu, dan terjangkau bagi seluruh lapisan masyarakat.',
  misi: [
    'Meningkatkan mutu dan cakupan pelayanan kesehatan primer hingga rujukan.',
    'Mengurangi angka kelahiran dan kematian ibu serta bayi.',
    'Meningkatkan cakupan imunisasi dan gizi seimbang.',
    'Mengendali penyakit menular dan non menular.',
    'Meningkatkan literasi kesehatan masyarakat melalui edukasi dan penyuluhan.',
  ],
}

const tupoksi = [
  'Penyelenggaraan pelayanan kesehatan primer.',
  'Pengendalian dan pencegahan penyakit.',
  'Promosi kesehatan dan gizi.',
  'Pengawasan kesehatan lingkungan.',
  'Perizinan dan pengawasan tenaga serta fasilitas kesehatan.',
  'Pengelolaan informasi dan administrasi kesehatan.',
]

const pejabat = [
  {
    nama: 'dr. Ahmad Hidayat, MMK',
    jabatan: 'Kepala Dinas Kesehatan',
    foto: 'https://ui-avatars.com/api/?name=Ahmad+Hidayat&background=0E7C7B&color=fff',
  },
  {
    nama: 'Siti Rahayu, S.KM., MKM',
    jabatan: 'Sekretaris Dinas',
    foto: 'https://ui-avatars.com/api/?name=Siti+Rahayu&background=14B8A6&color=fff',
  },
  {
    nama: 'dr. Budi Santoso, MPH',
    jabatan: 'Kabag Pelayanan Kesehatan',
    foto: 'https://ui-avatars.com/api/?name=Budi+Santoso&background=0E7C7B&color=fff',
  },
]

export default function Profil() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="section-title">Profil Dinas Kesehatan</h2>
          <p className="text-gray-600">Informasi lengkap tentang visi, misi, struktur organisasi, dan pejabat struktural.</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          <div className="card p-8">
            <h3 className="text-xl font-bold text-dinkes-dark mb-4 flex items-center gap-2">
              <Building2 className="w-5 h-5 text-dinkes-primary" /> Visi
            </h3>
            <p className="text-gray-700 leading-relaxed italic">{visiMisi.visi}</p>
          </div>
          <div className="card p-8">
            <h3 className="text-xl font-bold text-dinkes-dark mb-4 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-dinkes-primary" /> Misi
            </h3>
            <ul className="space-y-3 text-gray-700 leading-relaxed">
              {visiMisi.misi.map((m, i) => (
                <li key={i} className="flex gap-3">
                  <span className="w-6 h-6 rounded-full bg-dinkes-primary/10 flex items-center justify-center text-dinkes-primary text-xs font-bold">
                    {i + 1}
                  </span>
                  {m}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mb-16">
          <h3 className="text-xl font-bold text-dinkes-dark mb-6 flex items-center gap-2">
            <Users className="w-5 h-5 text-dinkes-primary" /> Tugas Pokok & Fungsi (Tupoksi)
          </h3>
          <div className="grid md:grid-cols-3 gap-4">
            {tupoksi.map((t, i) => (
              <div key={i} className="p-4 rounded-lg border border-gray-100 bg-gray-50 text-sm text-gray-700">
                {i + 1}. {t}
              </div>
            ))}
          </div>
        </div>

        <div className="mb-16">
          <h3 className="text-xl font-bold text-dinkes-dark mb-6">Pejabat Struktural</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {pejabat.map((p) => (
              <div key={p.nama} className="card p-6 text-center">
                <img
                  src={p.foto}
                  alt={p.nama}
                  className="w-20 h-20 rounded-full mx-auto mb-4 object-cover border-4 border-dinkes-light"
                />
                <h4 className="font-bold text-dinkes-dark">{p.nama}</h4>
                <p className="text-sm text-dinkes-primary font-medium">{p.jabatan}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="card p-8">
          <h3 className="text-xl font-bold text-dinkes-dark mb-4 flex items-center gap-2">
            <Clock className="w-5 h-5 text-dinkes-primary" /> Jam Operasional & Kontak
          </h3>
          <div className="grid md:grid-cols-2 gap-6 text-gray-700">
            <div className="flex items-center gap-3">
              <Clock className="w-4 h-4 text-dinkes-primary" />
              <span>Senin - Jumat, 08.00 - 16.00 WIB</span>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="w-4 h-4 text-dinkes-primary" />
              <span className="hover:underline">info@dinkes.example.com</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

