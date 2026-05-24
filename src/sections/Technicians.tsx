import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Star, Phone } from 'lucide-react'

const techs = [
  {
    name: 'MARCUS JOHNSON',
    role: 'Lead Tow Operator',
    exp: '12 years',
    specialty: 'Heavy-duty recovery',
    rating: 5.0,
    reviews: 187,
    initials: 'MJ',
  },
  {
    name: 'DAVID CHEN',
    role: 'Roadside Technician',
    exp: '8 years',
    specialty: 'Lockouts & jump starts',
    rating: 4.9,
    reviews: 142,
    initials: 'DC',
  },
  {
    name: 'ROBERTO MARTINEZ',
    role: 'Flatbed Specialist',
    exp: '10 years',
    specialty: 'Luxury & exotic vehicles',
    rating: 5.0,
    reviews: 203,
    initials: 'RM',
  },
  {
    name: 'JAMES WILSON',
    role: 'Winch Operator',
    exp: '6 years',
    specialty: 'Off-road recovery',
    rating: 4.9,
    reviews: 98,
    initials: 'JW',
  },
]

export default function Technicians() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="team" className="py-24 relative bg-rs-dark/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-rs-red text-sm font-semibold uppercase tracking-[0.3em]">The Team</span>
          <h2 className="font-heading text-4xl sm:text-6xl mt-3 mb-4">MEET YOUR TECHNICIANS</h2>
          <p className="text-rs-gray max-w-2xl mx-auto">
            Real people. Real experience. When you call R7, you are not getting a random contractor — 
            you are getting a trained professional who takes pride in their work.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {techs.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1 }}
              className="group bg-rs-dark border border-white/5 hover:border-rs-red/30 rounded-xl overflow-hidden transition-all duration-300"
            >
              {/* Avatar placeholder */}
              <div className="h-40 bg-gradient-to-br from-rs-red/20 to-rs-dark flex items-center justify-center relative overflow-hidden">
                <div className="w-20 h-20 rounded-full bg-rs-black border-2 border-rs-red flex items-center justify-center">
                  <span className="font-heading text-2xl text-rs-white">{t.initials}</span>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-rs-dark to-transparent" />
              </div>

              <div className="p-5">
                <h3 className="font-heading text-xl">{t.name}</h3>
                <p className="text-rs-red text-sm mb-3">{t.role}</p>

                <div className="space-y-1 text-xs text-rs-gray mb-4">
                  <div className="flex justify-between">
                    <span>Experience</span>
                    <span className="text-rs-white">{t.exp}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Specialty</span>
                    <span className="text-rs-white">{t.specialty}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-white/5">
                  <div className="flex items-center gap-1">
                    <Star className="text-rs-gold fill-rs-gold" size={14} />
                    <span className="text-sm font-semibold">{t.rating}</span>
                    <span className="text-xs text-rs-gray">({t.reviews})</span>
                  </div>
                  <div className="w-8 h-8 bg-rs-red/10 rounded-full flex items-center justify-center group-hover:bg-rs-red transition-colors">
                    <Phone size={14} className="text-rs-red group-hover:text-white" />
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
