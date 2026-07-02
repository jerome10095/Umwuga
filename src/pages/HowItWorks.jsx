import { ShieldCheck, FileCheck, Star, Users } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function HowItWorks() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-14">
      <h1 className="font-display text-3xl font-bold text-ink">How Umwuga works</h1>
      <p className="mt-3 text-ink/65">
        The problem we're solving isn't a lack of skilled tradespeople in Rwanda — it's that
        clients have no way to check who they're letting into their home or business before
        the job starts. Here's how we close that gap.
      </p>

      <div className="mt-10 space-y-8">
        <Block
          icon={FileCheck}
          title="1. Identity verification"
          text="Every Umunyamwuga submits a National ID or Passport when creating a profile. This is checked before a profile becomes publicly searchable."
        />
        <Block
          icon={Users}
          title="2. First job confirmation"
          text="An Umunyamwuga's very first completed job is confirmed directly with the client — did the work happen, was it satisfactory. This is what earns the Verified badge, not the ID check alone."
        />
        <Block
          icon={Star}
          title="3. Public review history"
          text="Every rating and comment from a completed job stays visible on the Umunyamwuga's profile permanently. Clients see the real track record, not a curated one."
        />
        <Block
          icon={ShieldCheck}
          title="4. Ongoing accountability"
          text="Abanyamwuga who receive a pattern of serious complaints are flagged for review and can lose their Verified status. Trust has to be maintained, not just earned once."
        />
      </div>

      <div className="mt-12 rounded-sm border border-ink/15 bg-white p-6 text-center">
        <p className="text-ink/70">Ready to get started?</p>
        <div className="mt-4 flex flex-col justify-center gap-3 sm:flex-row">
          <Link to="/browse" className="rounded-sm bg-clay px-5 py-2.5 text-sm font-semibold text-paper hover:bg-clay-dark">
            Find an Umunyamwuga
          </Link>
          <Link to="/join" className="rounded-sm border border-ink/20 px-5 py-2.5 text-sm font-semibold text-ink hover:border-ink">
            Join as an Umunyamwuga
          </Link>
        </div>
      </div>
    </div>
  )
}

function Block({ icon: Icon, title, text }) {
  return (
    <div className="flex gap-4">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ink text-amber">
        <Icon size={18} />
      </div>
      <div>
        <h3 className="font-display text-lg font-semibold text-ink">{title}</h3>
        <p className="mt-1.5 text-sm leading-relaxed text-ink/65">{text}</p>
      </div>
    </div>
  )
}
