import { cn } from '../utils/cn.js'

export default function Tag({ children, active = false, onClick, className }) {
  const Comp = onClick ? 'button' : 'span'
  return (
    <Comp
      onClick={onClick}
      className={cn(
        'inline-flex items-center px-2.5 py-1 rounded-full font-mono text-[11px] tracking-wide uppercase transition-colors',
        active
          ? 'bg-signal-500 text-white'
          : 'bg-ink-100 text-ink-600 dark:bg-ink-700 dark:text-ink-300 hover:bg-signal-100 hover:text-signal-700 dark:hover:bg-signal-900/40 dark:hover:text-signal-200',
        onClick && 'cursor-pointer',
        className
      )}
    >
      {children}
    </Comp>
  )
}
