// Small classnames combiner — no external dependency needed for this project's scale.
export function cn(...args) {
  return args
    .flat(Infinity)
    .filter(Boolean)
    .join(' ')
}
