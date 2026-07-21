import { useState } from 'react'
import { ChevronUp, ChevronDown } from 'lucide-react'
import { cn } from '../utils/cn.js'
import { formatCount } from '../utils/formatTime.js'

/**
 * Signature vote widget. `orientation="vertical"` for post detail rails,
 * `orientation="horizontal"` for compact feed cards and comment rows.
 */
export default function VoteControl({
  upvotes,
  downvotes,
  userVote,
  onVote,
  orientation = 'horizontal',
  size = 'md',
}) {
  const [pop, setPop] = useState(false)
  const score = upvotes - downvotes

  const handleVote = (direction) => {
    onVote(direction)
    setPop(true)
    setTimeout(() => setPop(false), 350)
  }

  const iconSize = size === 'sm' ? 15 : 18

  return (
    <div
      className={cn(
        'inline-flex items-center rounded-full bg-ink-100/70 dark:bg-ink-800 select-none',
        orientation === 'vertical' ? 'flex-col py-1.5 px-1 gap-0.5' : 'flex-row px-1 py-1 gap-1'
      )}
    >
      <button
        type="button"
        aria-label="Upvote"
        aria-pressed={userVote === 'up'}
        onClick={() => handleVote('up')}
        className={cn(
          'flex items-center justify-center rounded-full p-1 transition-all hover:bg-ember-100 dark:hover:bg-ember-500/20 active:scale-90',
          userVote === 'up' && 'text-ember-500 bg-ember-100 dark:bg-ember-500/20',
          userVote !== 'up' && 'text-ink-500 dark:text-ink-300'
        )}
      >
        <ChevronUp size={iconSize} strokeWidth={2.5} />
      </button>

      <span
        className={cn(
          'font-mono tabular-nums font-medium text-center',
          size === 'sm' ? 'text-xs min-w-[1.5rem]' : 'text-sm min-w-[2rem]',
          orientation === 'vertical' && 'py-0.5',
          pop && 'animate-scale-pop',
          userVote === 'up' && 'text-ember-500',
          userVote === 'down' && 'text-tide-500',
          !userVote && 'text-ink-700 dark:text-ink-200'
        )}
      >
        {formatCount(score)}
      </span>

      <button
        type="button"
        aria-label="Downvote"
        aria-pressed={userVote === 'down'}
        onClick={() => handleVote('down')}
        className={cn(
          'flex items-center justify-center rounded-full p-1 transition-all hover:bg-tide-100 dark:hover:bg-tide-500/20 active:scale-90',
          userVote === 'down' && 'text-tide-500 bg-tide-100 dark:bg-tide-500/20',
          userVote !== 'down' && 'text-ink-500 dark:text-ink-300'
        )}
      >
        <ChevronDown size={iconSize} strokeWidth={2.5} />
      </button>
    </div>
  )
}
