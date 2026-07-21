import { Link } from 'react-router-dom'
import { Compass } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="max-w-md mx-auto text-center py-20 animate-fade-up">
      <div className="w-16 h-16 rounded-2xl bg-signal-100 dark:bg-signal-900/30 flex items-center justify-center mx-auto mb-5">
        <Compass size={26} className="text-signal-500" />
      </div>
      <h1 className="font-display font-bold text-3xl text-ink-900 dark:text-paper mb-2">
        Lost the thread
      </h1>
      <p className="text-ink-500 text-sm mb-6">
        This page doesn't exist, or has drifted somewhere else.
      </p>
      <Link
        to="/"
        className="inline-flex px-5 py-2.5 rounded-full bg-signal-500 text-white text-sm font-semibold hover:bg-signal-600 transition-colors"
      >
        Back to feed
      </Link>
    </div>
  )
}
