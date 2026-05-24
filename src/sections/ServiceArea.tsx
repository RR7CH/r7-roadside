import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { MapPin, Navigation } from 'lucide-react'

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
    <section id="coverage" className="py-24 relative bg-rs-dark/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-rs-red text-sm font-semibold uppercase tracking-[0.3em]">Coverage</span>
          <h2 className="font-heading text-4xl sm:text-6xl mt-3 mb-4">GREATER HOUSTON AREA</h2>
          <p className="text-rs-gray max-w-2xl mx-auto">
            From downtown to the suburbs, we cover all of Harris County and surrounding areas.
            If you are in Houston, we will get to you.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Visual map representation */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.2 }}
            className="relative aspect-square max-w-lg mx-auto lg:mx-0"
          >
            <div className="absolute inset-0 rounded-full border border-rs-red/20" />
            <div className="absolute inset-8 rounded-full border border-rs-gold/10" />
            <div className="absolute inset-16 rounded-full border border-white/5" />
            
            {/* Center dot */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
              <div className="w-4 h-4 bg-rs-red rounded-full animate-pulse" />
              <div className="absolute inset-0 w-4 h-4 bg-rs-red rounded-full animate-ping opacity-30" />
            </div>

            {/* Orbiting dots */}
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg, i) => (
              <motion.div
                key={deg}
                className="absolute w-2 h-2 bg-rs-gold rounded-full"
                style={{
                  top: `${50 + 35 * Math.sin((deg * Math.PI) / 180)}%`,
                  left: `${50 + 35 * Math.cos((deg * Math.PI) / 180)}%`,
                }}
                animate={{ scale: [1, 1.5, 1] }}
                transition={{ duration: 2, delay: i * 0.25, repeat: Infinity }}
              />
            ))}

            {/* Labels */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center mt-12">
              <span className="font-heading text-3xl text-rs-white">HOUSTON</span>
              <p className="text-rs-gold text-sm mt-1">25 min avg response</p>
            </div>
          </motion.div>

          {/* Area list */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3 }}
          >
            <div className="flex items-center gap-2 mb-6">
              <Navigation className="text-rs-red" size={20} />
              <span className="font-heading text-xl">Service Areas</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {areas.map((area, i) => (
                <motion.div
                  key={area}
                  initial={{ opacity: 0, x: 10 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.4 + i * 0.02 }}
                  className="flex items-center gap-2 text-sm text-rs-gray hover:text-rs-white transition-colors"
                >
                  <MapPin size={12} className="text-rs-red/60" />
                  {area}
                </motion.div>
              ))}
            </div>
            <p className="text-xs text-rs-gray mt-4">
              Not sure if we cover your location? Call us — we likely do.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
