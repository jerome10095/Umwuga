import { useEffect, useRef, useState } from 'react'
import { MapContainer, TileLayer, Marker, Popup, Polyline } from 'react-leaflet'
import L from 'leaflet'
import { Navigation } from 'lucide-react'
import 'leaflet/dist/leaflet.css'
import { supabase, isSupabaseConfigured } from '../lib/supabase'

const artisanIcon = L.divIcon({
  className: '',
  html: `
    <div style="
      width: 34px; height: 34px;
      background: #c1652f;
      border: 3px solid #f4efe6;
      border-radius: 50%;
      box-shadow: 0 2px 8px rgba(0,0,0,0.4);
      display: flex; align-items: center; justify-content: center;
    "></div>
  `,
  iconSize: [34, 34],
  iconAnchor: [17, 17],
})

const destinationIcon = L.divIcon({
  className: '',
  html: `
    <div style="
      width: 26px; height: 26px;
      background: #5b6e5b;
      border: 2px solid #f4efe6;
      border-radius: 50% 50% 50% 0;
      transform: rotate(-45deg);
      box-shadow: 0 2px 5px rgba(0,0,0,0.35);
    "></div>
  `,
  iconSize: [26, 26],
  iconAnchor: [13, 26],
})

/**
 * Interpolates a straight-line path between origin and destination.
 * In production this would come from a real routing service (e.g. OSRM),
 * but for a live-position demo, a straight line communicates the concept
 * without needing a routing API key.
 */
function interpolate(origin, destination, t) {
  return [
    origin[0] + (destination[0] - origin[0]) * t,
    origin[1] + (destination[1] - origin[1]) * t,
  ]
}

export default function LiveTrackingMap({ origin, destination, artisanName, jobId = 'demo' }) {
  const [position, setPosition] = useState(origin)
  const [progress, setProgress] = useState(0)
  const [connected, setConnected] = useState(false)
  const intervalRef = useRef(null)

  useEffect(() => {
    if (isSupabaseConfigured) {
      // Real deployment: subscribe to a Supabase Realtime channel that the
      // artisan's phone publishes GPS coordinates to every few seconds.
      // See supabase_schema.sql + README for the publish-side snippet.
      const channel = supabase
        .channel(`job-tracking-${jobId}`)
        .on('broadcast', { event: 'location' }, ({ payload }) => {
          setPosition([payload.lat, payload.lng])
          setConnected(true)
        })
        .subscribe()

      return () => supabase.removeChannel(channel)
    }

    // Demo mode: simulate the artisan moving toward the destination so the
    // feature is fully demoable during a pitch without real GPS hardware.
    setConnected(true)
    intervalRef.current = setInterval(() => {
      setProgress((p) => {
        const next = Math.min(p + 0.02, 1)
        setPosition(interpolate(origin, destination, next))
        return next
      })
    }, 250)

    return () => clearInterval(intervalRef.current)
  }, [jobId, origin, destination])

  const eta = Math.max(1, Math.round((1 - progress) * 12))

  return (
    <div>
      <div className="mb-3 flex items-center justify-between rounded-sm border border-ink/15 bg-white px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className={`h-2 w-2 rounded-full ${connected ? 'bg-sage' : 'bg-ink/30'}`} />
          <span className="text-sm text-ink/70">
            {connected ? `Tracking ${artisanName}` : 'Connecting...'}
          </span>
        </div>
        <span className="flex items-center gap-1.5 font-mono text-sm font-semibold text-ink">
          <Navigation size={14} className="text-clay" />
          {progress >= 1 ? 'Arrived' : `~${eta} min away`}
        </span>
      </div>

      <div className="overflow-hidden rounded-sm border border-ink/15" style={{ height: '380px' }}>
        <MapContainer center={origin} zoom={13} scrollWheelZoom={false} style={{ height: '100%', width: '100%' }}>
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <Polyline positions={[origin, destination]} pathOptions={{ color: '#c1652f', dashArray: '6 8', weight: 2 }} />
          <Marker position={destination} icon={destinationIcon}>
            <Popup>Job location</Popup>
          </Marker>
          <Marker position={position} icon={artisanIcon}>
            <Popup>{artisanName}</Popup>
          </Marker>
        </MapContainer>
      </div>
    </div>
  )
}
