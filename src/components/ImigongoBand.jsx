/**
 * ImigongoBand renders an original, tileable geometric pattern inspired by
 * the spiral-and-triangle vocabulary of Rwandan imigongo art — not a
 * reproduction of any specific existing artwork. Used as a decorative band
 * (hero backdrop, section divider, profile banner) across the site.
 */
export default function ImigongoBand({ height = 56, className = '', opacity = 1 }) {
  const uid = 'imigongo'

  return (
    <svg
      viewBox="0 0 240 56"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      style={{ height, width: '100%', display: 'block' }}
      aria-hidden="true"
    >
      <defs>
        <pattern id={uid} width="60" height="56" patternUnits="userSpaceOnUse">
          <rect width="60" height="56" fill="var(--color-imi-white)" />
          {/* Opposing triangle pair */}
          <path d="M0 0 L30 28 L0 56 Z" fill="var(--color-imi-black)" />
          <path d="M60 0 L30 28 L60 56 Z" fill="var(--color-imi-rust)" />
          {/* Central spiral motif, simplified to concentric arcs */}
          <circle cx="30" cy="28" r="9" fill="none" stroke="var(--color-imi-white)" strokeWidth="2" />
          <circle cx="30" cy="28" r="4.5" fill="var(--color-imi-white)" />
        </pattern>
      </defs>
      <rect width="240" height="56" fill={`url(#${uid})`} opacity={opacity} />
    </svg>
  )
}
