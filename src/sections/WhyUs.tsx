import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Clock, Shield, Award, Users, Zap, BadgeCheck } from 'lucide-react'

const stats = [
  { value: '15+', label: 'Years Experience', icon: Award },
  { value: '50K+', label: 'Calls Handled', icon: Zap },
  { value: '25', label: 'Min Avg Response', icon: Clock },
  { value: '99%', label: 'Customer Satisfaction', icon: BadgeCheck },
]

const reasons = [
  {
    icon: Clock,
    title: 'Lightning Fast Response',
    desc: 'Our dispatch system routes the nearest available truck to your location. Average arrival time is under 25 minutes.',
  },
  {
    icon: Shield,
    title: 'Licensed & Fully Insured',
    desc: 'Every technician is background-checked, certified, and covered. Your vehicle is protected from the moment we arrive.',
  },
  {
    icon: Users,
    title: 'Local Houston Team',
    desc: 'We are not a national call center. Our dispatchers and drivers know Houston roads and traffic patterns inside out.',
  },
  {
    icon: Zap,
    title: 'Upfront Pricing',
    desc: 'No hidden fees, no surprise charges. We quote before we dispatch and stick to it. Transparent, honest pricing every time.',
  },
]

export default function WhyUs() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Stats bar */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-20"
        >
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: i * 0.1 }}
              className="text-center p-6 bg-rs-dark border border-white/5 rounded-xl"
            >
              <s.icon className="mx-auto text-rs-red mb-3" size={28} />
              <div className="font-heading text-4xl text-rs-white mb-1">{s.value}</div>
              <div className="text-xs text-rs-gray uppercase tracking-wider">{s.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Why choose us */}
        <div className="text-center mb-16">
          <span className="text-rs-red text-sm font-semibold uppercase tracking-[0.3em]">Why R7</span>
          <h2 className="font-heading text-4xl sm:text-6xl mt-3 mb-4">WHY DRIVERS TRUST US</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {reasons.map((r, i) => (
            <motion.div
              key={r.title}
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.3 + i * 0.1 }}
              className="flex gap-5 p-6 bg-rs-dark/50 border border-white/5 rounded-xl"
            >
              <div className="w-12 h-12 bg-rs-red/10 rounded-lg flex items-center justify-center shrink-0">
                <r.icon className="text-rs-red" size={24} />
              </div>
              <div>
                <h3 className="font-heading text-xl mb-2">{r.title}</h3>
                <p className="text-rs-gray text-sm leading-relaxed">{r.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
