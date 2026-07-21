import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from './Navbar.jsx'
import Sidebar from './Sidebar.jsx'

export default function Layout() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <div className="min-h-screen bg-paper dark:bg-ink-900">
      <Navbar onMenuClick={() => setMobileOpen(true)} />
      <div className="flex max-w-7xl mx-auto">
        <Sidebar mobileOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
        <main className="flex-1 min-w-0 px-3 sm:px-6 py-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
