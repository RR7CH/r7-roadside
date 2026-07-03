import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { Phone, MapPin, Wrench, CheckCircle, ChevronLeft, ChevronRight } from 'lucide-react'

const steps = [
  {
    num: '01',
    icon: Phone,
    title: 'CALL OR BOOK',
    desc: 'Call our 24/7 dispatch line or book online through Towbook. Either way, we pick up immediately.',
    detail: 'No hold music. No robots. A real person answers every call, 24 hours a day. Or skip the call and book instantly online.',
  },
  {
    num: '02',
    icon: MapPin,
    title: 'WE DISPATCH',
    desc: 'Our nearest certified technician is routed to your location with an accurate ETA.',
    detail: 'GPS-tracked dispatch means the closest available tech gets the job. Average response time: 25 minutes in Houston metro.',
  },
  {
    num: '03',
    icon: Wrench,
    title: 'SERVICE ON-SITE',
    desc: 'Tire change, jump start, battery swap, unlock, or fuel delivery — done right on the spot.',
    detail: 'Our techs arrive with professional tools and parts. No tow needed for most jobs. We fix it where you are.',
  },
  {
    num: '04',
    icon: CheckCircle,
    title: 'BACK ON THE ROAD',
    desc: 'Payment handled on-site or online. You drive away. Job done.',
    detail: 'Transparent pricing, no hidden fees. Cash, card, or digital payment. You get a receipt and peace of mind.',
  },
]

export default function Process() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })
  const [active, setActive] = useState(0)

  const next = () => setActive((a) => (a + 1) % steps.length)
  const prev = () => setActive((a) => (a - 1 + steps.length) % steps.length)

  return (
    <section className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-[#0a0a0a]" />
      <div className="absolute inset-0 opacity-[0.02]" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`
      }} />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-rs-red text-sm font-semibold uppercase tracking-[0.3em]">How It Works</span>
          <h2 className="font-heading text-4xl sm:text-6xl mt-3 mb-4">SIMPLE. FAST. DONE.</h2>
          <p className="text-rs-gray max-w-2xl mx-auto">
            Four steps from stranded to rolling. No complicated apps. No waiting on hold for an hour.
          </p>
        </motion.div>

        {/* Desktop: horizontal step cards */}
        <div className="hidden lg:grid grid-cols-4 gap-4 mb-12">
          {steps.map((s, i) => (
            <motion.button
              key={s.num}
              onClick={() => setActive(i)}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1 }}
              className={`relative p-6 rounded-2xl border text-left transition-all duration-500 ${
                active === i
                  ? 'border-rs-red/40 bg-gradient-to-br from-[#1a1111] to-[#0f0a0a]'
                  : 'border-white/5 bg-gradient-to-br from-[#111] to-[#0a0a0a] hover:border-white/10'
              }`}
            >
              <span className={`font-heading text-5xl mb-4 block ${active === i ? 'text-rs-red' : 'text-white/10'}`}>
                {s.num}
              </span>
              <s.icon className={`mb-4 ${active === i ? 'text-rs-red' : 'text-rs-gray'}`} size={24} />
              <h3 className="font-heading text-xl mb-2">{s.title}</h3>
              <p className="text-rs-gray text-sm">{s.desc}</p>

              {active === i && (
                <motion.div
                  layoutId="activeStep"
                  className="absolute bottom-0 left-4 right-4 h-0.5 bg-rs-red"
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                />
              )}
            </motion.button>
          ))}
        </div>

        {/* Mobile: carousel */}
        <div className="lg:hidden relative mb-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.3 }}
              className="p-8 rounded-2xl border border-rs-red/30 bg-gradient-to-br from-[#1a1111] to-[#0f0a0a]"
            >
              <span className="font-heading text-6xl text-rs-red/20 block mb-4">{steps[active].num}</span>
              {(() => {
                const IconComponent = steps[active].icon
                return <IconComponent className="text-rs-red mb-4" size={32} />
              })()}
              <h3 className="font-heading text-2xl mb-3">{steps[active].title}</h3>
              <p className="text-rs-gray mb-4">{steps[active].desc}</p>
            </motion.div>
          </AnimatePresence>

          <div className="flex items-center justify-center gap-4 mt-6">
            <button onClick={prev} className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:border-rs-red transition-colors">
              <ChevronLeft size={20} />
            </button>
            <div className="flex gap-2">
              {steps.map((_, i) => (
                <div key={i} className={`w-2 h-2 rounded-full transition-colors ${active === i ? 'bg-rs-red' : 'bg-white/20'}`} />
              ))}
            </div>
            <button onClick={next} className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:border-rs-red transition-colors">
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* Detail panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="max-w-3xl mx-auto text-center p-8 rounded-2xl border border-white/5 bg-[#111]/50"
          >
            <p className="text-rs-white text-lg leading-relaxed">{steps[active].detail}</p>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
