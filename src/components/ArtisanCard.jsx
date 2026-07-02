import { Link } from 'react-router-dom'
import { useRef, useState } from 'react'
import { gsap } from 'gsap'
import { Star, ShieldCheck, MapPin, Heart, Bookmark, MessageCircle } from 'lucide-react'

function initials(name) {
  return name.split(' ').map((p) => p[0]).slice(0, 2).join('')
}

// Deterministic gradient per artisan id so cover banners feel varied but stable
const gradients = [
  'from-sky to-sage',
  'from-clay to-amber',
  'from-sage to-amber',
  'from-sky to-clay',
  'from-amber to-sky',
  'from-clay to-sage',
]

export default function ArtisanCard({ artisan, index = 0 }) {
  const [liked, setLiked] = useState(false)
  const [saved, setSaved] = useState(false)
  const heartRef = useRef(null)
  const bookmarkRef = useRef(null)

  const gradient = gradients[index % gradients.length]

  const pop = (ref) => {
    gsap.fromTo(ref.current, { scale: 0.6 }, { scale: 1, duration: 0.45, ease: 'elastic.out(1, 0.5)' })
  }

  const handleLike = (e) => {
    e.preventDefault()
    setLiked((v) => !v)
    pop(heartRef)
  }

  const handleSave = (e) => {
    e.preventDefault()
    setSaved((v) => !v)
    pop(bookmarkRef)
  }

  return (
    <Link
      to={`/artisan/${artisan.id}`}
      className="group block overflow-hidden rounded-xl border border-ink/10 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
    >
      {/* Cover banner */}
      <div className={`relative h-24 bg-gradient-to-br ${gradient}`}>
        <div className="absolute inset-0 opacity-20 mix-blend-overlay">
          <svg width="100%" height="100%">
            <pattern id={`p-${artisan.id}`} width="20" height="20" patternUnits="userSpaceOnUse">
              <circle cx="10" cy="10" r="1.4" fill="white" />
            </pattern>
            <rect width="100%" height="100%" fill={`url(#p-${artisan.id})`} />
          </svg>
        </div>
      </div>

      <div className="relative px-4 pb-4">
        {/* Avatar overlapping the banner */}
        <div className={`-mt-8 mb-2 inline-block ${artisan.verified ? 'verified-ring' : 'p-[2.5px]'}`}>
          <div className="flex h-16 w-16 items-center justify-center rounded-full border-4 border-white bg-ink font-display text-lg font-semibold text-paper">
            {initials(artisan.name)}
          </div>
        </div>

        <div className="flex items-start justify-between gap-2">
          <div>
            <div className="flex items-center gap-1.5">
              <h3 className="font-display text-base font-semibold leading-tight text-ink">
                {artisan.name}
              </h3>
              {artisan.verified && <ShieldCheck size={15} className="shrink-0 text-sage" />}
            </div>
            <p className="font-mono text-xs uppercase tracking-wide text-clay">{artisan.trade}</p>
          </div>
          <div className="flex items-center gap-1 whitespace-nowrap rounded-full bg-paper-dim px-2 py-1">
            <Star size={12} className="fill-amber text-amber" />
            <span className="font-mono text-xs font-semibold text-ink">{artisan.rating}</span>
          </div>
        </div>

        <p className="mt-2 text-sm leading-relaxed text-ink/65 line-clamp-2">{artisan.bio}</p>

        <div className="mt-2 flex items-center gap-1 text-xs text-ink/50">
          <MapPin size={12} />
          {artisan.location}
        </div>

        {/* Feed-style action row */}
        <div className="mt-3 flex items-center justify-between border-t border-ink/10 pt-3">
          <div className="flex items-center gap-4">
            <button onClick={handleLike} className="flex items-center gap-1 text-ink/60 hover:text-clay">
              <Heart
                ref={heartRef}
                size={18}
                className={liked ? 'fill-clay text-clay' : ''}
              />
              <span className="text-xs font-medium">{artisan.reviewCount + (liked ? 1 : 0)}</span>
            </button>
            <span className="flex items-center gap-1 text-ink/60">
              <MessageCircle size={17} />
              <span className="text-xs font-medium">Ask</span>
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="font-mono text-sm font-semibold text-ink">
              {artisan.rate.toLocaleString()} <span className="text-xs font-normal text-ink/50">RWF</span>
            </span>
            <button onClick={handleSave} className="text-ink/60 hover:text-sky">
              <Bookmark ref={bookmarkRef} size={18} className={saved ? 'fill-sky text-sky' : ''} />
            </button>
          </div>
        </div>
      </div>
    </Link>
  )
}
