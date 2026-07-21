import { NavLink } from 'react-router-dom'
import { Home, PenSquare, Compass, User, X, Sparkles } from 'lucide-react'
import { useApp } from '../context/AppContext.jsx'
import { cn } from '../utils/cn.js'

const NAV_ITEMS = [
  { to: '/', label: 'Feed', icon: Home, end: true },
  { to: '/create', label: 'Create Post', icon: PenSquare },
  { to: '/communities', label: 'Communities', icon: Compass },
  { to: '/profile', label: 'Profile', icon: User },
]

function NavItem({ to, label, icon: Icon, end, onClick }) {
  return (
    <NavLink
      to={to}
      end={end}
      onClick={onClick}
      className={({ isActive }) =>
        cn(
          'flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors',
          isActive
            ? 'bg-signal-500/10 text-signal-600 dark:text-signal-300'
            : 'text-ink-600 dark:text-ink-300 hover:bg-ink-100 dark:hover:bg-ink-800'
        )
      }
    >
      <Icon size={18} />
      {label}
    </NavLink>
  )
}

function SidebarContent({ onNavigate, onClose }) {
  const { communities } = useApp()
  const joined = communities.filter((c) => c.joined)

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between px-4 pt-4 pb-2 lg:hidden">
        <span className="flex items-center gap-2">
          <span className="w-7 h-7 rounded-lg bg-signal-500 flex items-center justify-center">
            <Sparkles size={14} className="text-white" />
          </span>
          <span className="font-display font-bold text-ink-900 dark:text-paper">Social Hive</span>
        </span>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="p-2 rounded-full hover:bg-ink-100 dark:hover:bg-ink-800 text-ink-600 dark:text-ink-300"
          >
            <X size={18} />
          </button>
        )}
      </div>

      <nav className="flex flex-col gap-1 px-3 pt-2">
        {NAV_ITEMS.map((item) => (
          <NavItem key={item.to} {...item} onClick={onNavigate} />
        ))}
      </nav>

      <div className="mt-6 px-3 flex-1 overflow-y-auto thin-scrollbar">
        <p className="px-3.5 text-xs font-mono uppercase tracking-wide text-ink-500 mb-2">
          Your Communities
        </p>
        <div className="flex flex-col gap-0.5">
          {joined.map((c) => (
            <NavLink
              key={c.id}
              to={`/c/${c.slug}`}
              onClick={onNavigate}
              className="flex items-center gap-2.5 px-3.5 py-2 rounded-xl text-sm text-ink-700 dark:text-ink-200 hover:bg-ink-100 dark:hover:bg-ink-800 transition-colors"
            >
              <span
                className="w-6 h-6 rounded-full flex items-center justify-center text-xs shrink-0"
                style={{ backgroundColor: `${c.color}22` }}
              >
                {c.icon}
              </span>
              <span className="truncate">k/{c.slug}</span>
            </NavLink>
          ))}
          {joined.length === 0 && (
            <p className="px-3.5 text-xs text-ink-500">No communities joined yet.</p>
          )}
        </div>
      </div>

      <div className="p-4 text-xs text-ink-400 font-mono border-t border-ink-100 dark:border-ink-700">
        Social Hive· dummy data build
      </div>
    </div>
  )
}

export default function Sidebar({ mobileOpen, onClose }) {
  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 border-r border-ink-100 dark:border-ink-700 h-[calc(100vh-4rem)] sticky top-16">
        <SidebarContent />
      </aside>

      {/* Mobile off-canvas */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50">
          <div
            className="absolute inset-0 bg-ink-900/50 animate-fade-in"
            onClick={onClose}
            aria-hidden="true"
          />
          <div className="absolute left-0 top-0 bottom-0 w-72 max-w-[80vw] bg-paper dark:bg-ink-900 shadow-2xl animate-slide-in-left">
            <SidebarContent onNavigate={onClose} onClose={onClose} />
          </div>
        </div>
      )}
    </>
  )
}
