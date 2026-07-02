import { Link } from 'react-router-dom'
import { MessageCircle, ShieldCheck } from 'lucide-react'

const gradients = [
  'from-sky to-sage',
  'from-clay to-amber',
  'from-sage to-amber',
  'from-sky to-clay',
  'from-amber to-sky',
  'from-clay to-sage',
]

export default function ExploreTile({ artisan, index = 0, tall = false }) {
  const gradient = gradients[index % gradients.length]

  return (
    <Link
      to={`/artisan/${artisan.id}`}
      className={`group relative block overflow-hidden rounded-2xl bg-gradient-to-br ${gradient} shadow-sm transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg ${
        tall ? 'aspect-[3/4]' : 'aspect-square'
      }`}
    >
      {/* Subtle dot texture standing in for a portfolio photo */}
      <svg className="absolute inset-0 h-full w-full opacity-20 mix-blend-overlay">
        <pattern id={`et-${artisan.id}`} width="18" height="18" patternUnits="userSpaceOnUse">
          <circle cx="9" cy="9" r="1.3" fill="white" />
        </pattern>
        <rect width="100%" height="100%" fill={`url(#et-${artisan.id})`} />
      </svg>

      {/* Bottom gradient scrim for text legibility */}
      <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

      {artisan.verified && (
        <span className="absolute right-2.5 top-2.5 flex items-center gap-1 rounded-full bg-black/40 px-2 py-1 font-mono text-[9px] uppercase tracking-wide text-white backdrop-blur-sm">
          <ShieldCheck size={11} className="text-sage" />
        </span>
      )}

      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-3">
        <div className="min-w-0">
          <p className="truncate font-display text-sm font-semibold text-white">{artisan.name}</p>
          <p className="truncate text-[11px] text-white/75">{artisan.trade}</p>
        </div>
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/90 text-ink transition-transform group-hover:scale-110">
          <MessageCircle size={13} />
        </span>
      </div>
    </Link>
  )
}
