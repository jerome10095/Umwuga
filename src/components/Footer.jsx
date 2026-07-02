import { Link } from 'react-router-dom'
import ImigongoBand from './ImigongoBand'

export default function Footer() {
  return (
    <footer className="border-t border-ink/10 bg-ink text-paper/80">
      <ImigongoBand height={10} opacity={0.9} />
      <div className="mx-auto max-w-6xl px-5 py-12">
        <div className="grid gap-10 md:grid-cols-4">
          <div>
            <span className="font-display text-lg font-bold text-paper">Umwuga</span>
            <p className="mt-3 text-sm leading-relaxed text-paper/60">
              Verified Abanyamwuga (skilled tradespeople), one job at a time. Built in Rwanda
              for Rwandan households and businesses.
            </p>
          </div>
          <div>
            <h4 className="mb-3 font-mono text-xs uppercase tracking-widest text-amber">
              For clients
            </h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/browse" className="hover:text-paper">Find an Umunyamwuga</Link></li>
              <li><Link to="/post-job" className="hover:text-paper">Post a job</Link></li>
              <li><Link to="/how-it-works" className="hover:text-paper">How verification works</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="mb-3 font-mono text-xs uppercase tracking-widest text-amber">
              For Abanyamwuga
            </h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/join" className="hover:text-paper">Create a profile</Link></li>
              <li><Link to="/how-it-works" className="hover:text-paper">Get verified</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="mb-3 font-mono text-xs uppercase tracking-widest text-amber">
              Contact
            </h4>
            <ul className="space-y-2 text-sm text-paper/60">
              <li>Kigali, Rwanda</li>
              <li>hello@umwuga.rw</li>
            </ul>
          </div>
        </div>
        <div className="mt-10 border-t border-paper/10 pt-6 text-xs text-paper/40">
          © {new Date().getFullYear()} Umwuga. A SHINGIRO Project Competition 2026 entry.
        </div>
      </div>
    </footer>
  )
}
