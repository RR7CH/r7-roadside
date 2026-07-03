import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Clock, DollarSign, Shield, AlertTriangle, PhoneOff, MapPin } from 'lucide-react'

const pains = [
  {
    icon: Clock,
    title: 'WAITING FOREVER',
    desc: 'Some companies leave you hanging for hours. Not us. Average response: 25 minutes.',
  },
  {
    icon: DollarSign,
    title: 'HIDDEN FEES',
    desc: 'Surprise charges after the job is done? We quote upfront and stick to it.',
  },
  {
    icon: Shield,
    title: 'DAMAGED VEHICLES',
    desc: 'Untrained techs can scratch, dent, or break your car. Our team is trained and insured.',
  },
  {
    icon: AlertTriangle,
    title: 'NO AVAILABILITY',
    desc: 'Calling at 2 AM and getting voicemail? We answer every call, every hour, every day.',
  },
  {
    icon: PhoneOff,
    title: 'NO FOLLOW-UP',
    desc: 'Job done, tech gone, problem persists? We make sure it\'s fixed right the first time.',
  },
  {
    icon: MapPin,
    title: 'LIMITED COVERAGE',
    desc: 'Stuck outside city limits? We cover Houston and surrounding areas — Spring, Katy, Baytown, Porter, and more.',
  },
]

export default function PainPoints() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 bg-[#0a0a0a]" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-rs-red text-sm font-semibold uppercase tracking-[0.3em]">The Reality</span>
          <h2 className="font-heading text-4xl sm:text-6xl mt-3 mb-4">ROADSIDE FRUSTRATIONS</h2>
          <p className="text-rs-gray max-w-2xl mx-auto">
            We've heard it all. These are the real problems drivers face when they need help.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {pains.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="group relative p-8 rounded-2xl border border-white/5 bg-gradient-to-br from-[#111] to-[#0a0a0a] hover:border-rs-red/30 transition-all duration-500"
            >
              {/* Icon */}
              <div className="w-14 h-14 rounded-xl bg-rs-red/10 flex items-center justify-center mb-5 group-hover:bg-rs-red/20 transition-colors">
                <p.icon className="text-rs-red" size={28} />
              </div>

              <h3 className="font-heading text-2xl mb-3">{p.title}</h3>
              <p className="text-rs-gray text-sm leading-relaxed">{p.desc}</p>

              {/* Hover glow */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                  background: 'radial-gradient(circle at 50% 0%, rgba(196,30,30,0.1) 0%, transparent 70%)',
                }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
