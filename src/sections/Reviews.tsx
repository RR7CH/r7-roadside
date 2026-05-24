import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Star, Quote } from 'lucide-react'

const reviews = [
  {
    name: 'SARAH T.',
    location: 'Katy, TX',
    rating: 5,
    text: 'My car broke down on I-10 at 2 AM. Called R7 and Marcus arrived in 18 minutes. Professional, fast, and fairly priced. Cannot recommend enough.',
    service: 'Emergency Towing',
  },
  {
    name: 'MICHAEL R.',
    location: 'Heights, TX',
    rating: 5,
    text: 'Locked my keys in the car during a rainstorm. David showed up in 15 minutes and had me back in my car in under 2 minutes. Lifesaver.',
    service: 'Lockout Service',
  },
  {
    name: 'JENNIFER L.',
    location: 'Sugar Land, TX',
    rating: 5,
    text: 'Our fleet of 6 work vans uses R7 for all roadside needs. They keep our business moving. The fleet portal makes tracking everything easy.',
    service: 'Fleet Service',
  },
  {
    name: 'CARLOS M.',
    location: 'Downtown Houston',
    rating: 5,
    text: 'Got a flat on 610 during rush hour. They navigated traffic and got to me faster than expected. Roberto handled my BMW with care.',
    service: 'Flat Tire Change',
  },
  {
    name: 'AMANDA K.',
    location: 'The Woodlands',
    rating: 5,
    text: 'Ran out of gas on the way to work. Fuel delivery was quick and the driver was super friendly. Price was exactly what they quoted.',
    service: 'Fuel Delivery',
  },
  {
    name: 'BRIAN S.',
    location: 'Pearland, TX',
    rating: 5,
    text: 'Stuck in mud after the storm. James winched my truck out like it was nothing. These guys know what they are doing. True pros.',
    service: 'Winching',
  },
]

export default function Reviews() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="reviews" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-rs-red text-sm font-semibold uppercase tracking-[0.3em]">Testimonials</span>
          <h2 className="font-heading text-4xl sm:text-6xl mt-3 mb-4">WHAT HOUSTON DRIVERS SAY</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((r, i) => (
            <motion.div
              key={r.name}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.08 }}
              className="bg-rs-dark border border-white/5 rounded-xl p-6 relative"
            >
              <Quote className="absolute top-4 right-4 text-rs-red/20" size={32} />
              
              <div className="flex items-center gap-1 mb-3">
                {Array.from({ length: r.rating }).map((_, j) => (
                  <Star key={j} className="text-rs-gold fill-rs-gold" size={14} />
                ))}
              </div>
              
              <p className="text-rs-gray text-sm leading-relaxed mb-4">{r.text}</p>
              
              <div className="flex items-center justify-between pt-4 border-t border-white/5">
                <div>
                  <div className="font-heading text-sm">{r.name}</div>
                  <div className="text-xs text-rs-gray">{r.location}</div>
                </div>
                <span className="text-xs text-rs-red bg-rs-red/10 px-2 py-1 rounded">{r.service}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
