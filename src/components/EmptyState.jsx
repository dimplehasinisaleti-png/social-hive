export default function EmptyState({ icon: Icon, title, description }) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-16 px-6 animate-fade-in">
      {Icon && (
        <div className="w-14 h-14 rounded-2xl bg-ink-100 dark:bg-ink-800 flex items-center justify-center mb-4">
          <Icon size={24} className="text-ink-500" />
        </div>
      )}
      <h3 className="font-display font-semibold text-lg text-ink-900 dark:text-paper mb-1">
        {title}
      </h3>
      {description && (
        <p className="text-sm text-ink-500 max-w-sm">{description}</p>
      )}
    </div>
  )
}
