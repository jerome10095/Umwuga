export default function Login() {
  return (
    <div className="mx-auto max-w-sm px-5 py-24">
      <h1 className="font-display text-3xl font-bold text-ink">Log in</h1>
      <p className="mt-2 text-ink/60">Access your client or Umunyamwuga account.</p>

      <form className="mt-8 space-y-5">
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-ink">Phone number</span>
          <input
            type="tel"
            placeholder="07XX XXX XXX"
            className="w-full rounded-sm border border-ink/20 bg-white px-3 py-2.5 text-sm outline-none focus:border-clay"
          />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-ink">Password</span>
          <input
            type="password"
            className="w-full rounded-sm border border-ink/20 bg-white px-3 py-2.5 text-sm outline-none focus:border-clay"
          />
        </label>
        <button
          type="submit"
          className="w-full rounded-sm bg-clay py-3.5 font-semibold text-paper hover:bg-clay-dark"
        >
          Log in
        </button>
      </form>
    </div>
  )
}
