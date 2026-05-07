import { useState } from 'react'
import { Outlet, useLocation, NavLink } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutDashboard, Users, Upload, BarChart3, Briefcase,
  Settings, Sparkles, Bell, Search, Menu, X, LogOut,
  ChevronDown, Moon, Sun, Zap
} from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { useTheme } from '../../context/ThemeContext'
import { getInitials, getAvatarGradient } from '../../lib/utils'

const navItems = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard', end: true },
  { to: '/dashboard/candidates', icon: Users, label: 'Candidates' },
  { to: '/dashboard/upload', icon: Upload, label: 'Upload Resume' },
  { to: '/dashboard/jobs', icon: Briefcase, label: 'Jobs' },
  { to: '/dashboard/analytics', icon: BarChart3, label: 'Analytics' },
  { to: '/dashboard/settings', icon: Settings, label: 'Settings' },
]

export default function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [notifOpen, setNotifOpen] = useState(false)
  const { user, logout, offlineMode } = useAuth()
  const { toggleTheme, isDark } = useTheme()
  const location = useLocation()

  const Sidebar = ({ mobile = false }) => (
    <div className={`flex flex-col h-full ${mobile ? 'w-full' : sidebarOpen ? 'w-64' : 'w-16'} transition-all duration-300`}>
      {/* Logo */}
      <div className={`flex items-center gap-3 px-4 py-5 border-b border-white/5 ${!sidebarOpen && !mobile ? 'justify-center' : ''}`}>
        <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-accent-500 rounded-lg flex items-center justify-center shadow-glow-sm flex-shrink-0">
          <Sparkles className="w-4 h-4 text-white" />
        </div>
        <AnimatePresence>
          {(sidebarOpen || mobile) && (
            <motion.span
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: 'auto' }}
              exit={{ opacity: 0, width: 0 }}
              className="font-bold text-lg text-white whitespace-nowrap overflow-hidden"
            >
              Smart<span className="gradient-text">Hire</span>
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      {/* Nav Items */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto no-scrollbar">
        {navItems.map(({ to, icon: Icon, label, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            onClick={() => mobile && setMobileOpen(false)}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 font-medium text-sm group ${
                isActive
                  ? 'text-white bg-primary-600/20 border border-primary-500/20 shadow-glow-sm'
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
              } ${!sidebarOpen && !mobile ? 'justify-center' : ''}`
            }
          >
            <Icon className="w-4 h-4 flex-shrink-0" />
            <AnimatePresence>
              {(sidebarOpen || mobile) && (
                <motion.span
                  initial={{ opacity: 0, width: 0 }}
                  animate={{ opacity: 1, width: 'auto' }}
                  exit={{ opacity: 0, width: 0 }}
                  className="overflow-hidden whitespace-nowrap"
                >
                  {label}
                </motion.span>
              )}
            </AnimatePresence>
          </NavLink>
        ))}
      </nav>

      {/* AI Status Indicator */}
      <AnimatePresence>
        {(sidebarOpen || mobile) && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="mx-3 mb-3 p-3 glass rounded-xl border border-primary-500/20"
          >
            <div className="flex items-center gap-2 mb-1.5">
              <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs font-medium text-emerald-400">AI Engine Active</span>
            </div>
            <p className="text-xs text-slate-500">Processing 3 resumes...</p>
            <div className="mt-2 progress-bar">
              <div className="progress-fill" style={{ width: '65%' }} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* User profile */}
      <div className={`p-3 border-t border-white/5 ${!sidebarOpen && !mobile ? 'flex justify-center' : ''}`}>
        <div className={`flex items-center gap-3 p-2 rounded-xl hover:bg-white/5 transition-all cursor-pointer ${!sidebarOpen && !mobile ? 'justify-center' : ''}`}>
          <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${getAvatarGradient(user?.name)} flex items-center justify-center text-white text-xs font-bold flex-shrink-0`}>
            {getInitials(user?.name || 'User')}
          </div>
          <AnimatePresence>
            {(sidebarOpen || mobile) && (
              <motion.div
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: 'auto' }}
                exit={{ opacity: 0, width: 0 }}
                className="flex-1 min-w-0 overflow-hidden"
              >
                <p className="text-sm font-medium text-white truncate">{user?.name || 'Recruiter'}</p>
                <p className="text-xs text-slate-500 truncate">{user?.company || 'SmartHire'}</p>
              </motion.div>
            )}
          </AnimatePresence>
          {(sidebarOpen || mobile) && (
            <button
              onClick={logout}
              className="p-1.5 text-slate-500 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-all"
              title="Logout"
            >
              <LogOut className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>
    </div>
  )

  return (
    <div className="flex h-screen bg-dark-950 overflow-hidden">
      {/* Desktop Sidebar */}
      <div className={`hidden lg:flex flex-col glass border-r border-white/5 transition-all duration-300 ${sidebarOpen ? 'w-64' : 'w-16'}`}>
        <Sidebar />
      </div>

      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed left-0 top-0 bottom-0 z-50 w-64 glass border-r border-white/5 lg:hidden flex flex-col"
            >
              <Sidebar mobile />
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Bar */}
        <header className="glass border-b border-white/5 px-4 lg:px-6 h-14 flex items-center gap-4 flex-shrink-0">
          {/* Toggle sidebar / mobile menu */}
          <button
            onClick={() => { window.innerWidth >= 1024 ? setSidebarOpen(o => !o) : setMobileOpen(o => !o) }}
            className="p-2 text-slate-400 hover:text-white hover:bg-white/5 rounded-lg transition-all"
          >
            <Menu className="w-4 h-4" />
          </button>

          {/* Search */}
          <div className="flex-1 max-w-md">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input
                type="text"
                placeholder="Search candidates, jobs..."
                className="w-full bg-dark-900/60 border border-white/8 text-sm text-white placeholder-slate-600 rounded-xl pl-9 pr-4 py-2 focus:outline-none focus:border-primary-500/50 focus:ring-1 focus:ring-primary-500/20 transition-all"
              />
            </div>
          </div>

          <div className="ml-auto flex items-center gap-2">
            {/* Offline Mode badge */}
            {offlineMode && (
              <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 bg-amber-500/10 border border-amber-500/20 rounded-lg">
                <span className="w-1.5 h-1.5 bg-amber-400 rounded-full" />
                <span className="text-xs font-medium text-amber-400">Demo Mode</span>
              </div>
            )}

            {/* AI Badge */}
            <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 glass rounded-lg border border-primary-500/20">
              <Zap className="w-3.5 h-3.5 text-primary-400" />
              <span className="text-xs font-medium text-primary-300">AI Active</span>
            </div>

            {/* Theme */}
            <button onClick={toggleTheme} className="p-2 text-slate-400 hover:text-white hover:bg-white/5 rounded-lg transition-all">
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Notifications */}
            <div className="relative">
              <button
                onClick={() => setNotifOpen(o => !o)}
                className="relative p-2 text-slate-400 hover:text-white hover:bg-white/5 rounded-lg transition-all"
              >
                <Bell className="w-4 h-4" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-primary-500 rounded-full" />
              </button>
              <AnimatePresence>
                {notifOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.95 }}
                    className="absolute right-0 mt-2 w-80 glass rounded-2xl border border-white/8 shadow-card p-4 z-50"
                  >
                    <h3 className="font-semibold text-white text-sm mb-3">Notifications</h3>
                    {[
                      { text: '3 new resumes processed', time: '5m ago', dot: 'bg-primary-500' },
                      { text: 'Alexandra Chen shortlisted', time: '1h ago', dot: 'bg-emerald-500' },
                      { text: 'New ML Engineer applicant', time: '3h ago', dot: 'bg-accent-500' },
                    ].map((n, i) => (
                      <div key={i} className="flex items-start gap-3 py-2 border-b border-white/5 last:border-0">
                        <div className={`mt-1.5 w-2 h-2 rounded-full flex-shrink-0 ${n.dot}`} />
                        <div className="flex-1">
                          <p className="text-xs text-slate-300">{n.text}</p>
                          <p className="text-xs text-slate-600 mt-0.5">{n.time}</p>
                        </div>
                      </div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* User Avatar */}
            <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${getAvatarGradient(user?.name)} flex items-center justify-center text-white text-xs font-bold cursor-pointer`}>
              {getInitials(user?.name || 'U')}
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-4 lg:p-6 bg-grid">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
          >
            <Outlet />
          </motion.div>
        </main>
      </div>
    </div>
  )
}
