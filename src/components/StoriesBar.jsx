import { Link } from 'react-router-dom'
import { useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import { artisans } from '../data/mockData'

function initials(name) {
  return name.split(' ').map((p) => p[0]).slice(0, 2).join('')
}

export default function StoriesBar() {
  const containerRef = useRef(null)
  const top = [...artisans].sort((a, b) => b.rating - a.rating).slice(0, 6)

  useEffect(() => {
    const items = containerRef.current?.querySelectorAll('.story-item')
    if (!items) return
    gsap.fromTo(
      items,
      { opacity: 0, scale: 0.7 },
      { opacity: 1, scale: 1, duration: 0.45, stagger: 0.07, ease: 'back.out(1.8)' }
    )
  }, [])

  return (
    <div className="border-b border-ink/10 bg-white">
      <div className="mx-auto max-w-6xl px-5 py-4">
        <p className="mb-3 font-mono text-[11px] uppercase tracking-widest text-ink/40">
          Top rated this week
        </p>
        <div ref={containerRef} className="no-scrollbar flex gap-4 overflow-x-auto pb-1">
          {top.map((a) => (
            <Link
              key={a.id}
              to={`/artisan/${a.id}`}
              className="story-item flex w-16 shrink-0 flex-col items-center gap-1.5 text-center"
            >
              <div className={a.verified ? 'verified-ring' : 'p-[2.5px]'}>
                <div className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-white bg-ink font-display text-sm font-semibold text-paper">
                  {initials(a.name)}
                </div>
              </div>
              <span className="line-clamp-1 w-full text-[11px] font-medium text-ink/70">
                {a.name.split(' ')[0]}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
