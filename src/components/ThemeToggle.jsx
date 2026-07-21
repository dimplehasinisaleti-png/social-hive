import { Sun, Moon } from 'lucide-react'
import { useTheme } from '../hooks/useTheme.js'

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Toggle dark mode"
      aria-pressed={isDark}
      className="relative w-14 h-8 rounded-full bg-ink-200 dark:bg-ink-700 transition-colors shrink-0"
    >
      <span
        className={`absolute top-1 left-1 w-6 h-6 rounded-full bg-white dark:bg-ink-900 shadow-md flex items-center justify-center transition-transform duration-300 ease-out ${
          isDark ? 'translate-x-6' : 'translate-x-0'
        }`}
      >
        {isDark ? (
          <Moon size={13} className="text-signal-400" />
        ) : (
          <Sun size={13} className="text-ember-500" />
        )}
      </span>
    </button>
  )
}
