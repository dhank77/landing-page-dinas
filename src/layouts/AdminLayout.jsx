import { Outlet, useLocation } from 'react-router-dom'
import { useState } from 'react'
import SidebarAdmin from '../components/admin/SidebarAdmin'

export default function AdminLayout() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <div className="flex h-screen bg-gray-50">
      <SidebarAdmin isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
      <div className="flex-grow overflow-auto p-6 md:pl-64">
        <Outlet context={{ mobileOpen, setMobileOpen }} />
      </div>
    </div>
  )
}

