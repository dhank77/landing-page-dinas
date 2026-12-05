import { Phone, MapPin, Clock } from 'lucide-react'

const quickContacts = [
  { icon: Phone, label: 'Call Center 119', value: '119 (Gratis)', href: 'tel:119' },
  { icon: Phone, label: 'Pusat Layanan', value: '0812-3456-7890', href: 'tel:081234567890' },
  { icon: MapPin, label: 'Alamat', value: 'Jl. Pahlawan No. 123, Kota', href: '#' },
  { icon: Clock, label: 'Jam Operasional', value: 'Senin - Jumat 08.00 - 16.00 WIB', href: '#' },
]

export default function EmergencyFloatingButton() {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-2">
      <a
        href="tel:119"
        className="flex items-center gap-2 px-4 py-3 bg-red-600 text-white rounded-full shadow-lg hover:bg-red-700 transition-all transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-red-600 focus:ring-offset-2"
        title="Hubungi Call Center 119"
      >
        <Phone className="w-5 h-5" />
        <span className="font-semibold text-sm">Darurat 119</span>
      </a>
      <div className="flex flex-col gap-1">
        {quickContacts.map((item, i) => (
          <a
            key={i}
            href={item.href}
            className="flex items-center gap-2 px-3 py-2 bg-white text-gray-700 text-xs rounded-full shadow-sm border border-gray-200 hover:bg-dinkes-primary hover:text-white transition-all"
          >
            <item.icon className="w-3 h-3" />
            <span className="font-medium">{item.label}</span>
          </a>
        ))}
      </div>
    </div>
  )
}

