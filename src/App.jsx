import { useState, useEffect } from 'react'
import { Routes, Route, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { supabase } from './config/supabase'

// Layouts
import PublicLayout from './layouts/PublicLayout'
import AdminLayout from './layouts/AdminLayout'

// Public pages
import Home from './pages/public/Home'
import Profil from './pages/public/Profil'
import Layanan from './pages/public/Layanan'
import BeritaDetail from './pages/public/BeritaDetail'
import Faskes from './pages/public/Faskes'
import Unduhan from './pages/public/Unduhan'
import Kontak from './pages/public/Kontak'

// Admin pages
import AdminLogin from './pages/admin/Login'
import AdminDashboard from './pages/admin/Dashboard'
import ManagePosts from './pages/admin/ManagePosts'
import ManageDocuments from './pages/admin/ManageDocuments'

// Icons
import {
  ShieldAlert,
  LayoutDashboard,
  FileText,
  Users,
  LogOut,
  Menu,
  X,
} from 'lucide-react'

function useAuth() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const { data: auth } = supabase.auth.onAuthStateChange((event, session) => {
      setUser(session?.user ?? null)
      setLoading(false)
    })
    return () => auth?.data?.subscription?.unsubscribe?.()
  }, [])

  return { user, loading }
}

const AdminRoute = ({ children }) => {
  const { user, loading } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    if (!loading && !user) {
      navigate('/admin/login', { replace: true, state: { from: location } })
    }
  }, [user, loading, navigate, location])

  if (loading || !user) return null
  return children
}

function AdminNavItem({ to, label, icon: Icon, active }) {
  const isActive = active
  return (
    <a
      href={to}
      onClick={(e) => e.preventDefault()}
      className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
        isActive
          ? 'bg-dinkes-primary/10 text-dinkes-primary border border-dinkes-primary/20'
          : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
      }`}
    >
      <Icon className="w-5 h-5" />
      {label}
    </a>
  )
}

function AdminSidebar() {
  return (
    <aside className="fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-gray-200 transform -translate-x-full transition-transform duration-300 md:translate-x-0 md:static md:inset-0 md:auto md:border-r md:border-gray-200">
      <div className="flex h-16 items-center justify-between px-6 border-b border-gray-100">
        <span className="font-bold text-dinkes-dark text-lg tracking-tight">DinasKesehatan</span>
        <button className="md:hidden text-gray-400 hover:text-gray-600" onClick={() => {}}>
          <X className="w-6 h-6" />
        </button>
      </div>
      <nav className="px-4 py-6 space-y-1">
        <AdminNavItem to="/admin/dashboard" label="Dashboard" icon={LayoutDashboard} active={true} />
        <AdminNavItem to="/admin/posts" label="Manajemen Berita" icon={FileText} active={false} />
        <AdminNavItem to="/admin/documents" label="Dokumen PPID" icon={FileText} active={false} />
      </nav>
      <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-gray-100">
        <AdminNavItem to="/admin/login" label="Keluar" icon={LogOut} active={false} />
      </div>
    </aside>
  )
}

function MobileSidebar({ isOpen, onClose }) {
  const backdropClass = isOpen ? 'fixed inset-0 z-40 bg-black/50 backdrop-blur-sm' : 'hidden'
  const sidebarClass = isOpen ? 'translate-x-0' : '-translate-x-full'
  return (
    <>
      <div className={backdropClass} onClick={onClose} />
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-xl transform transition-transform duration-300 ${sidebarClass}`}>
        <div className="flex h-16 items-center justify-between px-6 border-b border-gray-100">
          <span className="font-bold text-dinkes-dark text-lg tracking-tight">DinasKesehatan</span>
          <button className="text-gray-400 hover:text-gray-600" onClick={onClose}>
            <X className="w-6 h-6" />
          </button>
        </div>
        <nav className="px-4 py-6 space-y-1">
          <AdminNavItem to="/admin/dashboard" label="Dashboard" icon={LayoutDashboard} active={true} />
          <AdminNavItem to="/admin/posts" label="Manajemen Berita" icon={FileText} active={false} />
          <AdminNavItem to="/admin/documents" label="Dokumen PPID" icon={FileText} active={false} />
        </nav>
        <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-gray-100">
          <AdminNavItem to="/admin/login" label="Keluar" icon={LogOut} active={false} />
        </div>
      </aside>
    </>
  )
}

export default function App() {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false)
  const { user, loading } = useAuth()

  if (loading) return null

  const isAdminRoute = (pathname) => pathname.startsWith('/admin')

  return (
    <div className="min-h-screen">
      {/* Public Layout routes */}
      <PublicLayout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/profil" element={<Profil />} />
          <Route path="/layanan" element={<Layanan />} />
          <Route path="/layanan/:slug" element={<Layanan />} />
          <Route path="/berita/:slug" element={<BeritaDetail />} />
          <Route path="/faskes" element={<Faskes />} />
          <Route path="/unduhan" element={<Unduhan />} />
          <Route path="/kontak" element={<Kontak />} />
        </Routes>
      </PublicLayout>

      {/* Admin routes */}
      <Routes>
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route
          element={
            <AdminLayout>
              <AdminRoute>{/* children rendered below */}</AdminRoute>
            </AdminLayout>
          }
        >
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin/posts" element={<ManagePosts />} />
          <Route path="/admin/documents" element={<ManageDocuments />} />
        </Route>
        <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />
      </Routes>
    </div>
  )
}

