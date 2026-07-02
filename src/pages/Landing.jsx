import { Link } from 'react-router-dom'
import { useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import { Search, ShieldCheck, Star, ArrowRight, Zap, Wrench, Hammer, Flame, PaintRoller, Scissors, Car } from 'lucide-react'
import { categories, artisans } from '../data/mockData'
import ArtisanCard from '../components/ArtisanCard'
import ExploreTile from '../components/ExploreTile'
import StoriesBar from '../components/StoriesBar'
import ImigongoBand from '../components/ImigongoBand'
import Reveal from '../components/Reveal'
import Blob from '../components/Blob'
import Sparkle from '../components/Sparkle'

const iconMap = { Zap, Wrench, Hammer, Flame, PaintRoller, Scissors, Car, Bricks: Hammer }

function StatCounter({ value, label, suffix = '', dark = false }) {
  const ref = useRef(null)

  useEffect(() => {
    const obj = { val: 0 }
    gsap.to(obj, {
      val: value,
      duration: 1.6,
      ease: 'power2.out',
      onUpdate: () => {
        if (ref.current) ref.current.textContent = Math.round(obj.val).toLocaleString() + suffix
      },
    })
  }, [value, suffix])

  return (
    <div>
      <p ref={ref} className={`font-display text-3xl font-bold md:text-4xl ${dark ? 'text-paper' : 'text-ink'}`}>0</p>
      <p className={`mt-1 text-xs uppercase tracking-widest ${dark ? 'text-paper/50' : 'text-ink/50'}`}>{label}</p>
    </div>
  )
}

export default function Landing() {
  const heroRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
      tl.fromTo('.hero-eyebrow', { opacity: 0, y: 12, scale: 0.9 }, { opacity: 1, y: 0, scale: 1, duration: 0.5 })
        .fromTo('.hero-title', { opacity: 0, y: 28 }, { opacity: 1, y: 0, duration: 0.7 }, '-=0.2')
        .fromTo('.hero-copy', { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.6 }, '-=0.35')
        .fromTo('.hero-cta', { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.1 }, '-=0.3')
        .fromTo('.hero-blob', { opacity: 0, scale: 0.7 }, { opacity: 1, scale: 1, duration: 0.9, ease: 'back.out(1.2)' }, '-=0.6')
        .fromTo(
          '.hero-ticket',
          { opacity: 0, y: 40 },
          { opacity: 1, y: 0, duration: 0.6, stagger: 0.12, ease: 'back.out(1.4)' },
          '-=0.5'
        )
        .fromTo('.hero-glass', { opacity: 0, y: -10 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.12 }, '-=0.3')
        .fromTo('.hero-sparkle', { opacity: 0, rotate: -20, scale: 0.5 }, { opacity: 1, rotate: 0, scale: 1, duration: 0.5 }, '-=0.4')
    }, heroRef)
    return () => ctx.revert()
  }, [])

  return (
    <div>
      {/* Hero, framed as a card on a dark backdrop */}
      <section ref={heroRef} className="bg-ink px-3 pb-14 pt-8 sm:px-6 sm:pt-10">
        <div className="mx-auto max-w-6xl">
          <div className="rounded-[28px] bg-gradient-to-br from-sky via-clay to-sage p-[2px] shadow-2xl">
            <div className="relative overflow-hidden rounded-[26px] bg-paper">
              <div className="relative grid gap-10 px-6 py-12 md:grid-cols-2 md:items-center md:px-12 md:py-16">
                <div>
                  <span className="hero-eyebrow relative inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white px-3 py-1.5 font-mono text-xs uppercase tracking-widest text-ink/70 shadow-sm">
                    <Sparkle className="hero-sparkle absolute -right-3 -top-4 h-6 w-6" />
                    Murakaza neza — welcome
                  </span>

                  <h1 className="hero-title mt-5 font-display text-4xl font-bold leading-[1.05] text-ink md:text-5xl">
                    Hire a verified{' '}
                    <span className="bg-gradient-to-r from-sky via-clay to-sage bg-clip-text text-transparent">
                      Umunyamwuga
                    </span>
                    , not a stranger.
                  </h1>
                  <p className="hero-copy mt-5 max-w-md text-base leading-relaxed text-ink/70">
                    Electricians, plumbers, welders, tailors and more — every profile on
                    Umwuga carries a real work history and reviews from past clients, so you
                    know who's walking through your door.
                  </p>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <Link
                      to="/browse"
                      className="hero-cta flex items-center justify-center gap-2 rounded-full bg-clay px-6 py-3.5 font-semibold text-paper transition-transform hover:-translate-y-0.5 hover:bg-clay-dark"
                    >
                      <Search size={18} />
                      Find an Umunyamwuga
                    </Link>
                    <Link
                      to="/join"
                      className="hero-cta flex items-center justify-center gap-2 rounded-full border border-ink/20 px-6 py-3.5 font-semibold text-ink transition-transform hover:-translate-y-0.5 hover:border-ink"
                    >
                      I'm a skilled worker
                      <ArrowRight size={18} />
                    </Link>
                  </div>

                  <div className="mt-10 grid max-w-sm grid-cols-3 gap-4 border-t border-ink/10 pt-6">
                    <StatCounter value={312} label="Jobs done" suffix="+" />
                    <StatCounter value={148} label="Verified Abanyamwuga" suffix="+" />
                    <StatCounter value={4.8} label="Avg rating" />
                  </div>
                </div>

                {/* Blob backdrop + floating ticket stack + glass badges */}
                <div className="relative mx-auto h-80 w-full max-w-sm">
                  <div className="hero-blob absolute inset-0">
                    <Blob fill="var(--color-amber)" opacity={0.35} />
                  </div>

                  <div className="hero-glass absolute -left-2 top-2 z-10 rounded-xl border border-white/40 bg-white/50 px-3 py-2 shadow-lg backdrop-blur-md">
                    <p className="flex items-center gap-1.5 text-xs font-semibold text-ink">
                      <ShieldCheck size={14} className="text-sage" /> ID verified
                    </p>
                  </div>
                  <div className="hero-glass absolute -right-1 top-16 z-10 rounded-xl border border-white/40 bg-white/50 px-3 py-2 shadow-lg backdrop-blur-md">
                    <p className="flex items-center gap-1.5 text-xs font-semibold text-ink">
                      <Star size={14} className="fill-amber text-amber" /> 4.8 rated
                    </p>
                  </div>

                  {artisans.slice(0, 3).map((a, i) => (
                    <div
                      key={a.id}
                      className="hero-ticket ticket-edge absolute w-full rounded-sm border border-ink/15 bg-white p-4 shadow-md"
                      style={{
                        top: `${44 + i * 30}px`,
                        left: `${i * 14}px`,
                        transform: `rotate(${(i - 1) * 2.5}deg)`,
                        zIndex: 3 - i,
                      }}
                    >
                      <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-ink/40">
                        <span>Job Ticket #{104 + i}</span>
                        {a.verified && <ShieldCheck size={12} className="text-sage" />}
                      </div>
                      <p className="mt-2 font-display text-base font-semibold text-ink">{a.name}</p>
                      <p className="font-mono text-xs text-clay">{a.trade}</p>
                      <div className="mt-2 flex items-center gap-1">
                        <Star size={12} className="fill-amber text-amber" />
                        <span className="font-mono text-xs text-ink/60">{a.rating} · {a.reviewCount} jobs</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <ImigongoBand height={14} opacity={0.6} />
            </div>
          </div>
        </div>
      </section>

      <StoriesBar />

      {/* Categories — horizontal scroll, feed style */}
      <section className="mx-auto max-w-6xl px-5 py-14">
        <Reveal>
          <h2 className="font-display text-2xl font-bold text-ink">Imyuga</h2>
          <p className="mt-0.5 text-sm text-ink/50">Browse by trade</p>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="no-scrollbar mt-6 flex gap-3 overflow-x-auto pb-2 sm:grid sm:grid-cols-4 sm:overflow-visible">
            {categories.map((cat) => {
              const Icon = iconMap[cat.icon] || Wrench
              return (
                <Link
                  key={cat.id}
                  to={`/browse?category=${cat.id}`}
                  className="group flex w-28 shrink-0 flex-col items-center gap-2 rounded-xl border border-ink/10 bg-white p-5 text-center transition-all duration-300 hover:-translate-y-1 hover:border-clay hover:shadow-md sm:w-auto"
                >
                  <Icon size={22} className="text-clay transition-transform duration-300 group-hover:scale-125 group-hover:-rotate-6" />
                  <span className="text-sm font-medium text-ink">{cat.name}</span>
                </Link>
              )
            })}
          </div>
        </Reveal>
      </section>

      {/* Explore grid — image-tile style, social-app explore page pattern */}
      <section className="mx-auto max-w-6xl px-5 pb-14">
        <Reveal>
          <div className="flex items-end justify-between">
            <h2 className="font-display text-2xl font-bold text-ink">Explore</h2>
            <Link to="/browse" className="text-sm font-medium text-clay hover:underline">
              See more →
            </Link>
          </div>
        </Reveal>
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
          {artisans.map((a, i) => (
            <Reveal key={a.id} delay={(i % 4) * 0.06}>
              <ExploreTile artisan={a} index={i} tall={i % 3 === 0} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Dark section: how verification works, card-style like the reference's service cards */}
      <section className="bg-ink">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <Reveal>
            <h2 className="font-display text-2xl font-bold text-paper">How verification works</h2>
          </Reveal>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <Reveal delay={0.05}>
              <DarkStep n="01" title="Identity checked" text="Every Umunyamwuga submits a National ID and confirms their trade before their profile goes live." />
            </Reveal>
            <Reveal delay={0.15}>
              <DarkStep n="02" title="First job monitored" text="An Umunyamwuga's first completed job is confirmed with the client before the Verified badge is granted." />
            </Reveal>
            <Reveal delay={0.25}>
              <DarkStep n="03" title="Reviews stay public" text="Every rating and comment from a real, completed job stays on the profile — good or bad." />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Feed */}
      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="flex items-end justify-between">
          <h2 className="font-display text-2xl font-bold text-ink">Recently active</h2>
          <Link to="/browse" className="text-sm font-medium text-clay hover:underline">
            View all →
          </Link>
        </div>
        <div className="mt-6 columns-1 gap-5 sm:columns-2 lg:columns-3">
          {artisans.map((a, i) => (
            <Reveal key={a.id} delay={(i % 3) * 0.08} className="mb-5 break-inside-avoid">
              <ArtisanCard artisan={a} index={i} />
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  )
}

function DarkStep({ n, title, text }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition-colors hover:border-amber/40">
      <span className="font-mono text-xs text-amber/70">{n}</span>
      <h3 className="mt-2 font-display text-lg font-semibold text-paper">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-paper/60">{text}</p>
    </div>
  )
}
