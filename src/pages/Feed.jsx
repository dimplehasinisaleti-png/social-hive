import { useMemo, useState } from 'react'
import { Flame, Clock, TrendingUp, Rss } from 'lucide-react'
import PostCard from '../components/PostCard.jsx'
import EmptyState from '../components/EmptyState.jsx'
import { useApp } from '../context/AppContext.jsx'
import { cn } from '../utils/cn.js'
import { NOW } from '../utils/formatTime.js'

const SORTS = [
  { id: 'hot', label: 'Hot', icon: Flame },
  { id: 'new', label: 'New', icon: Clock },
  { id: 'top', label: 'Top', icon: TrendingUp },
]

export default function Feed() {
  const { posts, communities } = useApp()
  const [sort, setSort] = useState('hot')
  const [scope, setScope] = useState('all') // 'all' | 'joined'

  const joinedIds = useMemo(
    () => new Set(communities.filter((c) => c.joined).map((c) => c.id)),
    [communities]
  )

  const visiblePosts = useMemo(() => {
    let list = scope === 'joined' ? posts.filter((p) => joinedIds.has(p.communityId)) : posts

    list = [...list]
    if (sort === 'new') {
      list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    } else if (sort === 'top') {
      list.sort((a, b) => (b.upvotes - b.downvotes) - (a.upvotes - a.downvotes))
    } else {
      // hot: recency-weighted score
      list.sort((a, b) => {
        const scoreA = (a.upvotes - a.downvotes) / Math.pow((NOW - new Date(a.createdAt)) / 3600000 + 2, 1.3)
        const scoreB = (b.upvotes - b.downvotes) / Math.pow((NOW - new Date(b.createdAt)) / 3600000 + 2, 1.3)
        return scoreB - scoreA
      })
    }
    return list
  }, [posts, sort, scope, joinedIds])

  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex items-center justify-between gap-3 mb-5 flex-wrap">
        <div className="flex items-center gap-1 bg-white dark:bg-ink-800 rounded-full p-1 border border-ink-100 dark:border-ink-700">
          {SORTS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setSort(id)}
              className={cn(
                'flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-sm font-medium transition-colors',
                sort === id
                  ? 'bg-signal-500 text-white'
                  : 'text-ink-600 dark:text-ink-300 hover:bg-ink-100 dark:hover:bg-ink-700'
              )}
            >
              <Icon size={14} />
              {label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1 bg-white dark:bg-ink-800 rounded-full p-1 border border-ink-100 dark:border-ink-700">
          <button
            onClick={() => setScope('all')}
            className={cn(
              'px-3.5 py-1.5 rounded-full text-sm font-medium transition-colors',
              scope === 'all'
                ? 'bg-ink-900 dark:bg-paper text-white dark:text-ink-900'
                : 'text-ink-600 dark:text-ink-300 hover:bg-ink-100 dark:hover:bg-ink-700'
            )}
          >
            All
          </button>
          <button
            onClick={() => setScope('joined')}
            className={cn(
              'px-3.5 py-1.5 rounded-full text-sm font-medium transition-colors',
              scope === 'joined'
                ? 'bg-ink-900 dark:bg-paper text-white dark:text-ink-900'
                : 'text-ink-600 dark:text-ink-300 hover:bg-ink-100 dark:hover:bg-ink-700'
            )}
          >
            Joined
          </button>
        </div>
      </div>

      {visiblePosts.length === 0 ? (
        <EmptyState
          icon={Rss}
          title="No posts here yet"
          description="Join a few communities or switch back to All to see what's happening."
        />
      ) : (
        <div className="flex flex-col gap-4">
          {visiblePosts.map((post, i) => (
            <PostCard key={post.id} post={post} style={{ animationDelay: `${Math.min(i, 8) * 40}ms` }} />
          ))}
        </div>
      )}
    </div>
  )
}
