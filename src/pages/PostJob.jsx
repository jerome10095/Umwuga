import { useState } from 'react'
import { CheckCircle2 } from 'lucide-react'
import { categories } from '../data/mockData'
import { supabase, isSupabaseConfigured } from '../lib/supabase'

export default function PostJob() {
  const [form, setForm] = useState({
    category: '',
    description: '',
    location: '',
    budget: '',
    phone: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  const update = (key) => (e) => setForm({ ...form, [key]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (!form.category || !form.description || !form.location || !form.phone) {
      setError('Please fill in all required fields.')
      return
    }

    if (isSupabaseConfigured) {
      const { error: insertError } = await supabase.from('job_requests').insert([
        {
          category: form.category,
          description: form.description,
          location: form.location,
          budget: form.budget || null,
          contact_phone: form.phone,
          status: 'open',
        },
      ])
      if (insertError) {
        setError('Something went wrong submitting your request. Please try again.')
        return
      }
    }
    // Falls back to a local-only success state when Supabase isn't configured yet,
    // so the flow is fully demoable before the backend is wired up.
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="mx-auto max-w-lg px-5 py-24 text-center">
        <CheckCircle2 size={40} className="mx-auto text-sage" />
        <h1 className="mt-4 font-display text-2xl font-bold text-ink">Job posted</h1>
        <p className="mt-2 text-ink/65">
          Verified Abanyamwuga in {form.location} will be able to see your request and reach out
          directly.
        </p>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-lg px-5 py-12">
      <h1 className="font-display text-3xl font-bold text-ink">Post a job</h1>
      <p className="mt-2 text-ink/60">
        Describe the umwuga (job) you need done. Verified Abanyamwuga nearby will be notified.
      </p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-5">
        <Field label="Trade needed *">
          <select
            value={form.category}
            onChange={update('category')}
            className="w-full rounded-sm border border-ink/20 bg-white px-3 py-2.5 text-sm outline-none focus:border-clay"
          >
            <option value="">Select a trade</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
        </Field>

        <Field label="Describe the job *">
          <textarea
            value={form.description}
            onChange={update('description')}
            rows={4}
            placeholder="e.g. Kitchen tap is leaking and needs replacing"
            className="w-full rounded-sm border border-ink/20 bg-white px-3 py-2.5 text-sm outline-none focus:border-clay"
          />
        </Field>

        <Field label="Location *">
          <input
            type="text"
            value={form.location}
            onChange={update('location')}
            placeholder="e.g. Kimironko, Gasabo"
            className="w-full rounded-sm border border-ink/20 bg-white px-3 py-2.5 text-sm outline-none focus:border-clay"
          />
        </Field>

        <Field label="Budget (RWF, optional)">
          <input
            type="number"
            value={form.budget}
            onChange={update('budget')}
            placeholder="e.g. 15000"
            className="w-full rounded-sm border border-ink/20 bg-white px-3 py-2.5 text-sm outline-none focus:border-clay"
          />
        </Field>

        <Field label="Your phone number *">
          <input
            type="tel"
            value={form.phone}
            onChange={update('phone')}
            placeholder="07XX XXX XXX"
            className="w-full rounded-sm border border-ink/20 bg-white px-3 py-2.5 text-sm outline-none focus:border-clay"
          />
        </Field>

        {error && <p className="text-sm text-clay">{error}</p>}

        <button
          type="submit"
          className="w-full rounded-sm bg-clay py-3.5 font-semibold text-paper hover:bg-clay-dark"
        >
          Post job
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
