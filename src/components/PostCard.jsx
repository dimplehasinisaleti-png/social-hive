import { Link } from 'react-router-dom'
import { MessageCircle, Share2, Bookmark } from 'lucide-react'
import Avatar from './Avatar.jsx'
import Tag from './Tag.jsx'
import VoteControl from './VoteControl.jsx'
import { findCommunity } from '../data/communities.js'
import { findUser } from '../data/users.js'
import { timeAgo } from '../utils/formatTime.js'
import { useApp } from '../context/AppContext.jsx'

export default function PostCard({ post, style }) {
  const { votePost, voteMap } = useApp()
  const community = findCommunity(post.communityId)
  const author = findUser(post.authorId)
  const userVote = voteMap[`post:${post.id}`] ?? null

  return (
    <article
      style={style}
      className="animate-fade-up group bg-white dark:bg-ink-800 rounded-2xl shadow-card dark:shadow-card-dark border border-ink-100 dark:border-ink-700 overflow-hidden transition-transform hover:-translate-y-0.5"
    >
      <div className="p-4 sm:p-5">
        <div className="flex items-center gap-2 mb-3">
          <Link
            to={`/c/${community?.slug}`}
            className="flex items-center gap-1.5 font-semibold text-sm text-ink-900 dark:text-paper hover:text-signal-600 dark:hover:text-signal-300 transition-colors"
          >
            <span
              className="w-6 h-6 rounded-full flex items-center justify-center text-xs"
              style={{ backgroundColor: `${community?.color}22` }}
            >
              {community?.icon}
            </span>
            k/{community?.slug}
          </Link>
          <span className="text-ink-500 dark:text-ink-500 text-sm">·</span>
          <div className="flex items-center gap-1.5 text-ink-500 dark:text-ink-500 text-sm">
            <Avatar src={author?.avatar} alt={author?.displayName} size="sm" />
            <span>{author?.displayName}</span>
            <span className="font-mono text-xs">{timeAgo(post.createdAt)}</span>
          </div>
        </div>

        <Link to={`/post/${post.id}`}>
          <h2 className="font-display font-semibold text-lg sm:text-xl leading-snug text-balance text-ink-900 dark:text-paper mb-1.5 group-hover:text-signal-600 dark:group-hover:text-signal-300 transition-colors">
            {post.title}
          </h2>
          <p className="text-ink-600 dark:text-ink-300 text-sm leading-relaxed line-clamp-3 mb-3">
            {post.content}
          </p>
        </Link>

        {post.image && (
          <Link to={`/post/${post.id}`}>
            <div className="rounded-xl overflow-hidden mb-3 bg-ink-100 dark:bg-ink-700 max-h-[420px]">
              <img
                src={post.image}
                alt=""
                className="w-full h-full object-cover max-h-[420px] transition-transform duration-500 group-hover:scale-[1.02]"
                loading="lazy"
              />
            </div>
          </Link>
        )}

        {post.tags?.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-3">
            {post.tags.map((tag) => (
              <Tag key={tag}>{tag}</Tag>
            ))}
          </div>
        )}

        <div className="flex items-center gap-2 pt-1">
          <VoteControl
            upvotes={post.upvotes}
            downvotes={post.downvotes}
            userVote={userVote}
            onVote={(dir) => votePost(post.id, dir)}
            orientation="horizontal"
            size="sm"
          />

          <Link
            to={`/post/${post.id}`}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-ink-500 dark:text-ink-300 hover:bg-ink-100 dark:hover:bg-ink-700 transition-colors text-sm font-medium"
          >
            <MessageCircle size={16} />
            {post.commentCount}
          </Link>

          <button
            type="button"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-ink-500 dark:text-ink-300 hover:bg-ink-100 dark:hover:bg-ink-700 transition-colors text-sm font-medium"
          >
            <Share2 size={16} />
            <span className="hidden sm:inline">Share</span>
          </button>

          <button
            type="button"
            aria-label="Save post"
            className="ml-auto p-2 rounded-full text-ink-500 dark:text-ink-300 hover:bg-ink-100 dark:hover:bg-ink-700 hover:text-signal-500 transition-colors"
          >
            <Bookmark size={16} />
          </button>
        </div>
      </div>
    </article>
  )
}
