import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import { useNavigate } from 'react-router-dom'
import L from 'leaflet'
import { Star, ShieldCheck } from 'lucide-react'
import 'leaflet/dist/leaflet.css'

// Custom pin: a small ticket-colored marker instead of Leaflet's default blue pin,
// so the map matches the rest of the site's visual language.
function pinIcon(verified) {
  const color = verified ? '#5b6e5b' : '#c1652f'
  return L.divIcon({
    className: '',
    html: `
      <div style="
        width: 28px; height: 28px;
        background: ${color};
        border: 2px solid #f4efe6;
        border-radius: 50% 50% 50% 0;
        transform: rotate(-45deg);
        box-shadow: 0 2px 5px rgba(0,0,0,0.35);
      "></div>
    `,
    iconSize: [28, 28],
    iconAnchor: [14, 28],
    popupAnchor: [0, -30],
  })
}

export default function ArtisanMap({ artisans, height = '420px', center, zoom = 12 }) {
  const navigate = useNavigate()
  const mapCenter = center || [-1.9536, 30.0605] // Kigali default

  return (
    <div
      className="overflow-hidden rounded-sm border border-ink/15"
      style={{ height }}
    >
      <MapContainer
        center={mapCenter}
        zoom={zoom}
        scrollWheelZoom={false}
        style={{ height: '100%', width: '100%' }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {artisans.map((a) => (
          <Marker
            key={a.id}
            position={[a.lat, a.lng]}
            icon={pinIcon(a.verified)}
            eventHandlers={{
              click: () => {},
            }}
          >
            <Popup>
              <div className="min-w-[180px] font-body">
                <div className="flex items-center gap-1.5">
                  <p className="font-display text-sm font-semibold text-ink">{a.name}</p>
                  {a.verified && <ShieldCheck size={13} className="text-sage" />}
                </div>
                <p className="font-mono text-xs uppercase tracking-wide text-clay">{a.trade}</p>
                <div className="mt-1 flex items-center gap-1 text-xs text-ink/60">
                  <Star size={11} className="fill-amber text-amber" />
                  {a.rating} · {a.location}
                </div>
                <button
                  onClick={() => navigate(`/artisan/${a.id}`)}
                  className="mt-2 w-full rounded-sm bg-clay py-1.5 text-xs font-semibold text-white hover:bg-clay-dark"
                >
                  View profile
                </button>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  )
}
