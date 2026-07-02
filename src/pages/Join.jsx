import { useState } from 'react'
import { CheckCircle2, ShieldCheck } from 'lucide-react'
import { categories } from '../data/mockData'
import { supabase, isSupabaseConfigured } from '../lib/supabase'

export default function Join() {
  const [form, setForm] = useState({
    name: '',
    trade: '',
    location: '',
    phone: '',
    years: '',
    rate: '',
    bio: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  const update = (key) => (e) => setForm({ ...form, [key]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (!form.name || !form.trade || !form.location || !form.phone) {
      setError('Please fill in all required fields.')
      return
    }

    if (isSupabaseConfigured) {
      const { error: insertError } = await supabase.from('artisan_profiles').insert([
        {
          full_name: form.name,
          trade_category: form.trade,
          location: form.location,
          phone: form.phone,
          years_experience: form.years || null,
          hourly_rate: form.rate || null,
          bio: form.bio,
          verified: false,
        },
      ])
      if (insertError) {
        setError('Something went wrong creating your profile. Please try again.')
        return
      }
    }
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="mx-auto max-w-lg px-5 py-24 text-center">
        <CheckCircle2 size={40} className="mx-auto text-sage" />
        <h1 className="mt-4 font-display text-2xl font-bold text-ink">Profile created</h1>
        <p className="mt-2 text-ink/65">
          Next step: submit your National ID for verification so clients see the Verified
          badge on your profile. Our team will reach out on {form.phone}.
        </p>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-lg px-5 py-12">
      <h1 className="font-display text-3xl font-bold text-ink">Join as an Umunyamwuga</h1>
      <p className="mt-2 text-ink/60">
        Create your profile, get verified, and start receiving umwuga (job) requests from
        clients near you.
      </p>

      <div className="mt-6 flex items-start gap-3 rounded-sm border border-sage/30 bg-sage/5 p-4">
        <ShieldCheck size={20} className="mt-0.5 shrink-0 text-sage" />
        <p className="text-sm leading-relaxed text-ink/70">
          Verification is free. It takes an ID check plus one confirmed completed job — after
          that, your profile carries the Verified badge permanently.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="mt-8 space-y-5">
        <Field label="Full name *">
          <input
            type="text"
            value={form.name}
            onChange={update('name')}
            className="w-full rounded-sm border border-ink/20 bg-white px-3 py-2.5 text-sm outline-none focus:border-clay"
          />
        </Field>

        <Field label="Trade *">
          <select
            value={form.trade}
            onChange={update('trade')}
            className="w-full rounded-sm border border-ink/20 bg-white px-3 py-2.5 text-sm outline-none focus:border-clay"
          >
            <option value="">Select your trade</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
        </Field>

        <div className="grid grid-cols-2 gap-4">
          <Field label="Location *">
            <input
              type="text"
              value={form.location}
              onChange={update('location')}
              placeholder="e.g. Kicukiro"
              className="w-full rounded-sm border border-ink/20 bg-white px-3 py-2.5 text-sm outline-none focus:border-clay"
            />
          </Field>
          <Field label="Phone *">
            <input
              type="tel"
              value={form.phone}
              onChange={update('phone')}
              placeholder="07XX XXX XXX"
              className="w-full rounded-sm border border-ink/20 bg-white px-3 py-2.5 text-sm outline-none focus:border-clay"
            />
          </Field>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Field label="Years of experience">
            <input
              type="number"
              value={form.years}
              onChange={update('years')}
              className="w-full rounded-sm border border-ink/20 bg-white px-3 py-2.5 text-sm outline-none focus:border-clay"
            />
          </Field>
          <Field label="Day rate (RWF)">
            <input
              type="number"
              value={form.rate}
              onChange={update('rate')}
              className="w-full rounded-sm border border-ink/20 bg-white px-3 py-2.5 text-sm outline-none focus:border-clay"
            />
          </Field>
        </div>

        <Field label="Short bio">
          <textarea
            value={form.bio}
            onChange={update('bio')}
            rows={3}
            placeholder="What kind of work do you specialize in?"
            className="w-full rounded-sm border border-ink/20 bg-white px-3 py-2.5 text-sm outline-none focus:border-clay"
          />
        </Field>

        {error && <p className="text-sm text-clay">{error}</p>}

        <button
          type="submit"
          className="w-full rounded-sm bg-clay py-3.5 font-semibold text-paper hover:bg-clay-dark"
        >
          Create profile
        </button>
      </form>
    </div>
  )
}

function Field({ label, children }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-ink">{label}</span>
      {children}
    </label>
  )
}
