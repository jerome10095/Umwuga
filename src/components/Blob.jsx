export default function Blob({ className = '', fill = 'var(--color-clay)', opacity = 1 }) {
  return (
    <svg
      viewBox="0 0 400 400"
      className={className}
      style={{ width: '100%', height: '100%' }}
      aria-hidden="true"
    >
      <path
        fill={fill}
        opacity={opacity}
        d="M320.5 90.5Q360 141 349 199.5Q338 258 293 297.5Q248 337 189 344.5Q130 352 89 309Q48 266 43 205Q38 144 79.5 100.5Q121 57 181 47Q241 37 281 40Q321 43 320.5 90.5Z"
      />
    </svg>
  )
}
