import { Search, X } from 'lucide-react'
import { cn } from '../utils/cn.js'

export default function SearchBar({ value, onChange, placeholder = 'Search…', className }) {
  return (
    <div
      className={cn(
        'flex items-center gap-2 bg-ink-100/70 dark:bg-ink-800 rounded-full px-3.5 py-2 focus-within:ring-2 focus-within:ring-signal-400 transition-shadow',
        className
      )}
    >
      <Search size={16} className="text-ink-500 shrink-0" />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="bg-transparent outline-none text-sm w-full placeholder:text-ink-500 text-ink-900 dark:text-paper"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange('')}
          aria-label="Clear search"
          className="text-ink-500 hover:text-ink-900 dark:hover:text-paper transition-colors"
        >
          <X size={15} />
        </button>
      )}
    </div>
  )
}
