// Fixed reference "now" so relative times stay sensible against the dummy
// data regardless of when the app is actually run.
export const NOW = new Date('2026-07-10T12:00:00.000Z')

// Formats an ISO timestamp into a compact relative string, e.g. "3h", "2d", "5mo".
export function timeAgo(isoString) {
  const now = NOW
  const then = new Date(isoString)
  const seconds = Math.max(1, Math.floor((now - then) / 1000))

  const units = [
    { label: 'y', secs: 31536000 },
    { label: 'mo', secs: 2592000 },
    { label: 'w', secs: 604800 },
    { label: 'd', secs: 86400 },
    { label: 'h', secs: 3600 },
    { label: 'm', secs: 60 },
  ]

  for (const unit of units) {
    const value = Math.floor(seconds / unit.secs)
    if (value >= 1) return `${value}${unit.label} ago`
  }
  return 'just now'
}

// Formats a count into a compact form, e.g. 12400 -> "12.4k"
export function formatCount(n) {
  if (n < 1000) return String(n)
  if (n < 1000000) return `${(n / 1000).toFixed(n % 1000 >= 100 ? 1 : 0)}k`
  return `${(n / 1000000).toFixed(1)}M`
}
