import { useParams, Link } from 'react-router-dom'
import { ShieldCheck, ArrowLeft } from 'lucide-react'
import { artisans } from '../data/mockData'
import LiveTrackingMap from '../components/LiveTrackingMap'

// Demo job: client near Remera, artisan starting from Kicukiro.
const DEMO_ORIGIN = [-1.9706, 30.1044]
const DEMO_DESTINATION = [-1.9558, 30.1215]

export default function TrackJob() {
  const { id } = useParams()
  const artisan = artisans.find((a) => a.id === id) || artisans[0]

  return (
    <div className="mx-auto max-w-3xl px-5 py-10">
      <Link to={`/artisan/${artisan.id}`} className="flex items-center gap-1.5 text-sm text-ink/60 hover:text-ink">
        <ArrowLeft size={15} /> Back to profile
      </Link>

      <div className="mt-4 flex items-center gap-3">
        <h1 className="font-display text-2xl font-bold text-ink">
          Tracking your job
        </h1>
        {artisan.verified && (
          <span className="flex items-center gap-1 rounded-full bg-sage/10 px-2.5 py-1 font-mono text-[11px] font-medium uppercase tracking-wide text-sage">
            <ShieldCheck size={13} />
            Verified
          </span>
        )}
      </div>
      <p className="mt-1 text-ink/60">
        {artisan.name} is on the way. This updates automatically — no need to refresh.
      </p>

      <div className="mt-6">
        <LiveTrackingMap
          origin={DEMO_ORIGIN}
          destination={DEMO_DESTINATION}
          artisanName={artisan.name}
          jobId={`demo-${artisan.id}`}
        />
      </div>

      <div className="mt-6 rounded-sm border border-amber/40 bg-amber/5 p-4 text-sm leading-relaxed text-ink/70">
        <strong className="text-ink">Demo mode:</strong> this simulates the Umunyamwuga's phone
        broadcasting GPS coordinates every few seconds. In production, the Umunyamwuga's app sends
        their live position over Supabase Realtime while a job is "in progress," and this map
        subscribes to that channel — see <code className="rounded bg-white px-1 py-0.5 font-mono text-xs">README.md</code> for
        the publish-side code.
      </div>
    </div>
  )
}
