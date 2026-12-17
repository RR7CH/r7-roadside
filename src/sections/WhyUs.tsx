import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Clock, Shield, Award, Users, Zap, BadgeCheck } from 'lucide-react'

const stats = [
  { value: '5+', label: 'Years Experience', icon: Award },
  { value: '24/7', label: 'Always Open', icon: Zap },
  { value: '25', label: 'Min Avg Response', icon: Clock },
  { value: '99%', label: 'Customer Satisfaction', icon: BadgeCheck },
]

const reasons = [
  {
    icon: Clock,
    title: 'Available 24/7',
    desc: "Accidents and roadside emergencies don't sleep and neither do we. When you call us you can expect someone to answer. We are truly open 24/7, and we will never leave you hanging.",
  },
  {
    icon: Shield,
    title: 'Trained & Insured',
    desc: 'Our roadside assistance services are provided by trained professionals. We will never harm your vehicle during service and if we do, rest assured knowing we will fix it.',
  },
  {
    icon: Users,
    title: 'Fast & Friendly',
    desc: 'Our services are fast, friendly and always professional. Let our technicians handle your roadside assistance needs today.',
  },
  {
    icon: Zap,
    title: 'Unbeatable Prices',
    desc: 'Our prices are far more than fair. We strive to offer the lowest cost at the best rate possible. No-one beats us at our game — if you have a lower quote we will match it.',
  },
]

export default function WhyUs() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-rs-black via-[#2b1a12] to-rs-black py-24">
      <div className="pointer-events-none absolute -left-40 top-1/3 h-[28rem] w-[28rem] rounded-full bg-rs-gold/10 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-[28rem] w-[28rem] rounded-full bg-rs-red/20 blur-3xl" aria-hidden="true" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
              className="text-center p-6 rounded-xl border-t-4 border-t-rs-gold bg-gradient-to-b from-rs-red/25 to-rs-dark/80 shadow-[0_10px_30px_rgba(0,0,0,0.35)] group"
            >
              <s.icon className="mx-auto text-rs-gold mb-3 group-hover:scale-110 transition-transform" size={28} />
              <div className="font-heading text-4xl text-film mb-1">{s.value}</div>
              <div className="text-xs text-film-silver uppercase tracking-wider">{s.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Why choose us */}
        <div className="text-center mb-16">
          <span className="text-film-red text-sm font-semibold uppercase tracking-[0.3em]">Why R7</span>
          <h2 className="font-heading text-4xl sm:text-6xl mt-3 mb-4 text-film">WHY CHOOSE R7</h2>
          <p className="text-film-silver max-w-2xl mx-auto">
            We know the important role your vehicle plays in your life. We want you to get back on the road as fast as possible.
            Don't let some car troubles bring your day to a halt, call R7 Roadside Assistance.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {reasons.map((r, i) => (
            <motion.div
              key={r.title}
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.3 + i * 0.1 }}
              className="flex gap-5 p-6 rounded-xl border-l-4 border-l-rs-red bg-rs-dark/80 shadow-[0_10px_30px_rgba(0,0,0,0.3)] group"
            >
              <div className="w-12 h-12 rounded-lg flex items-center justify-center shrink-0 bg-rs-red group-hover:bg-rs-red/80 transition-colors backdrop-blur-sm border border-white/5">
                <r.icon className="text-white" size={24} />
              </div>
              <div>
                <h3 className="font-heading text-xl mb-2 text-film">{r.title}</h3>
                <p className="text-film-silver text-sm leading-relaxed">{r.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
