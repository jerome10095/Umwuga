import { useParams, Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { Star, ShieldCheck, MapPin, Clock, MessageCircle, Phone, Image as ImageIcon } from 'lucide-react'
import { artisans, reviews, conversations } from '../data/mockData'
import ArtisanMap from '../components/ArtisanMap'
import ImigongoBand from '../components/ImigongoBand'

function initials(name) {
  return name.split(' ').map((p) => p[0]).slice(0, 2).join('')
}

export default function ArtisanProfile() {
  const { id } = useParams()
  const navigate = useNavigate()
  const artisan = artisans.find((a) => a.id === id)
  const artisanReviews = reviews.filter((r) => r.artisanId === id)
  const [tab, setTab] = useState('portfolio') // portfolio | reviews | about

  if (!artisan) {
    return (
      <div className="mx-auto max-w-2xl px-5 py-20 text-center">
        <p className="text-ink/60">Umunyamwuga not found.</p>
        <Link to="/browse" className="mt-3 inline-block text-clay hover:underline">
          Back to browse
        </Link>
      </div>
    )
  }

  const handleMessage = () => {
    const existing = conversations.find((c) => c.artisanId === artisan.id)
    navigate(existing ? `/messages/${existing.id}` : '/messages')
  }

  return (
    <div className="mx-auto max-w-4xl pb-10">
      {/* Cover banner */}
      <div className="relative h-36 overflow-hidden sm:h-44">
        <ImigongoBand height={176} className="h-full" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-paper" />
      </div>

      <div className="px-5">
        {/* Centered avatar + identity, overlapping the banner */}
        <div className="-mt-12 flex flex-col items-center text-center">
          <div className="relative">
            <div className={artisan.verified ? 'verified-ring' : 'p-[3px]'}>
              <div className="flex h-24 w-24 items-center justify-center rounded-full border-4 border-paper bg-ink font-display text-2xl font-semibold text-paper">
                {initials(artisan.name)}
              </div>
            </div>
            <span className="absolute bottom-1 right-1 h-4 w-4 rounded-full border-[3px] border-paper bg-sage" />
          </div>

          <div className="mt-3 flex items-center gap-2">
            <h1 className="font-display text-2xl font-bold text-ink">{artisan.name}</h1>
            {artisan.verified && <ShieldCheck size={18} className="text-sage" />}
          </div>
          <p className="font-mono text-sm uppercase tracking-wide text-clay">{artisan.trade}</p>
          <p className="mt-1 text-xs text-sage">Online now</p>

          <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-ink/70">{artisan.bio}</p>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5 text-sm text-ink/60">
            <span className="flex items-center gap-1"><MapPin size={13} /> {artisan.location}</span>
            <span className="flex items-center gap-1"><Clock size={13} /> {artisan.years} yrs experience</span>
            <span className="flex items-center gap-1">
              <Star size={13} className="fill-amber text-amber" />
              <span className="font-mono font-semibold">{artisan.rating}</span>
              <span className="text-ink/40">({artisan.reviewCount})</span>
            </span>
          </div>

          {/* Action row */}
          <div className="mt-5 flex items-center gap-2">
            <button
              onClick={handleMessage}
              className="flex items-center gap-2 rounded-full bg-clay px-6 py-2.5 text-sm font-semibold text-white hover:bg-clay-dark"
            >
              <MessageCircle size={16} /> Message
            </button>
            <button
              className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 text-ink/70 hover:border-clay hover:text-clay"
              aria-label="Call"
            >
              <Phone size={16} />
            </button>
            <Link
              to={`/track/${artisan.id}`}
              className="flex h-10 items-center rounded-full border border-ink/15 px-4 text-xs font-medium text-ink/70 hover:border-clay hover:text-clay"
            >
              Live tracking demo
            </Link>
          </div>

          <div className="mt-4 rounded-xl bg-paper-dim px-5 py-2.5">
            <span className="font-mono text-base font-bold text-ink">
              {artisan.rate.toLocaleString()} RWF
            </span>
            <span className="ml-1.5 text-xs text-ink/50">typical day rate</span>
          </div>
        </div>

        {/* Segmented tabs */}
        <div className="sticky top-[57px] z-10 mt-8 flex justify-center border-b border-ink/10 bg-paper/95 backdrop-blur">
          <div className="flex gap-1 rounded-full bg-paper-dim p-1">
            {[
              { key: 'portfolio', label: 'Portfolio' },
              { key: 'reviews', label: `Reviews (${artisanReviews.length})` },
              { key: 'about', label: 'About' },
            ].map((t) => (
              <button
                key={t.key}
                onClick={() => setTab(t.key)}
                className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                  tab === t.key ? 'bg-ink text-paper' : 'text-ink/60 hover:text-ink'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* Tab content */}
        <div className="py-8">
          {tab === 'portfolio' && (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {artisan.portfolio.map((p) => (
                <div
                  key={p}
                  className="flex aspect-square flex-col items-center justify-center gap-1.5 rounded-xl border border-dashed border-ink/20 bg-paper-dim text-ink/35"
                >
                  <ImageIcon size={20} />
                  <span className="font-mono text-[10px]">photo {p}</span>
                </div>
              ))}
            </div>
          )}

          {tab === 'reviews' && (
            <div className="space-y-4">
              {artisanReviews.length === 0 && (
                <p className="text-sm text-ink/50">No reviews yet for this profile.</p>
              )}
              {artisanReviews.map((r) => (
                <div key={r.id} className="rounded-xl border border-ink/10 bg-white p-4">
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-ink">{r.clientName}</span>
                    <span className="flex items-center gap-1 font-mono text-xs text-ink/50">
                      <Star size={12} className="fill-amber text-amber" /> {r.rating}.0 · {r.daysAgo}d ago
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink/70">{r.comment}</p>
                </div>
              ))}
            </div>
          )}

          {tab === 'about' && (
            <div className="space-y-6">
              <p className="text-sm leading-relaxed text-ink/70">{artisan.bio}</p>
              <div>
                <h3 className="font-display text-lg font-semibold text-ink">Service area</h3>
                <div className="mt-3">
                  <ArtisanMap
                    artisans={[artisan]}
                    center={[artisan.lat, artisan.lng]}
                    zoom={13}
                    height="280px"
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
