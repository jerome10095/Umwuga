export default function Sparkle({ className = '', color = 'var(--color-clay)' }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <path
        d="M10 4 Q12 14 22 16 Q12 18 10 28 Q8 18 -2 16 Q8 14 10 4Z"
        fill={color}
        transform="translate(2 2)"
      />
      <circle cx="32" cy="10" r="2" fill={color} />
      <circle cx="34" cy="20" r="1.3" fill={color} />
    </svg>
  )
}
