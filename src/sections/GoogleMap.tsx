import { useRef, useState, useCallback } from 'react'
import { motion, useInView } from 'framer-motion'
import { MapPin, Navigation, Crosshair, Phone, Clock } from 'lucide-react'

// Houston area coordinates
const HOUSTON_CENTER = { lat: 29.7604, lng: -95.3698 }

export default function GoogleMap() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })
  const mapRef = useRef<HTMLDivElement>(null)
  const [userLocation, setUserLocation] = useState<{lat: number; lng: number} | null>(null)
  const [locationName, setLocationName] = useState('')
  const [mapLoaded, setMapLoaded] = useState(false)
  const [eta, setEta] = useState('')

  // Load Google Maps script dynamically
  const loadMap = useCallback(() => {
    if (mapLoaded || !mapRef.current) return
    
    const existing = document.getElementById('google-maps-script')
    if (existing) {
      initMap()
      return
    }

    const script = document.createElement('script')
    script.id = 'google-maps-script'
    const apiKey = (import.meta as any).env?.VITE_GOOGLE_MAPS_API_KEY?.trim() || ''
    if (!apiKey) {
      setMapLoaded(true)
      return
    }
    script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&libraries=places&loading=async`
    script.async = true
    script.defer = true
    script.onload = initMap
    script.onerror = () => console.error('Google Maps failed to load')
    document.head.appendChild(script)
    setMapLoaded(true)
  }, [mapLoaded])

  const initMap = () => {
    if (!mapRef.current || !(window as any).google) return
    
    const map = new (window as any).google.maps.Map(mapRef.current, {
      center: HOUSTON_CENTER,
      zoom: 11,
      styles: [
        { elementType: 'geometry', stylers: [{ color: '#0a0a0a' }] },
        { elementType: 'labels.text.stroke', stylers: [{ color: '#0a0a0a' }] },
        { elementType: 'labels.text.fill', stylers: [{ color: '#888888' }] },
        { featureType: 'administrative.locality', elementType: 'labels.text.fill', stylers: [{ color: '#c9a84c' }] },
        { featureType: 'road', elementType: 'geometry', stylers: [{ color: '#1a1a1a' }] },
        { featureType: 'road', elementType: 'geometry.stroke', stylers: [{ color: '#0a0a0a' }] },
        { featureType: 'road.highway', elementType: 'geometry', stylers: [{ color: '#c41e1e' }] },
        { featureType: 'water', elementType: 'geometry', stylers: [{ color: '#111111' }] },
      ],
      disableDefaultUI: true,
      zoomControl: true,
    })

    // R7 HQ marker
    new (window as any).google.maps.Marker({
      position: HOUSTON_CENTER,
      map,
      icon: {
        path: (window as any).google.maps.SymbolPath.CIRCLE,
        scale: 12,
        fillColor: '#c41e1e',
        fillOpacity: 1,
        strokeColor: '#c9a84c',
        strokeWeight: 2,
      },
      title: 'R7 Roadside HQ',
    })

    // Service radius circle
    new (window as any).google.maps.Circle({
      map,
      center: HOUSTON_CENTER,
      radius: 32186, // 20 miles in meters
      fillColor: '#c41e1e',
      fillOpacity: 0.05,
      strokeColor: '#c41e1e',
      strokeOpacity: 0.3,
      strokeWeight: 1,
    })

    // Click to pin
    map.addListener('click', (e: any) => {
      const lat = e.latLng.lat()
      const lng = e.latLng.lng()
      setUserLocation({ lat, lng })
      
      // Calculate rough ETA based on distance
      const dist = calculateDistance(HOUSTON_CENTER.lat, HOUSTON_CENTER.lng, lat, lng)
      const mins = Math.max(15, Math.round(dist * 2.5))
      setEta(`${mins}-${mins + 10} min`)
      
      // Reverse geocode
      const geocoder = new (window as any).google.maps.Geocoder()
      geocoder.geocode({ location: { lat, lng } }, (results: any, status: any) => {
        if (status === 'OK' && results[0]) {
          setLocationName(results[0].formatted_address)
        }
      })

      // Add/update user marker
      new (window as any).google.maps.Marker({
        position: { lat, lng },
        map,
        animation: (window as any).google.maps.Animation.DROP,
        icon: {
          path: (window as any).google.maps.SymbolPath.CIRCLE,
          scale: 10,
          fillColor: '#c9a84c',
          fillOpacity: 1,
          strokeColor: '#fff',
          strokeWeight: 2,
        },
      })
    })
  }

  const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number) => {
    const R = 3959 // miles
    const dLat = (lat2 - lat1) * Math.PI / 180
    const dLon = (lon2 - lon1) * Math.PI / 180
    const a = Math.sin(dLat/2) * Math.sin(dLat/2) + Math.cos(lat1 * Math.PI/180) * Math.cos(lat2 * Math.PI/180) * Math.sin(dLon/2) * Math.sin(dLon/2)
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a))
  }

  const getCurrentLocation = () => {
    if (!navigator.geolocation) return
    navigator.geolocation.getCurrentPosition((pos) => {
      const lat = pos.coords.latitude
      const lng = pos.coords.longitude
      setUserLocation({ lat, lng })
      
      const dist = calculateDistance(HOUSTON_CENTER.lat, HOUSTON_CENTER.lng, lat, lng)
      const mins = Math.max(15, Math.round(dist * 2.5))
      setEta(`${mins}-${mins + 10} min`)
      
      // Pan map if loaded
      if ((window as any).google && mapRef.current) {
        const map = new (window as any).google.maps.Map(mapRef.current)
        map.panTo({ lat, lng })
        map.setZoom(13)
        new (window as any).google.maps.Marker({
          position: { lat, lng },
          map,
          animation: (window as any).google.maps.Animation.DROP,
          icon: {
            path: (window as any).google.maps.SymbolPath.CIRCLE,
            scale: 10,
            fillColor: '#c9a84c',
            fillOpacity: 1,
            strokeColor: '#fff',
            strokeWeight: 2,
          },
        })
      }
    })
  }

  return (
    <section id="map" className="py-24 relative bg-rs-dark/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-rs-red text-sm font-semibold uppercase tracking-[0.3em]">Find Us</span>
          <h2 className="font-heading text-4xl sm:text-6xl mt-3 mb-4">DROP YOUR PIN. WE'LL FIND YOU.</h2>
          <p className="text-rs-gray max-w-2xl mx-auto">
            Click anywhere on the map to see your estimated response time, or use your current location.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 0.2 }}
          className="relative"
        >
          {/* Map container */}
          <div 
            ref={mapRef}
            onClick={loadMap}
            className="w-full h-[500px] rounded-xl border border-white/10 bg-rs-black relative overflow-hidden cursor-pointer"
          >
            {!mapLoaded && (
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <MapPin className="text-rs-red mb-4" size={48} />
                <p className="text-rs-gray mb-2">Interactive Map</p>
                <button 
                  onClick={loadMap}
                  className="flex items-center gap-2 bg-rs-red hover:bg-rs-red-light text-white px-6 py-3 rounded-lg font-semibold transition-colors"
                >
                  <Crosshair size={18} />
                  Load Map
                </button>
              </div>
            )}
          </div>

          {/* Location info overlay */}
          {userLocation && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="absolute bottom-4 left-4 right-4 sm:left-auto sm:right-4 sm:w-80 bg-rs-black/95 backdrop-blur-md border border-rs-red/30 rounded-xl p-5"
            >
              <div className="flex items-center gap-2 mb-3">
                <MapPin className="text-rs-gold" size={18} />
                <span className="font-heading text-lg">Your Location</span>
              </div>
              
              <p className="text-xs text-rs-gray mb-3 line-clamp-2">{locationName || `${userLocation.lat.toFixed(4)}, ${userLocation.lng.toFixed(4)}`}</p>
              
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Clock className="text-rs-red" size={16} />
                  <span className="text-sm">Est. Response:</span>
                </div>
                <span className="font-heading text-xl text-rs-gold">{eta}</span>
              </div>

              <a 
                href="tel:+13464467304"
                className="flex items-center justify-center gap-2 bg-rs-red hover:bg-rs-red-light text-white py-3 rounded-lg font-bold transition-colors w-full"
              >
                <Phone size={16} />
                CALL NOW
              </a>
            </motion.div>
          )}

          {/* Quick locate button */}
          <button
            onClick={getCurrentLocation}
            className="absolute top-4 right-4 w-12 h-12 bg-rs-black/90 border border-white/20 rounded-lg flex items-center justify-center hover:border-rs-red transition-colors"
            title="Use my location"
          >
            <Navigation className="text-rs-white" size={20} />
          </button>
        </motion.div>

        {/* Service radius legend */}
        <div className="flex items-center justify-center gap-6 mt-6 text-xs text-rs-gray">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-rs-red" />
            <span>R7 HQ</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-rs-gold" />
            <span>Your Pin</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full border border-rs-red/50" />
            <span>20-Mile Service Radius</span>
          </div>
        </div>
      </div>
    </section>
  )
}
