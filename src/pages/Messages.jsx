import { Link } from 'react-router-dom'
import { ShieldCheck } from 'lucide-react'
import { conversations, artisans } from '../data/mockData'
import ImigongoBand from '../components/ImigongoBand'

function initials(name) {
  return name.split(' ').map((p) => p[0]).slice(0, 2).join('')
}

export default function Messages() {
  return (
    <div className="mx-auto max-w-2xl px-5 py-8">
      <ImigongoBand height={10} className="mb-6 rounded-full" />
      <h1 className="font-display text-2xl font-bold text-ink">Chats</h1>

      <div className="mt-5 divide-y divide-ink/10 overflow-hidden rounded-xl border border-ink/10 bg-white">
        {conversations.map((c) => {
          const artisan = artisans.find((a) => a.id === c.artisanId)
          if (!artisan) return null
          return (
            <Link
              key={c.id}
              to={`/messages/${c.id}`}
              className="flex items-center gap-3 px-4 py-3.5 transition-colors hover:bg-paper-dim/60"
            >
              <div className="relative shrink-0">
                <div className={artisan.verified ? 'verified-ring' : 'p-[2.5px]'}>
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-white bg-ink font-display text-sm font-semibold text-paper">
                    {initials(artisan.name)}
                  </div>
                </div>
                <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-white bg-sage" />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-1 truncate font-medium text-ink">
                    {artisan.name}
                    {artisan.verified && <ShieldCheck size={13} className="shrink-0 text-sage" />}
                  </span>
                  <span className="shrink-0 text-xs text-ink/40">{c.lastAt}</span>
                </div>
                <p className="mt-0.5 truncate text-sm text-ink/60">{c.lastMessage}</p>
              </div>

              {c.unread > 0 && (
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-clay text-[11px] font-semibold text-white">
                  {c.unread}
                </span>
              )}
            </Link>
          )
        })}
      </div>

      {conversations.length === 0 && (
        <p className="mt-10 text-center text-sm text-ink/50">
          No conversations yet. Message an Umunyamwuga from their profile to get started.
        </p>
      )}
    </div>
  )
}
