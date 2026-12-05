import { Outlet, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Navbar from '../components/common/Navbar'
import Footer from '../components/common/Footer'
import EmergencyFloatingButton from '../components/common/EmergencyFloatingButton'
import AccessibilityWidget from '../components/common/AccessibilityWidget'
import { ShieldAlert } from 'lucide-react'

export default function PublicLayout() {
  const location = useLocation()

  // Sembunyikan Navbar/Footer di halaman admin jika ada
  useEffect(() => {
    document.title = 'Dinas Kesehatan | Pelayanan Kesehatan Prima'
  }, [])

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <Outlet />
      </main>
      <Footer />
      <EmergencyFloatingButton />
      <AccessibilityWidget />
    </div>
  )
}

