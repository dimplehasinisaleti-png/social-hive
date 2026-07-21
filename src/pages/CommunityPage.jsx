import { useParams, Link } from 'react-router-dom'
import { Rss } from 'lucide-react'
import PostCard from '../components/PostCard.jsx'
import EmptyState from '../components/EmptyState.jsx'
import { findCommunity } from '../data/communities.js'
import { useApp } from '../context/AppContext.jsx'
import { formatCount } from '../utils/formatTime.js'
import { cn } from '../utils/cn.js'

export default function CommunityPage() {
  const { slug } = useParams()
  const { posts, communities, toggleJoin } = useApp()

  const community = communities.find((c) => c.slug === slug) || findCommunity(slug)

  if (!community) {
    return (
      <div className="max-w-2xl mx-auto">
        <EmptyState title="Community not found" description="Check the link, or browse all communities." />
      </div>
    )
  }

  const communityPosts = posts.filter((p) => p.communityId === community.id)

  return (
    <div className="max-w-2xl mx-auto">
      <div
        className="rounded-2xl p-6 mb-5 animate-fade-up"
        style={{ backgroundColor: `${community.color}14` }}
      >
        <div className="flex items-start gap-4">
          <div
            className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl shrink-0 bg-white dark:bg-ink-800 shadow-card"
          >
            {community.icon}
          </div>
          <div className="flex-1 min-w-0">
            <h1 className="font-display font-bold text-xl sm:text-2xl text-ink-900 dark:text-paper">
              k/{community.slug}
            </h1>
            <p className="text-sm text-ink-600 dark:text-ink-300 mt-1">{community.description}</p>
            <div className="flex items-center gap-3 mt-2 text-xs font-mono text-ink-500">
              <span>{formatCount(community.members)} members</span>
              <span className="w-1 h-1 rounded-full bg-ink-400" />
              <span>{community.category}</span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => toggleJoin(community.id)}
            className={cn(
              'shrink-0 px-4 py-2 rounded-full text-sm font-semibold transition-colors',
              community.joined
                ? 'bg-white dark:bg-ink-700 text-ink-700 dark:text-ink-200 hover:bg-ink-100 dark:hover:bg-ink-600'
                : 'bg-signal-500 text-white hover:bg-signal-600'
            )}
          >
            {community.joined ? 'Joined' : 'Join'}
          </button>
        </div>
      </div>

      {communityPosts.length === 0 ? (
        <EmptyState
          icon={Rss}
          title="No posts yet"
          description="Be the first to post in this community."
        />
      ) : (
        <div className="flex flex-col gap-4">
          {communityPosts.map((post, i) => (
            <PostCard key={post.id} post={post} style={{ animationDelay: `${Math.min(i, 8) * 40}ms` }} />
          ))}
        </div>
      )}

      <Link
        to="/communities"
        className="block text-center text-sm text-signal-600 dark:text-signal-300 hover:underline mt-6"
      >
        Browse all communities
      </Link>
    </div>
  )
}
