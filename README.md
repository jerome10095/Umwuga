# Umwuga — Verified Umunyamwuga (Tradesperson) Marketplace

A marketplace connecting Rwandan clients with verified skilled tradespeople
(electricians, plumbers, carpenters, welders, tailors, etc.), built for the
SHINGIRO Project Competition 2026.

## Stack
React + Vite, Tailwind CSS v4, react-router, Supabase (Postgres + Auth +
Realtime), Leaflet + OpenStreetMap.

## Features
- Browse artisans by trade, location, verified status — list or map view
- Artisan profile with portfolio, reviews, and service-area map
- Post a job / create an artisan profile (writes to Supabase when configured)
- Live job tracking demo (`/track/:artisanId`) — simulated in demo mode,
  wired for real GPS via Supabase Realtime once artisans use it on real phones

## Local development
```bash
npm install
npm run dev
```

The app runs with mock data out of the box (see `src/data/mockData.js`), so
you can demo it — including live tracking — without Supabase configured. To
connect the real backend:

1. Create a Supabase project.
2. Run `supabase_schema.sql` in the Supabase SQL editor.
3. Copy `.env.example` to `.env` and fill in your project URL and anon key.
4. Redeploy — job posting and artisan sign-up forms will start writing to
   your database instead of just showing a success screen locally.

## Wiring up real live tracking
`LiveTrackingMap` already subscribes to a Supabase Realtime channel once
`.env` is configured. The missing piece is the **publish side** — code that
runs on the artisan's phone while a job is "in progress," sending their GPS
position every few seconds:

```js
import { supabase } from './lib/supabase'

const channel = supabase.channel(`job-tracking-${jobId}`)
channel.subscribe((status) => {
  if (status !== 'SUBSCRIBED') return

  navigator.geolocation.watchPosition((pos) => {
    channel.send({
      type: 'broadcast',
      event: 'location',
      payload: { lat: pos.coords.latitude, lng: pos.coords.longitude },
    })
  }, console.error, { enableHighAccuracy: true, maximumAge: 5000 })
})
```

This would live in an artisan-facing "job in progress" screen (not yet
built) — a reasonable next feature after the July 11 submission.

## Deploy
Same flow as Biravan Shop: push to GitHub, import into Vercel, add the two
env vars above in the Vercel project settings, deploy.

## Tightening security before launch
The schema ships with open `using (true)` RLS policies so the app works
end-to-end immediately. Before a real launch, restrict:
- `artisan_profiles` inserts to authenticated users only
- `job_requests` reads to the posting client + assigned artisan
- Add an `auth.uid()` check once Supabase Auth is wired into sign-up/login
- Live tracking channels should be scoped so only the assigned client and
  artisan can join a given `job-tracking-{jobId}` channel
