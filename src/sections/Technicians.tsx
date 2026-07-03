import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Star, Phone } from 'lucide-react'

const techs = [
  {
    name: 'RICH G.',
    role: 'Owner / Lead Technician',
    exp: '5+ years',
    specialty: 'All roadside services',
    rating: 5.0,
    reviews: 150,
    initials: 'RG',
  },
  {
    name: 'MARCUS J.',
    role: 'Roadside Technician',
    exp: '4 years',
    specialty: 'Tire & battery services',
    rating: 5.0,
    reviews: 89,
    initials: 'MJ',
  },
  {
    name: 'DAVID C.',
    role: 'Roadside Technician',
    exp: '3 years',
    specialty: 'Lockouts & jump starts',
    rating: 4.9,
    reviews: 67,
    initials: 'DC',
  },
  {
    name: 'ROBERTO M.',
    role: 'Roadside Technician',
    exp: '6 years',
    specialty: 'Heavy-duty recovery',
    rating: 5.0,
    reviews: 112,
    initials: 'RM',
  },
]

export default function Technicians() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="team" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-film-red text-sm font-semibold uppercase tracking-[0.3em]">The Team</span>
          <h2 className="font-heading text-4xl sm:text-6xl mt-3 mb-4 text-film">MEET YOUR TECHNICIANS</h2>
          <p className="text-film-silver max-w-2xl mx-auto">
            Real people. Real experience. When you call R7, you are getting a trained professional 
            who takes pride in their work. Our roadside assistance services are provided by trained 
            professionals — we will never harm your vehicle.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {techs.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1 }}
              className="group liquid-glass rounded-xl overflow-hidden transition-all duration-300 liquid-glass-hover"
            >
              {/* Avatar placeholder */}
              <div className="h-40 flex items-center justify-center relative overflow-hidden"
                style={{
                  background: 'linear-gradient(135deg, rgba(196,30,30,0.15) 0%, rgba(15,15,15,0.5) 100%)'
                }}
              >
                <div className="w-20 h-20 rounded-full flex items-center justify-center backdrop-blur-sm"
                  style={{
                    background: 'linear-gradient(135deg, rgba(196,30,30,0.2) 0%, rgba(20,20,20,0.6) 100%)',
                    border: '1px solid rgba(196,30,30,0.3)'
                  }}
                >
                  <span className="font-heading text-2xl text-rs-white">{t.initials}</span>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              </div>

              <div className="p-5">
                <h3 className="font-heading text-xl text-film">{t.name}</h3>
                <p className="text-film-red text-sm mb-3">{t.role}</p>

                <div className="space-y-1 text-xs text-film-silver mb-4">
                  <div className="flex justify-between">
                    <span>Experience</span>
                    <span className="text-film-warm">{t.exp}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Specialty</span>
                    <span className="text-film-warm">{t.specialty}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-white/5">
                  <div className="flex items-center gap-1">
                    <Star className="text-rs-gold fill-rs-gold" size={14} />
                    <span className="text-sm font-semibold text-film">{t.rating}</span>
                    <span className="text-xs text-film-silver">({t.reviews})</span>
                  </div>
                  <div className="w-8 h-8 rounded-full flex items-center justify-center transition-colors"
                    style={{ background: 'rgba(196,30,30,0.1)' }}
                  >
                    <Phone size={14} className="text-rs-red" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
