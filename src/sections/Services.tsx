import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Battery, CircleDot, Fuel, Gauge, KeyRound, Truck, Wrench } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { servicePages, servicePath, type ServiceIcon } from '../data/services'

const iconMap: Record<ServiceIcon, LucideIcon> = {
  air: Gauge,
  battery: Battery,
  fuel: Fuel,
  key: KeyRound,
  tire: CircleDot,
  truck: Truck,
  wrench: Wrench,
}

const featuredSlugs = new Set(['mobile-tire-replacement', 'mobile-battery'])

export default function Services() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="services" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-film-red text-sm font-semibold uppercase tracking-[0.3em]">What We Do</span>
          <h2 className="font-heading text-4xl sm:text-6xl mt-3 mb-4 text-film">ROADSIDE ASSISTANCE SERVICES</h2>
          <p className="text-film-silver max-w-2xl mx-auto">
            We offer light-duty roadside assistance services 24 hours a day, 7 days a week to residents
            and businesses in the Houston, TX area. We also service nearby areas at an additional rate.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {servicePages.map((s, i) => {
            const Icon = iconMap[s.icon]
            return (
            <motion.a
              key={s.slug}
              href={servicePath(s)}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className="group relative rounded-xl overflow-hidden transition-all duration-300 hover:-translate-y-1 liquid-glass liquid-glass-hover"
            >
              {/* Gradient border glow on hover */}
              <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                  background: 'linear-gradient(135deg, rgba(196,30,30,0.4) 0%, rgba(201,168,76,0.2) 50%, rgba(196,30,30,0.4) 100%)',
                  padding: '1px',
                  mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                  maskComposite: 'exclude',
                  WebkitMaskComposite: 'xor',
                }}
              />

              {/* Service image */}
              <div className="h-40 overflow-hidden relative">
                <img
                  src={s.image}
                  alt={s.cardTitle}
                  width="400"
                  height="300"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/50 to-transparent" />
                <div className="absolute top-3 right-3 w-10 h-10 rounded-lg flex items-center justify-center backdrop-blur-md bg-white/5 group-hover:bg-rs-red/20 transition-colors border border-white/10">
                  <Icon className="text-rs-red" size={20} />
                </div>
              </div>

              <div className="relative p-6">
                {featuredSlugs.has(s.slug) && (
                  <span className="inline-block text-[10px] font-bold uppercase tracking-wider bg-rs-red/20 text-rs-red px-2 py-0.5 rounded mb-3 backdrop-blur-sm border border-rs-red/20">
                    Popular
                  </span>
                )}

                <h3 className="font-heading text-xl mb-2 text-film">{s.cardTitle}</h3>
                <p className="text-film-silver text-sm leading-relaxed mb-3">{s.summary}</p>
                <p className="text-film-warm text-sm font-semibold">{s.price}</p>
              </div>

              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-rs-red/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.a>
          )})}
        </div>
      </div>
    </section>
  )
}
