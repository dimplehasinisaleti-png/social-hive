import { cn } from '../utils/cn.js'

const SIZES = {
  sm: 'w-7 h-7',
  md: 'w-9 h-9',
  lg: 'w-14 h-14',
  xl: 'w-20 h-20',
}

export default function Avatar({ src, alt, size = 'md', ring = false, className }) {
  return (
    <img
      src={src}
      alt={alt}
      className={cn(
        SIZES[size],
        'rounded-full object-cover shrink-0 bg-ink-100 dark:bg-ink-700',
        ring && 'ring-2 ring-paper dark:ring-ink-900',
        className
      )}
      loading="lazy"
    />
  )
}
