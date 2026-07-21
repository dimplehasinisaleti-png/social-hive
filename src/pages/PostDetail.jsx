import { useParams, Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, Share2, Bookmark } from 'lucide-react'
import Avatar from '../components/Avatar.jsx'
import Tag from '../components/Tag.jsx'
import VoteControl from '../components/VoteControl.jsx'
import CommentThread from '../components/CommentThread.jsx'
import EmptyState from '../components/EmptyState.jsx'
import { findCommunity } from '../data/communities.js'
import { findUser } from '../data/users.js'
import { timeAgo } from '../utils/formatTime.js'
import { useApp } from '../context/AppContext.jsx'

export default function PostDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { posts, comments, votePost, voteMap } = useApp()

  const post = posts.find((p) => p.id === id)

  if (!post) {
    return (
      <div className="max-w-2xl mx-auto">
        <EmptyState title="Post not found" description="It may have been removed, or the link is broken." />
      </div>
    )
  }

  const community = findCommunity(post.communityId)
  const author = findUser(post.authorId)
  const postComments = comments.filter((c) => c.postId === post.id)
  const userVote = voteMap[`post:${post.id}`] ?? null

  return (
    <div className="max-w-2xl mx-auto animate-fade-up">
      <button
        type="button"
        onClick={() => navigate(-1)}
        className="flex items-center gap-1.5 text-sm text-ink-500 hover:text-ink-900 dark:hover:text-paper mb-4 transition-colors"
      >
        <ArrowLeft size={16} />
        Back
      </button>

      <article className="bg-white dark:bg-ink-800 rounded-2xl shadow-card dark:shadow-card-dark border border-ink-100 dark:border-ink-700 overflow-hidden">
        <div className="p-5 sm:p-6">
          <div className="flex items-center gap-2 mb-4">
            <Link
              to={`/c/${community?.slug}`}
              className="flex items-center gap-1.5 font-semibold text-sm text-ink-900 dark:text-paper hover:text-signal-600 dark:hover:text-signal-300 transition-colors"
            >
              <span
                className="w-7 h-7 rounded-full flex items-center justify-center text-sm"
                style={{ backgroundColor: `${community?.color}22` }}
              >
                {community?.icon}
              </span>
              k/{community?.slug}
            </Link>
            <span className="text-ink-500 text-sm">·</span>
            <div className="flex items-center gap-1.5 text-ink-500 text-sm">
              <Avatar src={author?.avatar} alt={author?.displayName} size="sm" />
              <span>{author?.displayName}</span>
              <span className="font-mono text-xs">{timeAgo(post.createdAt)}</span>
            </div>
          </div>

          <h1 className="font-display font-bold text-2xl sm:text-3xl leading-tight text-balance text-ink-900 dark:text-paper mb-3">
            {post.title}
          </h1>

          <p className="text-ink-700 dark:text-ink-200 leading-relaxed whitespace-pre-line mb-4">
            {post.content}
          </p>

          {post.image && (
            <div className="rounded-xl overflow-hidden mb-4 bg-ink-100 dark:bg-ink-700">
              <img src={post.image} alt="" className="w-full max-h-[560px] object-cover" />
            </div>
          )}

          {post.tags?.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mb-4">
              {post.tags.map((tag) => (
                <Tag key={tag}>{tag}</Tag>
              ))}
            </div>
          )}

          <div className="flex items-center gap-2 pt-1 border-t border-ink-100 dark:border-ink-700 mt-2 pt-3">
            <VoteControl
              upvotes={post.upvotes}
              downvotes={post.downvotes}
              userVote={userVote}
              onVote={(dir) => votePost(post.id, dir)}
            />
            <button
              type="button"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-ink-500 dark:text-ink-300 hover:bg-ink-100 dark:hover:bg-ink-700 transition-colors text-sm font-medium"
            >
              <Share2 size={16} />
              Share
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

      <div className="bg-white dark:bg-ink-800 rounded-2xl shadow-card dark:shadow-card-dark border border-ink-100 dark:border-ink-700 p-5 sm:p-6 mt-4">
        <h2 className="font-display font-semibold text-lg text-ink-900 dark:text-paper mb-1">
          {postComments.length} Comment{postComments.length === 1 ? '' : 's'}
        </h2>
        <CommentThread postId={post.id} comments={postComments} />
      </div>
    </div>
  )
}
