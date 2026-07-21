import { useState } from 'react'
import { Link } from 'react-router-dom'
import { MapPin, CalendarDays, Award, FileText } from 'lucide-react'
import Avatar from '../components/Avatar.jsx'
import PostCard from '../components/PostCard.jsx'
import EmptyState from '../components/EmptyState.jsx'
import { useApp } from '../context/AppContext.jsx'
import { formatCount } from '../utils/formatTime.js'
import { cn } from '../utils/cn.js'

const TABS = [
  { id: 'posts', label: 'Posts' },
  { id: 'communities', label: 'Communities' },
]

export default function Profile() {
  const { currentUser, posts, communities } = useApp()
  const [tab, setTab] = useState('posts')

  const myPosts = posts.filter((p) => p.authorId === currentUser.id)
  const joinedCommunities = communities.filter((c) => c.joined)

  const joinedDate = new Date(currentUser.joinedAt).toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  })

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white dark:bg-ink-800 rounded-2xl border border-ink-100 dark:border-ink-700 shadow-card dark:shadow-card-dark p-6 mb-5 animate-fade-up">
        <div className="flex items-start gap-4 flex-wrap sm:flex-nowrap">
          <Avatar src={currentUser.avatar} alt={currentUser.displayName} size="xl" />
          <div className="flex-1 min-w-0">
            <h1 className="font-display font-bold text-2xl text-ink-900 dark:text-paper">
              {currentUser.displayName}
            </h1>
            <p className="text-ink-500 text-sm font-mono">@{currentUser.username}</p>
            <p className="text-ink-600 dark:text-ink-300 text-sm mt-2 leading-relaxed">
              {currentUser.bio}
            </p>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 mt-3 text-xs text-ink-500">
              <span className="flex items-center gap-1">
                <MapPin size={13} /> {currentUser.location}
              </span>
              <span className="flex items-center gap-1">
                <CalendarDays size={13} /> Joined {joinedDate}
              </span>
              <span className="flex items-center gap-1">
                <Award size={13} /> {formatCount(currentUser.karma)} karma
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3 mt-5 pt-5 border-t border-ink-100 dark:border-ink-700">
          <div className="text-center">
            <div className="font-display font-bold text-xl text-ink-900 dark:text-paper">
              {myPosts.length}
            </div>
            <div className="text-xs text-ink-500 font-mono">posts</div>
          </div>
          <div className="text-center">
            <div className="font-display font-bold text-xl text-ink-900 dark:text-paper">
              {joinedCommunities.length}
            </div>
            <div className="text-xs text-ink-500 font-mono">communities</div>
          </div>
          <div className="text-center">
            <div className="font-display font-bold text-xl text-ink-900 dark:text-paper">
              {formatCount(currentUser.karma)}
            </div>
            <div className="text-xs text-ink-500 font-mono">karma</div>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-1 bg-white dark:bg-ink-800 rounded-full p-1 border border-ink-100 dark:border-ink-700 mb-4 w-fit">
        {TABS.map(({ id, label }) => (
          <button
            key={id}
            onClick={() => setTab(id)}
            className={cn(
              'px-4 py-1.5 rounded-full text-sm font-medium transition-colors',
              tab === id
                ? 'bg-signal-500 text-white'
                : 'text-ink-600 dark:text-ink-300 hover:bg-ink-100 dark:hover:bg-ink-700'
            )}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === 'posts' && (
        myPosts.length === 0 ? (
          <EmptyState
            icon={FileText}
            title="No posts yet"
            description="Anything you publish will show up here."
          />
        ) : (
          <div className="flex flex-col gap-4">
            {myPosts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        )
      )}

      {tab === 'communities' && (
        joinedCommunities.length === 0 ? (
          <EmptyState title="No communities joined" description="Browse communities to find your people." />
        ) : (
          <div className="grid sm:grid-cols-2 gap-3">
            {joinedCommunities.map((c) => (
              <Link
                key={c.id}
                to={`/c/${c.slug}`}
                className="flex items-center gap-3 bg-white dark:bg-ink-800 rounded-xl border border-ink-100 dark:border-ink-700 p-4 hover:-translate-y-0.5 transition-transform shadow-card dark:shadow-card-dark"
              >
                <span
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-xl shrink-0"
                  style={{ backgroundColor: `${c.color}22` }}
                >
                  {c.icon}
                </span>
                <div className="min-w-0">
                  <p className="font-semibold text-sm text-ink-900 dark:text-paper truncate">
                    k/{c.slug}
                  </p>
                  <p className="text-xs text-ink-500 font-mono">{formatCount(c.members)} members</p>
                </div>
              </Link>
            ))}
          </div>
        )
      )}
    </div>
  )
}
