import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Quote, Star } from 'lucide-react'

const mapsUrl = 'https://maps.app.goo.gl/BoTEuozy3qtYYqKt5'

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

const marqueeReviews = [...reviews, ...reviews]
const averageRating = reviews.reduce((total, review) => total + review.rating, 0) / reviews.length

export default function Reviews() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="reviews" className="relative overflow-hidden py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center"
        >
          <span className="text-film-red text-sm font-semibold uppercase tracking-[0.3em]">Testimonials</span>
          <h2 className="font-heading text-4xl sm:text-6xl mt-3 mb-4 text-film">WHAT OUR CUSTOMERS SAY</h2>
          <div className="mx-auto mt-5 flex max-w-max flex-wrap items-center justify-center gap-3 rounded-xl border border-rs-gold/20 bg-rs-gold/10 px-5 py-3 text-sm font-bold text-rs-white">
            <span className="flex items-center gap-1 text-rs-gold">
              {Array.from({ length: 5 }).map((_, index) => (
                <Star key={index} className="fill-rs-gold text-rs-gold" size={16} />
              ))}
            </span>
            <span>{averageRating.toFixed(1)} average rating</span>
            <span className="text-film-silver">{reviews.length} featured reviews</span>
            <span className="text-film-silver">Based on Google customer feedback</span>
          </div>
          <a
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex text-sm font-black uppercase tracking-[0.16em] text-rs-gold transition-colors hover:text-rs-gold-light hover:underline"
          >
            Read more reviews on Google
          </a>
        </motion.div>
      </div>

      <div className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#050505] to-transparent sm:w-32" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#050505] to-transparent sm:w-32" />
        <div className="animate-marquee flex flex-nowrap">
          {marqueeReviews.map((review, index) => (
            <article
              key={`${review.name}-${index}`}
              className="liquid-glass relative mx-4 w-80 shrink-0 rounded-xl p-6"
            >
              <Quote
                className="absolute right-4 top-4 text-rs-red/20"
                size={32}
                aria-hidden="true"
              />
              <div className="mb-3 flex items-center gap-1">
                {Array.from({ length: review.rating }).map((_, starIndex) => (
                  <Star
                    key={starIndex}
                    className="fill-rs-gold text-rs-gold"
                    size={14}
                    aria-hidden="true"
                  />
                ))}
              </div>

              <p className="mb-5 min-h-[104px] text-sm leading-relaxed text-film-silver">{review.text}</p>

              <div className="flex items-center justify-between gap-4 border-t border-white/5 pt-4">
                <div>
                  <div className="font-heading text-sm text-film">{review.name}</div>
                  <div className="text-xs text-film-silver">{review.location}</div>
                </div>
                <span className="rounded bg-rs-red/10 px-2 py-1 text-xs font-bold text-rs-red">
                  {review.service}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
