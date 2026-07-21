import { Link } from 'react-router-dom'
import { useApp } from '../context/AppContext.jsx'
import { formatCount } from '../utils/formatTime.js'
import { cn } from '../utils/cn.js'

export default function CommunityCard({ community, style }) {
  const { toggleJoin } = useApp()

  return (
    <div
      style={style}
      className="animate-fade-up bg-white dark:bg-ink-800 rounded-2xl border border-ink-100 dark:border-ink-700 shadow-card dark:shadow-card-dark p-4 sm:p-5 flex items-start gap-4 transition-transform hover:-translate-y-0.5"
    >
      <div
        className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl shrink-0"
        style={{ backgroundColor: `${community.color}1F` }}
      >
        {community.icon}
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <Link to={`/c/${community.slug}`} className="min-w-0">
            <h3 className="font-display font-semibold text-base text-ink-900 dark:text-paper hover:text-signal-600 dark:hover:text-signal-300 transition-colors truncate">
              k/{community.slug}
            </h3>
          </Link>
          <button
            type="button"
            onClick={() => toggleJoin(community.id)}
            className={cn(
              'shrink-0 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors',
              community.joined
                ? 'bg-ink-100 text-ink-700 dark:bg-ink-700 dark:text-ink-200 hover:bg-ink-200 dark:hover:bg-ink-600'
                : 'bg-signal-500 text-white hover:bg-signal-600'
            )}
          >
            {community.joined ? 'Joined' : 'Join'}
          </button>
        </div>
        <p className="text-sm text-ink-600 dark:text-ink-300 mt-1 line-clamp-2">
          {community.description}
        </p>
        <div className="flex items-center gap-3 mt-2 text-xs font-mono text-ink-500">
          <span>{formatCount(community.members)} members</span>
          <span className="w-1 h-1 rounded-full bg-ink-300 dark:bg-ink-600" />
          <span>{community.category}</span>
        </div>
      </div>
    </div>
  )
}
