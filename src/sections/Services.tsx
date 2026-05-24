import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Truck, Battery, CircleDot, KeyRound, Fuel, Wrench } from 'lucide-react'

const services = [
  {
    icon: Truck,
    title: 'EMERGENCY TOWING',
    desc: 'Local and long-distance towing for cars, trucks, SUVs, and motorcycles. Flatbed and wheel-lift options available.',
    price: 'From $75',
  },
  {
    icon: Battery,
    title: 'JUMP STARTS',
    desc: 'Dead battery? We will get you running fast. Battery testing and replacement available on-site.',
    price: 'From $55',
  },
  {
    icon: CircleDot,
    title: 'FLAT TIRE CHANGE',
    desc: 'Spare tire installation or tow to nearest shop. Heavy-duty tire changes for trucks and commercial vehicles.',
    price: 'From $50',
  },
  {
    icon: KeyRound,
    title: 'LOCKOUT SERVICE',
    desc: 'Locked your keys in the car? Professional, damage-free entry for all makes and models.',
    price: 'From $60',
  },
  {
    icon: Fuel,
    title: 'FUEL DELIVERY',
    desc: 'Out of gas? We deliver enough fuel to get you to the nearest station, 24/7.',
    price: 'From $50',
  },
  {
    icon: Wrench,
    title: 'WINCHING & RECOVERY',
    desc: 'Stuck in a ditch, mud, or off-road? Our heavy-duty winch trucks pull you out safely.',
    price: 'From $95',
  },
]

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
          <span className="text-rs-red text-sm font-semibold uppercase tracking-[0.3em]">What We Do</span>
          <h2 className="font-heading text-4xl sm:text-6xl mt-3 mb-4">COMPLETE ROADSIDE SOLUTIONS</h2>
          <p className="text-rs-gray max-w-2xl mx-auto">
            From flat tires to heavy-duty recoveries, our certified technicians handle it all. 
            One call. Any problem. Fast solution.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="group relative bg-rs-dark border border-white/5 hover:border-rs-red/30 rounded-xl p-8 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-rs-red/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              
              <div className="w-12 h-12 bg-rs-red/10 rounded-lg flex items-center justify-center mb-5 group-hover:bg-rs-red/20 transition-colors">
                <s.icon className="text-rs-red" size={24} />
              </div>
              
              <h3 className="font-heading text-2xl mb-3">{s.title}</h3>
              <p className="text-rs-gray text-sm leading-relaxed mb-4">{s.desc}</p>
              
              <div className="flex items-center justify-between">
                <span className="text-rs-gold font-semibold text-sm">{s.price}</span>
                <span className="text-xs text-rs-gray uppercase tracking-wider">24/7 Available</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
