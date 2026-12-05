import { useLocation } from 'react-router-dom'
import { Link } from 'react-router-dom'
import { LayoutDashboard, FileText, LogOut } from 'lucide-react'

const adminMenu = [
  { to: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/admin/posts', label: 'Manajemen Berita', icon: FileText },
  { to: '/admin/documents', label: 'Dokumen PPID', icon: FileText },
]

export default function SidebarAdmin({ isOpen, onClose }) {
  const location = useLocation()
  const isActive = (to) => location.pathname === to

  return (
    <aside className="fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-gray-200 transform transition-transform duration-300 md:relative md:translate-x-0 md:static md:inset-0">
      <div className="flex h-16 items-center justify-between px-6 border-b border-gray-100">
        <span className="font-bold text-dinkes-dark text-lg tracking-tight">CMS Dinkes</span>
        <button className="md:hidden text-gray-400 hover:text-gray-600" onClick={onClose}>
          <LogOut className="w-6 h-6" />
        </button>
      </div>
      <nav className="px-4 py-6 space-y-1">
        {adminMenu.map((item) => (
          <Link
            key={item.label}
            to={item.to}
            className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
              isActive(item.to)
                ? 'bg-dinkes-primary/10 text-dinkes-primary border border-dinkes-primary/20'
                : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
            }`}
          >
            <item.icon className="w-5 h-5" />
            {item.label}
          </Link>
        ))}
      </nav>
      <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-gray-100">
        <Link
          to="/admin/login"
          className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50 transition-colors"
        >
          <LogOut className="w-5 h-5" />
          Keluar
        </Link>
      </div>
    </aside>
  )
}

