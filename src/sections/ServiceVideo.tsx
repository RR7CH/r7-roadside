import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Phone, MapPin, CreditCard, Wrench, FileText, Star } from 'lucide-react'

const steps = [
  {
    num: '01',
    title: 'CONTACT US',
    desc: 'Call our 24/7 dispatch line at (346) 446-7304 or book online. We pick up immediately — no automated loops.',
    icon: Phone,
  },
  {
    num: '02',
    title: 'SHARE YOUR LOCATION',
    desc: 'Tell us where you are — freeway, parking lot, or driveway. We GPS-track and confirm your exact spot.',
    icon: MapPin,
  },
  {
    num: '03',
    title: 'PAY UPFRONT',
    desc: 'Transparent quote before we roll. Pay securely by card, cash, or mobile. No hidden fees — ever.',
    icon: CreditCard,
  },
  {
    num: '04',
    title: 'TECH DISPATCHED',
    desc: 'Once payment clears, the nearest certified tech is en route. Average arrival: under 25 minutes.',
    icon: Wrench,
  },
  {
    num: '05',
    title: 'RECEIPT & REVIEW',
    desc: 'Get a detailed digital receipt instantly. Then leave us a Google review — your feedback keeps us sharp.',
    icon: FileText,
  },
]

export default function HowItWorks() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section ref={ref} className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-film-red text-sm font-semibold uppercase tracking-[0.3em]">How It Works</span>
          <h2 className="font-heading text-4xl sm:text-6xl mt-3 mb-4 text-film">GET BACK ON THE ROAD IN 5 STEPS</h2>
          <p className="text-film-silver max-w-2xl mx-auto">
            From the moment you call to the moment you drive away, we make it simple, fast, and stress-free.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {steps.map((s, i) => (
            <motion.div
              key={s.num}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="group relative rounded-xl overflow-hidden transition-all duration-300 hover:-translate-y-1 liquid-glass liquid-glass-hover"
            >
              <div className="relative p-6 h-full flex flex-col">
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-rs-red/10 group-hover:bg-rs-red/20 transition-colors backdrop-blur-sm border border-white/5">
                    <s.icon className="text-rs-red" size={24} />
                  </div>
                  <span className="font-heading text-3xl text-rs-red/20 group-hover:text-rs-red/40 transition-colors">{s.num}</span>
                </div>

                <h3 className="font-heading text-xl mb-3">{s.title}</h3>
                <p className="text-rs-gray text-sm leading-relaxed flex-1">{s.desc}</p>
                {s.num === '05' && (
                  <a
                    href="https://g.page/r/Cd5vL8kGv5ZREBM/review"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-2 text-xs text-rs-gold hover:text-white transition-colors"
                  >
                    <Star size={14} />
                    Leave us a Google review
                  </a>
                )}
                <div className="mt-4 h-px w-full bg-gradient-to-r from-transparent via-rs-red/20 to-transparent group-hover:via-rs-red/50 transition-all" />
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6 }}
          className="mt-12 flex flex-wrap items-center justify-center gap-6"
        >
          {[
            { icon: Phone, text: '24/7 live dispatch' },
            { icon: CreditCard, text: 'Pay upfront, no surprises' },
            { icon: Star, text: 'Leave a Google review' },
          ].map((b) => (
            <div key={b.text} className="flex items-center gap-2 text-sm text-rs-gray">
              <b.icon size={16} className="text-rs-gold" />
              <span>{b.text}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
