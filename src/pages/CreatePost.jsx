import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Image as ImageIcon, X, ChevronDown } from 'lucide-react'
import { useApp } from '../context/AppContext.jsx'
import { cn } from '../utils/cn.js'

export default function CreatePost() {
  const { communities, addPost } = useApp()
  const navigate = useNavigate()

  const [communityId, setCommunityId] = useState(communities.find((c) => c.joined)?.id ?? communities[0].id)
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [image, setImage] = useState('')
  const [tagInput, setTagInput] = useState('')
  const [tags, setTags] = useState([])
  const [error, setError] = useState('')

  const addTag = () => {
    const clean = tagInput.trim().toLowerCase().replace(/\s+/g, '-')
    if (clean && !tags.includes(clean) && tags.length < 5) {
      setTags((t) => [...t, clean])
    }
    setTagInput('')
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!title.trim()) {
      setError('Your post needs a title.')
      return
    }
    if (!content.trim()) {
      setError('Add a little context in the body.')
      return
    }
    const newPost = addPost({
      communityId,
      title: title.trim(),
      content: content.trim(),
      image: image.trim() || null,
      tags,
    })
    navigate(`/post/${newPost.id}`)
  }

  const selected = communities.find((c) => c.id === communityId)

  return (
    <div className="max-w-2xl mx-auto animate-fade-up">
      <h1 className="font-display font-bold text-2xl sm:text-3xl text-ink-900 dark:text-paper mb-1">
        Create a post
      </h1>
      <p className="text-ink-500 text-sm mb-6">Share something with a community.</p>

      <form
        onSubmit={handleSubmit}
        className="bg-white dark:bg-ink-800 rounded-2xl border border-ink-100 dark:border-ink-700 shadow-card dark:shadow-card-dark p-5 sm:p-6 flex flex-col gap-5"
      >
        {/* Community picker */}
        <div>
          <label className="block text-xs font-mono uppercase tracking-wide text-ink-500 mb-1.5">
            Community
          </label>
          <div className="relative">
            <select
              value={communityId}
              onChange={(e) => setCommunityId(e.target.value)}
              className="w-full appearance-none bg-paper dark:bg-ink-900 border border-ink-200 dark:border-ink-600 rounded-xl pl-10 pr-9 py-2.5 text-sm text-ink-900 dark:text-paper focus:border-signal-400 focus:ring-1 focus:ring-signal-400 transition-colors"
            >
              {communities.map((c) => (
                <option key={c.id} value={c.id}>
                  k/{c.slug} {c.joined ? '' : '(not joined)'}
                </option>
              ))}
            </select>
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-base pointer-events-none">
              {selected?.icon}
            </span>
            <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-500 pointer-events-none" />
          </div>
        </div>

        {/* Title */}
        <div>
          <label className="block text-xs font-mono uppercase tracking-wide text-ink-500 mb-1.5">
            Title
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            maxLength={140}
            placeholder="An interesting, specific title"
            className="w-full bg-paper dark:bg-ink-900 border border-ink-200 dark:border-ink-600 rounded-xl px-3.5 py-2.5 text-sm text-ink-900 dark:text-paper placeholder:text-ink-500 focus:border-signal-400 focus:ring-1 focus:ring-signal-400 transition-colors"
          />
          <div className="text-right text-xs text-ink-400 mt-1 font-mono">{title.length}/140</div>
        </div>

        {/* Content */}
        <div>
          <label className="block text-xs font-mono uppercase tracking-wide text-ink-500 mb-1.5">
            Body
          </label>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={6}
            placeholder="What do you want to say?"
            className="w-full resize-none bg-paper dark:bg-ink-900 border border-ink-200 dark:border-ink-600 rounded-xl px-3.5 py-2.5 text-sm text-ink-900 dark:text-paper placeholder:text-ink-500 focus:border-signal-400 focus:ring-1 focus:ring-signal-400 transition-colors"
          />
        </div>

        {/* Image URL */}
        <div>
          <label className="block text-xs font-mono uppercase tracking-wide text-ink-500 mb-1.5">
            Image URL <span className="normal-case text-ink-400">(optional)</span>
          </label>
          <div className="relative">
            <ImageIcon size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-500" />
            <input
              type="text"
              value={image}
              onChange={(e) => setImage(e.target.value)}
              placeholder="https://example.com/image.jpg"
              className="w-full bg-paper dark:bg-ink-900 border border-ink-200 dark:border-ink-600 rounded-xl pl-10 pr-3.5 py-2.5 text-sm text-ink-900 dark:text-paper placeholder:text-ink-500 focus:border-signal-400 focus:ring-1 focus:ring-signal-400 transition-colors"
            />
          </div>
          {image && (
            <div className="mt-2 rounded-xl overflow-hidden border border-ink-200 dark:border-ink-600 max-h-56">
              <img
                src={image}
                alt="Preview"
                className="w-full h-full object-cover max-h-56"
                onError={(e) => (e.currentTarget.style.display = 'none')}
              />
            </div>
          )}
        </div>

        {/* Tags */}
        <div>
          <label className="block text-xs font-mono uppercase tracking-wide text-ink-500 mb-1.5">
            Tags <span className="normal-case text-ink-400">(up to 5)</span>
          </label>
          <div className="flex flex-wrap gap-1.5 mb-2">
            {tags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-signal-100 dark:bg-signal-900/40 text-signal-700 dark:text-signal-200 font-mono text-[11px]"
              >
                {tag}
                <button
                  type="button"
                  onClick={() => setTags((t) => t.filter((x) => x !== tag))}
                  aria-label={`Remove tag ${tag}`}
                >
                  <X size={12} />
                </button>
              </span>
            ))}
          </div>
          <div className="flex gap-2">
            <input
              type="text"
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault()
                  addTag()
                }
              }}
              placeholder="Add a tag and press Enter"
              disabled={tags.length >= 5}
              className="flex-1 bg-paper dark:bg-ink-900 border border-ink-200 dark:border-ink-600 rounded-xl px-3.5 py-2 text-sm text-ink-900 dark:text-paper placeholder:text-ink-500 focus:border-signal-400 focus:ring-1 focus:ring-signal-400 transition-colors disabled:opacity-50"
            />
            <button
              type="button"
              onClick={addTag}
              disabled={tags.length >= 5}
              className="px-4 py-2 rounded-xl bg-ink-100 dark:bg-ink-700 text-ink-700 dark:text-ink-200 text-sm font-medium hover:bg-ink-200 dark:hover:bg-ink-600 transition-colors disabled:opacity-50"
            >
              Add
            </button>
          </div>
        </div>

        {error && (
          <p className="text-sm text-ember-600 bg-ember-100 rounded-lg px-3 py-2">{error}</p>
        )}

        <div className="flex justify-end gap-3 pt-1">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="px-4 py-2.5 rounded-full text-sm font-semibold text-ink-600 dark:text-ink-300 hover:bg-ink-100 dark:hover:bg-ink-700 transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            className={cn(
              'px-5 py-2.5 rounded-full text-sm font-semibold bg-signal-500 text-white hover:bg-signal-600 hover:shadow-pop transition-all'
            )}
          >
            Publish post
          </button>
        </div>
      </form>
    </div>
  )
}
