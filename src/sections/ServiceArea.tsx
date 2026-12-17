import { dispatchNumber, dispatchTel } from '../data/brand'
import { useRef, useState, useEffect, useCallback } from 'react'
import { motion, useInView } from 'framer-motion'
import { MapPin, Navigation, Phone, Crosshair, Clock } from 'lucide-react'

declare global {
  interface Window {
    google?: any
  }
}

const HOUSTON_CENTER = { lat: 29.7604, lng: -95.3698 }
const SERVICE_RADIUS_MILES = 20

// @ts-ignore - Google Maps loaded via script tag
const gmaps = (): any => {
  const maps = (window as any).google?.maps
  return maps && typeof maps.Map === 'function' ? maps : null
}

function InteractiveMap() {
  const mapRef = useRef<HTMLDivElement>(null)
  const [map, setMap] = useState<any>(null)
  const [userMarker, setUserMarker] = useState<any>(null)
  const [eta, setEta] = useState<string | null>(null)
  const [scriptLoaded, setScriptLoaded] = useState(false)
  const [mapUnavailable, setMapUnavailable] = useState(false)

  useEffect(() => {
    if (gmaps()) {
      setScriptLoaded(true)
      return
    }
    const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY?.trim()
    if (!apiKey) {
      setMapUnavailable(true)
      return
    }
    const existing = document.querySelector('script[data-google-maps]')
    if (existing) {
      existing.addEventListener('load', () => {
        if (gmaps()) setScriptLoaded(true)
        else setMapUnavailable(true)
      })
      return
    }
    const script = document.createElement('script')
    script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&libraries=geometry&loading=async`
    script.async = true
    script.defer = true
    script.dataset.googleMaps = 'true'
    script.onerror = () => {
      setMapUnavailable(true)
    }
    document.head.appendChild(script)
    script.addEventListener('load', () => {
      if (gmaps()) setScriptLoaded(true)
      else setMapUnavailable(true)
    })
  }, [])

  useEffect(() => {
    if (!scriptLoaded || !mapRef.current || !gmaps()) return

    const gMap = new (gmaps()).Map(mapRef.current, {
      center: HOUSTON_CENTER,
      zoom: 10,
      styles: [
        { elementType: 'geometry', stylers: [{ color: '#0D0E10' }] },
        { elementType: 'labels.text.stroke', stylers: [{ color: '#0D0E10' }] },
        { elementType: 'labels.text.fill', stylers: [{ color: '#8E959E' }] },
        { featureType: 'administrative.locality', elementType: 'labels.text.fill', stylers: [{ color: '#8E959E' }] },
        { featureType: 'road', elementType: 'geometry', stylers: [{ color: '#1a1a1a' }] },
        { featureType: 'road', elementType: 'geometry.stroke', stylers: [{ color: '#0D0E10' }] },
        { featureType: 'road.highway', elementType: 'geometry', stylers: [{ color: '#2a2a2a' }] },
        { featureType: 'water', elementType: 'geometry', stylers: [{ color: '#0d1b2a' }] },
        { featureType: 'poi', elementType: 'geometry', stylers: [{ color: '#16181D' }] },
      ],
      disableDefaultUI: true,
      zoomControl: true,
    })

    new (gmaps()).Circle({
      strokeColor: '#D91B24',
      strokeOpacity: 0.6,
      strokeWeight: 2,
      fillColor: '#D91B24',
      fillOpacity: 0.08,
      map: gMap,
      center: HOUSTON_CENTER,
      radius: SERVICE_RADIUS_MILES * 1609.34,
    })

    new (gmaps()).Marker({
      position: HOUSTON_CENTER,
      map: gMap,
      icon: {
        path: gmaps().SymbolPath.CIRCLE,
        scale: 8,
        fillColor: '#D91B24',
        fillOpacity: 1,
        strokeColor: '#fff',
        strokeWeight: 2,
      },
      title: 'R7 Roadside Assistance',
    })

    setMap(gMap)
  }, [scriptLoaded])

  const dropPin = useCallback(() => {
    if (!map || !gmaps()) return
    const center = map.getCenter()
    if (!center) return

    if (userMarker) userMarker.setMap(null)

    const marker = new (gmaps()).Marker({
      position: center.toJSON(),
      map,
      draggable: true,
      animation: gmaps().Animation.DROP,
      icon: {
        path: gmaps().SymbolPath.BACKWARD_CLOSED_ARROW,
        scale: 6,
        fillColor: '#8E959E',
        fillOpacity: 1,
        strokeColor: '#fff',
        strokeWeight: 2,
      },
    })

    setUserMarker(marker)

    const distance = gmaps().geometry.spherical.computeDistanceBetween(
      new (gmaps()).LatLng(HOUSTON_CENTER),
      center
    ) / 1609.34

    const minutes = Math.max(10, Math.round(distance * 1.5))
    setEta(`~${minutes} min ETA`)

    marker.addListener('dragend', () => {
      const pos = marker.getPosition()
      if (!pos) return
      const d2 = gmaps().geometry.spherical.computeDistanceBetween(
        new (gmaps()).LatLng(HOUSTON_CENTER),
        pos
      ) / 1609.34
      const m2 = Math.max(10, Math.round(d2 * 1.5))
      setEta(`~${m2} min ETA`)
    })
  }, [map, userMarker])

  const locateMe = useCallback(() => {
    if (!navigator.geolocation || !map) return
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const userLoc = { lat: pos.coords.latitude, lng: pos.coords.longitude }
        map.setCenter(userLoc)
        map.setZoom(12)
        dropPin()
      },
      () => {}
    )
  }, [map, dropPin])

  return (
    <div className="relative w-full h-full min-h-[400px] rounded-2xl overflow-hidden border border-white/10 liquid-glass">
      <div ref={mapRef} className="absolute inset-0" />

      {mapUnavailable && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/60 p-6 text-center backdrop-blur-sm">
          <MapPin size={48} className="mb-4 text-rs-red" />
          <p className="font-heading text-xl text-rs-white">Greater Houston Coverage</p>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-rs-gray">
            R7 serves Houston and nearby communities. Call dispatch with your location for the fastest coverage and ETA confirmation.
          </p>
        </div>
      )}

      {!scriptLoaded && !mapUnavailable && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/60 backdrop-blur-sm">
          <MapPin size={48} className="text-rs-red mb-4 animate-bounce" />
          <p className="text-rs-white font-heading text-xl">Loading Houston Map...</p>
        </div>
      )}

      {!mapUnavailable && (
      <div className="absolute top-4 right-4 flex flex-col gap-2 z-10">
        <button
          onClick={locateMe}
          aria-label="Use my current location"
          className="w-10 h-10 rounded-lg bg-black/50 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white hover:bg-rs-red transition-colors"
          title="Locate me"
        >
          <Crosshair size={18} />
        </button>
        <button
          onClick={dropPin}
          aria-label="Drop a location pin"
          className="w-10 h-10 rounded-lg bg-black/50 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white hover:bg-rs-red transition-colors"
          title="Drop pin"
        >
          <MapPin size={18} />
        </button>
      </div>
      )}

      {eta && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-4 left-4 bg-black/60 backdrop-blur-sm border border-rs-red/30 rounded-lg px-4 py-3 z-10"
        >
          <div className="flex items-center gap-2">
            <Clock size={16} className="text-rs-white" />
            <span className="font-heading text-xl font-extrabold text-rs-white">{eta}</span>
          </div>
        </motion.div>
      )}

      <div className="absolute bottom-4 left-4 bg-black/60 backdrop-blur-sm border border-rs-red/30 rounded-lg px-4 py-3 z-10">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-rs-red rounded-full animate-pulse" />
          <span className="text-sm font-semibold">{SERVICE_RADIUS_MILES}-Mile Service Radius</span>
        </div>
        <p className="text-xs text-rs-gray mt-1">Call dispatch for current availability</p>
      </div>
    </div>
  )
}

const areas = [
  'Downtown Houston', 'Midtown', 'Heights', 'Montrose', 'Galleria',
  'Medical Center', 'River Oaks', 'Bellaire', 'West University',
  'Memorial', 'Energy Corridor', 'Katy', 'Cypress', 'Spring',
  'The Woodlands', 'Tomball', 'Humble', 'Kingwood', 'Pasadena',
  'Pearland', 'Sugar Land', 'Missouri City', 'Stafford', 'Richmond',
  'Rosenberg', 'Alvin', 'League City', 'Baytown', 'Channelview',
  'Deer Park', 'Friendswood', 'Clear Lake', 'Webster', 'La Porte',
]

export default function ServiceArea() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="coverage" className="relative bg-gradient-to-b from-rs-black via-[#1f2a33] to-rs-black py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-film-red text-sm font-semibold uppercase tracking-[0.3em]">Coverage</span>
          <h2 className="font-heading text-4xl sm:text-6xl mt-3 mb-4 text-film">GREATER HOUSTON AREA</h2>
          <p className="text-film-silver max-w-2xl mx-auto">
            We cover Houston, Humble, and neighboring communities. Drop a pin for a map estimate, or call dispatch for a current ETA.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.2 }}
            className="lg:col-span-3 min-h-[400px]"
          >
            <InteractiveMap />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3 }}
            className="lg:col-span-2"
          >
              <div className="flex items-center gap-2 mb-6">
              <Navigation className="text-rs-red" size={20} />
              <span className="font-heading text-xl text-film">Areas We Serve</span>
            </div>
            <div className="grid grid-cols-2 gap-2 max-h-[360px] overflow-y-auto pr-2 custom-scrollbar">
              {areas.map((area, i) => (
                <motion.div
                  key={area}
                  initial={{ opacity: 0, x: 10 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.4 + i * 0.02 }}
                  className="flex items-center gap-2 text-sm text-film-silver hover:text-film transition-colors py-1"
                >
                  <MapPin size={12} className="text-rs-red/60 flex-shrink-0" />
                  {area}
                </motion.div>
              ))}
            </div>
            <div className="mt-6 p-4 bg-rs-red/10 border border-rs-red/20 rounded-lg backdrop-blur-sm">
              <p className="text-sm text-film-silver mb-3">
                Not sure if we cover your location? Call us — we likely do.
              </p>
              <a
                href={dispatchTel}
                className="call-cta gap-2 px-5 text-xl"
              >
                <Phone size={14} />
                {dispatchNumber}
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
