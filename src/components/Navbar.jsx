import { Link, useNavigate } from 'react-router-dom'
import { Menu, PenSquare, Sparkles } from 'lucide-react'
import { useState } from 'react'
import Avatar from './Avatar.jsx'
import SearchBar from './SearchBar.jsx'
import ThemeToggle from './ThemeToggle.jsx'
import { useApp } from '../context/AppContext.jsx'

export default function Navbar({ onMenuClick }) {
  const { currentUser } = useApp()
  const [query, setQuery] = useState('')
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    if (query.trim()) navigate(`/communities?q=${encodeURIComponent(query.trim())}`)
  }

  return (
    <header className="sticky top-0 z-40 bg-paper/90 dark:bg-ink-900/90 backdrop-blur-md border-b border-ink-100 dark:border-ink-700">
      <div className="flex items-center gap-3 px-3 sm:px-5 h-16">
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open menu"
          className="lg:hidden p-2 -ml-1 rounded-full hover:bg-ink-100 dark:hover:bg-ink-800 text-ink-700 dark:text-ink-200 transition-colors"
        >
          <Menu size={22} />
        </button>

        <Link to="/" className="flex items-center gap-2 shrink-0">
          <span className="w-8 h-8 rounded-lg bg-signal-500 flex items-center justify-center">
            <Sparkles size={16} className="text-white" />
          </span>
          <span className="font-display font-bold text-lg text-ink-900 dark:text-paper hidden sm:inline">
            Social Hive
          </span>
        </Link>

        <form onSubmit={handleSubmit} className="flex-1 max-w-xl mx-auto hidden sm:block">
          <SearchBar value={query} onChange={setQuery} placeholder="Search communities…" />
        </form>

        <div className="flex items-center gap-2 ml-auto">
          <Link
            to="/create"
            className="hidden sm:flex items-center gap-1.5 px-4 py-2 rounded-full bg-signal-500 text-white text-sm font-semibold hover:bg-signal-600 hover:shadow-pop transition-all"
          >
            <PenSquare size={15} />
            Create Post
          </Link>
          <Link
            to="/create"
            aria-label="Create post"
            className="sm:hidden p-2 rounded-full bg-signal-500 text-white"
          >
            <PenSquare size={18} />
          </Link>

          <ThemeToggle />

          <Link to="/profile" aria-label="Your profile">
            <Avatar src={currentUser.avatar} alt={currentUser.displayName} size="md" />
          </Link>
        </div>
      </div>
    </header>
  )
}
