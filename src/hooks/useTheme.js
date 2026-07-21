import { useEffect } from 'react'
import { useLocalStorage } from './useLocalStorage.js'

// Manages dark/light theme, persisted to localStorage and synced to the
// document root so Tailwind's `dark:` variant (class strategy) picks it up.
export function useTheme() {
  const prefersDark = window.matchMedia?.('(prefers-color-scheme: dark)').matches
  const [theme, setTheme] = useLocalStorage('Social Hive-theme', prefersDark ? 'dark' : 'light')

  useEffect(() => {
    const root = document.documentElement
    if (theme === 'dark') {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }
  }, [theme])

  const toggleTheme = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))

  return { theme, toggleTheme }
}
