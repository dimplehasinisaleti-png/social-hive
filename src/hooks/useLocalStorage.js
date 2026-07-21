import { useEffect, useState } from 'react'

// Persists a piece of state to localStorage, keeping SSR-safety in mind
// (guards for environments without window, though this app is client-only).
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const stored = window.localStorage.getItem(key)
      return stored !== null ? JSON.parse(stored) : initialValue
    } catch {
      return initialValue
    }
  })

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // storage unavailable (private browsing, quota) — fail silently
    }
  }, [key, value])

  return [value, setValue]
}
