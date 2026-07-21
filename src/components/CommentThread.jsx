import { useState } from 'react'
import { CornerDownRight } from 'lucide-react'
import Avatar from './Avatar.jsx'
import VoteControl from './VoteControl.jsx'
import { findUser } from '../data/users.js'
import { timeAgo } from '../utils/formatTime.js'
import { useApp } from '../context/AppContext.jsx'
import { cn } from '../utils/cn.js'

function CommentComposer({ onSubmit, onCancel, autoFocus = false }) {
  const [value, setValue] = useState('')

  const submit = () => {
    if (!value.trim()) return
    onSubmit(value.trim())
    setValue('')
  }

  return (
    <div className="mt-2 mb-1">
      <textarea
        autoFocus={autoFocus}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Write a reply…"
        rows={2}
        className="w-full resize-none rounded-xl border border-ink-200 dark:border-ink-600 bg-paper dark:bg-ink-900 px-3 py-2 text-sm text-ink-900 dark:text-paper placeholder:text-ink-500 focus:border-signal-400 focus:ring-1 focus:ring-signal-400 transition-colors"
      />
      <div className="flex gap-2 mt-1.5 justify-end">
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="px-3 py-1 text-xs font-medium rounded-full text-ink-500 hover:bg-ink-100 dark:hover:bg-ink-700 transition-colors"
          >
            Cancel
          </button>
        )}
        <button
          type="button"
          onClick={submit}
          className="px-3.5 py-1 text-xs font-semibold rounded-full bg-signal-500 text-white hover:bg-signal-600 transition-colors disabled:opacity-40"
          disabled={!value.trim()}
        >
          Reply
        </button>
      </div>
    </div>
  )
}

function CommentNode({ comment, depth, childrenMap, postId }) {
  const { voteMap, voteComment, addComment } = useApp()
  const [showReply, setShowReply] = useState(false)
  const [collapsed, setCollapsed] = useState(false)

  const author = findUser(comment.authorId)
  const userVote = voteMap[`comment:${comment.id}`] ?? null
  const replies = childrenMap[comment.id] || []

  return (
    <div className={cn(depth > 0 && 'thread-rail ml-4 sm:ml-5 pl-4 sm:pl-5')}>
      <div className="flex items-start gap-2.5 py-2.5">
        <Avatar src={author?.avatar} alt={author?.displayName} size="sm" />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="font-semibold text-sm text-ink-900 dark:text-paper">
              {author?.displayName}
            </span>
            <span className="font-mono text-xs text-ink-500">{timeAgo(comment.createdAt)}</span>
            {replies.length > 0 && (
              <button
                type="button"
                onClick={() => setCollapsed((c) => !c)}
                className="font-mono text-xs text-signal-500 hover:underline ml-1"
              >
                {collapsed ? `+ ${replies.length} repl${replies.length === 1 ? 'y' : 'ies'}` : '– collapse'}
              </button>
            )}
          </div>

          <p className="text-sm text-ink-700 dark:text-ink-200 leading-relaxed mt-0.5">
            {comment.content}
          </p>

          <div className="flex items-center gap-1 mt-1.5">
            <VoteControl
              upvotes={comment.upvotes}
              downvotes={comment.downvotes}
              userVote={userVote}
              onVote={(dir) => voteComment(comment.id, dir)}
              orientation="horizontal"
              size="sm"
            />
            <button
              type="button"
              onClick={() => setShowReply((s) => !s)}
              className="flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium text-ink-500 hover:bg-ink-100 dark:hover:bg-ink-700 transition-colors"
            >
              <CornerDownRight size={13} />
              Reply
            </button>
          </div>

          {showReply && (
            <CommentComposer
              autoFocus
              onCancel={() => setShowReply(false)}
              onSubmit={(text) => {
                addComment(postId, text, comment.id)
                setShowReply(false)
                setCollapsed(false)
              }}
            />
          )}
        </div>
      </div>

      {!collapsed && replies.length > 0 && (
        <div className="space-y-0">
          {replies.map((reply) => (
            <CommentNode
              key={reply.id}
              comment={reply}
              depth={depth + 1}
              childrenMap={childrenMap}
              postId={postId}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default function CommentThread({ postId, comments }) {
  const { addComment } = useApp()

  const childrenMap = {}
  const topLevel = []
  for (const c of comments) {
    if (c.parentId) {
      if (!childrenMap[c.parentId]) childrenMap[c.parentId] = []
      childrenMap[c.parentId].push(c)
    } else {
      topLevel.push(c)
    }
  }

  return (
    <div>
      <CommentComposer onSubmit={(text) => addComment(postId, text)} />

      <div className="divide-y divide-ink-100 dark:divide-ink-700 mt-2">
        {topLevel.length === 0 && (
          <p className="text-sm text-ink-500 py-6 text-center">
            No comments yet. Start the conversation.
          </p>
        )}
        {topLevel.map((comment) => (
          <CommentNode
            key={comment.id}
            comment={comment}
            depth={0}
            childrenMap={childrenMap}
            postId={postId}
          />
        ))}
      </div>
    </div>
  )
}
