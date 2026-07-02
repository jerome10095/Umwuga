import { Link, NavLink } from 'react-router-dom'
import { Hammer, Menu, X, Bell, MessageCircle } from 'lucide-react'
import { useState } from 'react'

export default function Header() {
  const [open, setOpen] = useState(false)

  const navLink = ({ isActive }) =>
    `rounded-full px-3.5 py-1.5 text-sm font-medium tracking-wide transition-all ${
      isActive ? 'bg-ink text-amber' : 'text-ink/70 hover:bg-ink/5 hover:text-ink'
    }`

  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-paper/95 backdrop-blur">
      <div className="flag-strip" />
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-sky via-clay to-sage text-white shadow-sm">
            <Hammer size={17} strokeWidth={2.5} />
          </div>
          <span className="font-display text-xl font-bold tracking-tight text-ink">
            Umwuga
          </span>
        </Link>

        <nav className="hidden items-center gap-1 rounded-full border border-ink/10 bg-white px-2 py-1.5 shadow-sm md:flex">
          <NavLink to="/browse" className={navLink}>Find an Umunyamwuga</NavLink>
          <NavLink to="/post-job" className={navLink}>Post a job</NavLink>
          <NavLink to="/how-it-works" className={navLink}>How it works</NavLink>
          <NavLink to="/join" className={navLink}>Join as Umunyamwuga</NavLink>
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <Link
            to="/messages"
            className="relative flex h-9 w-9 items-center justify-center rounded-full text-ink/60 hover:bg-ink/5 hover:text-ink"
            aria-label="Messages"
          >
            <MessageCircle size={19} />
            <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-clay" />
          </Link>
          <button
            className="relative flex h-9 w-9 items-center justify-center rounded-full text-ink/60 hover:bg-ink/5 hover:text-ink"
            aria-label="Notifications"
          >
            <Bell size={19} />
            <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-amber" />
          </button>
          <Link
            to="/login"
            className="ml-1 text-sm font-medium text-ink/70 hover:text-ink"
          >
            Log in
          </Link>
          <Link
            to="/join"
            className="rounded-full bg-clay px-4 py-2 text-sm font-semibold text-paper transition-colors hover:bg-clay-dark"
          >
            Get started
          </Link>
        </div>

        <div className="flex items-center gap-3 md:hidden">
          <Link to="/messages" className="relative text-ink/60" aria-label="Messages">
            <MessageCircle size={22} />
            <span className="absolute right-0 top-0 h-2 w-2 rounded-full bg-clay" />
          </Link>
          <button
            onClick={() => setOpen(!open)}
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-ink/10 px-5 py-4 md:hidden">
          <nav className="flex flex-col gap-4">
            <NavLink to="/browse" className={navLink} onClick={() => setOpen(false)}>Find an Umunyamwuga</NavLink>
            <NavLink to="/post-job" className={navLink} onClick={() => setOpen(false)}>Post a job</NavLink>
            <NavLink to="/how-it-works" className={navLink} onClick={() => setOpen(false)}>How it works</NavLink>
            <NavLink to="/join" className={navLink} onClick={() => setOpen(false)}>Join as Umunyamwuga</NavLink>
            <NavLink to="/login" className={navLink} onClick={() => setOpen(false)}>Log in</NavLink>
          </nav>
        </div>
      )}
    </header>
  )
}
