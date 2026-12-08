import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'
import MobileNav from './MobileNav'
import { PWAInstallPrompt } from './PWAInstallPrompt'

function Layout() {
  return (
    <div className="min-h-screen flex flex-col pb-16">
      <Navbar />
      <main className="flex-1 p-4">
        <Outlet />
      </main>
      <MobileNav />
      <PWAInstallPrompt />
    </div>
  )
}

export default Layout