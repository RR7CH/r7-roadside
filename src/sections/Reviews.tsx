import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Star, Quote } from 'lucide-react'

const reviews = [
  {
    name: 'SARAH T.',
    location: 'Katy, TX',
    rating: 5,
    text: 'My car broke down on I-10 at 2 AM. Called R7 and they arrived in 18 minutes. Professional, fast, and fairly priced. Cannot recommend enough.',
    service: 'Emergency Service',
  },
  {
    name: 'MICHAEL R.',
    location: 'Houston, TX',
    rating: 5,
    text: 'Locked my keys in the car during a rainstorm. They showed up in 15 minutes and had me back in my car in under 2 minutes. Lifesaver.',
    service: 'Car Unlocking',
  },
  {
    name: 'JENNIFER L.',
    location: 'Spring, TX',
    rating: 5,
    text: 'Best roadside assistance in Houston. Fast response, great prices, and the technician was super friendly. Will definitely call again if needed.',
    service: 'Tire Change',
  },
  {
    name: 'CARLOS M.',
    location: 'Baytown, TX',
    rating: 5,
    text: 'Got a flat on 610 during rush hour. They navigated traffic and got to me faster than expected. Handled my vehicle with care.',
    service: 'Tire Change',
  },
  {
    name: 'AMANDA K.',
    location: 'Humble, TX',
    rating: 5,
    text: 'Ran out of gas on the way to work. Fuel delivery was quick and the driver was super friendly. Price was exactly what they quoted.',
    service: 'Fuel Delivery',
  },
  {
    name: 'BRIAN S.',
    location: 'Porter, TX',
    rating: 5,
    text: 'Had a dead battery at work. They came and replaced it right in the parking lot. Under an hour and I was back on the road. True pros.',
    service: 'Battery Replacement',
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
          <span className="text-film-red text-sm font-semibold uppercase tracking-[0.3em]">Testimonials</span>
          <h2 className="font-heading text-4xl sm:text-6xl mt-3 mb-4 text-film">WHAT OUR CUSTOMERS SAY</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((r, i) => (
            <motion.div
              key={r.name}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.08 }}
              className="liquid-glass rounded-xl p-6 relative group liquid-glass-hover"
            >
              <Quote className="absolute top-4 right-4 text-rs-red/20 group-hover:text-rs-red/30 transition-colors" size={32} />

              <div className="flex items-center gap-1 mb-3">
                {Array.from({ length: r.rating }).map((_, j) => (
                  <Star key={j} className="text-rs-gold fill-rs-gold" size={14} />
                ))}
              </div>

              <p className="text-film-silver text-sm leading-relaxed mb-4">{r.text}</p>

              <div className="flex items-center justify-between pt-4 border-t border-white/5">
                <div>
                  <div className="font-heading text-sm text-film">{r.name}</div>
                  <div className="text-xs text-film-silver">{r.location}</div>
                </div>
                <span className="text-xs text-film-red bg-rs-red/10 px-2 py-1 rounded backdrop-blur-sm">{r.service}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
