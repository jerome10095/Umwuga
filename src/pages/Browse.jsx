import { useState, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search, SlidersHorizontal, List, Map as MapIcon, Star } from 'lucide-react'
import { artisans, categories } from '../data/mockData'
import ArtisanCard from '../components/ArtisanCard'
import ArtisanMap from '../components/ArtisanMap'
import Reveal from '../components/Reveal'

export default function Browse() {
  const [params, setParams] = useSearchParams()
  const [query, setQuery] = useState('')
  const activeCategory = params.get('category') || 'all'
  const [verifiedOnly, setVerifiedOnly] = useState(false)
  const [view, setView] = useState('list') // 'list' | 'map'

  const filtered = useMemo(() => {
    return artisans.filter((a) => {
      const matchesCategory =
        activeCategory === 'all' || a.trade.toLowerCase().includes(activeCategory)
      const matchesQuery =
        !query ||
        a.name.toLowerCase().includes(query.toLowerCase()) ||
        a.trade.toLowerCase().includes(query.toLowerCase()) ||
        a.location.toLowerCase().includes(query.toLowerCase())
      const matchesVerified = !verifiedOnly || a.verified
      return matchesCategory && matchesQuery && matchesVerified
    })
  }, [activeCategory, query, verifiedOnly])

  return (
    <div className="mx-auto max-w-6xl px-5 py-10">
      <h1 className="font-display text-3xl font-bold text-ink">Find an Umunyamwuga</h1>
      <p className="mt-2 text-ink/60">{filtered.length} Abanyamwuga match your search</p>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink/40" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name, trade, or location..."
            className="w-full rounded-sm border border-ink/20 bg-white py-3 pl-10 pr-4 text-sm outline-none focus:border-clay"
          />
        </div>
        <label className="flex items-center gap-2 whitespace-nowrap rounded-sm border border-ink/20 bg-white px-4 py-3 text-sm">
          <input
            type="checkbox"
            checked={verifiedOnly}
            onChange={(e) => setVerifiedOnly(e.target.checked)}
            className="accent-clay"
          />
          Verified only
        </label>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setParams({})}
            className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
              activeCategory === 'all'
                ? 'bg-ink text-paper'
                : 'border border-ink/20 text-ink/70 hover:border-ink'
            }`}
          >
            All trades
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setParams({ category: cat.id })}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                activeCategory === cat.id
                  ? 'bg-ink text-paper'
                  : 'border border-ink/20 text-ink/70 hover:border-ink'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        <div className="flex shrink-0 gap-1 rounded-sm border border-ink/20 bg-white p-1">
          <button
            onClick={() => setView('list')}
            className={`flex items-center gap-1.5 rounded-sm px-3 py-1.5 text-sm font-medium transition-colors ${
              view === 'list' ? 'bg-ink text-paper' : 'text-ink/60 hover:text-ink'
            }`}
          >
            <List size={14} /> List
          </button>
          <button
            onClick={() => setView('map')}
            className={`flex items-center gap-1.5 rounded-sm px-3 py-1.5 text-sm font-medium transition-colors ${
              view === 'map' ? 'bg-ink text-paper' : 'text-ink/60 hover:text-ink'
            }`}
          >
            <MapIcon size={14} /> Map
          </button>
        </div>
      </div>

      {view === 'map' ? (
        <div className="mt-8">
          <div className="relative">
            <ArtisanMap artisans={filtered} height="520px" />

            {/* Floating "nearby" carousel over the map, mobile map-app pattern */}
            <div className="no-scrollbar pointer-events-none absolute inset-x-0 bottom-3 flex gap-3 overflow-x-auto px-3">
              {filtered.slice(0, 8).map((a) => (
                <Link
                  key={a.id}
                  to={`/artisan/${a.id}`}
                  className="pointer-events-auto flex w-52 shrink-0 items-center gap-2.5 rounded-xl border border-ink/10 bg-white/95 p-2.5 shadow-lg backdrop-blur"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ink font-display text-xs font-semibold text-paper">
                    {a.name.split(' ').map((p) => p[0]).slice(0, 2).join('')}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-ink">{a.name}</p>
                    <p className="flex items-center gap-1 text-xs text-ink/50">
                      <Star size={11} className="fill-amber text-amber" /> {a.rating} · {a.trade}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
          <p className="mt-3 text-xs text-ink/50">
            <span className="mr-1 inline-block h-2.5 w-2.5 rounded-full bg-sage align-middle" />
            Verified Umunyamwuga
            <span className="ml-4 mr-1 inline-block h-2.5 w-2.5 rounded-full bg-clay align-middle" />
            Not yet verified
          </p>
        </div>
      ) : (
        <div className="mt-8 columns-1 gap-5 sm:columns-2 lg:columns-3">
          {filtered.map((a, i) => (
            <Reveal key={a.id} delay={(i % 3) * 0.06} className="mb-5 break-inside-avoid">
              <ArtisanCard artisan={a} index={i} />
            </Reveal>
          ))}
        </div>
      )}

      {filtered.length === 0 && (
        <div className="mt-16 flex flex-col items-center gap-3 text-center">
          <SlidersHorizontal size={28} className="text-ink/30" />
          <p className="text-ink/60">No Abanyamwuga match those filters yet. Try widening your search.</p>
        </div>
      )}
    </div>
  )
}
