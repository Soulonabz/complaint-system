import { Link, useLocation } from 'react-router-dom'
import {
  ShieldCheck,
  LayoutDashboard,
  FileText,
  Bell,
  User,
} from 'lucide-react'

const navItems = [
  { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/my-complaints', label: 'My Complaints', icon: FileText },
  { path: '/notifications', label: 'Notifications', icon: Bell },
  { path: '/profile', label: 'Profile', icon: User },
] as const

export default function Navbar() {
  const location = useLocation()

  return (
    <nav className="sticky top-0 z-50 w-full bg-primary-dark shadow-md">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link
          to="/dashboard"
          className="flex items-center gap-2 text-white no-underline"
        >
          <ShieldCheck className="h-8 w-8 text-accent-brown" />
          <span className="text-lg font-bold">
            Complaint <span className="block text-sm font-normal opacity-90">Management System</span>
          </span>
        </Link>

        <div className="flex items-center gap-1 sm:gap-2">
          {navItems.map(({ path, label, icon: Icon }) => {
            const isActive = location.pathname === path
            return (
              <Link
                key={path}
                to={path}
                className={`flex flex-col items-center gap-0.5 rounded-lg px-3 py-2 text-sm transition-colors sm:flex-row sm:gap-2 sm:px-4 ${
                  isActive
                    ? 'text-white border-b-2 border-white'
                    : 'text-white/80 hover:text-white hover:bg-white/10'
                }`}
              >
                <Icon className="h-5 w-5 shrink-0" />
                <span>{label}</span>
              </Link>
            )
          })}
        </div>
      </div>
    </nav>
  )
}
