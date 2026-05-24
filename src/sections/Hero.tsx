import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Phone, Clock, MapPin, Shield } from 'lucide-react'

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })

  const y = useTransform(scrollYProgress, [0, 1], [0, 200])
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1])

  const [time, setTime] = useState('')
  useEffect(() => {
    const update = () => {
      setTime(
        new Date().toLocaleTimeString('en-US', {
          hour: '2-digit',
          minute: '2-digit',
          timeZone: 'America/Chicago',
        })
      )
    }
    update()
    const i = setInterval(update, 60000)
    return () => clearInterval(i)
  }, [])

  return (
    <section ref={ref} className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated background gradient */}
      <motion.div style={{ scale }} className="absolute inset-0 bg-gradient-to-br from-rs-black via-rs-dark to-rs-black">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(196,30,30,0.15),transparent_70%)]" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-rs-red/50 to-transparent" />
      </motion.div>

      {/* Grid pattern */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
        backgroundSize: '60px 60px'
      }} />

      <motion.div style={{ y, opacity }} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center">
        {/* Live status badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="inline-flex items-center gap-2 bg-rs-red/10 border border-rs-red/30 rounded-full px-4 py-2 mb-8"
        >
          <span className="w-2 h-2 bg-rs-red rounded-full animate-pulse" />
          <span className="text-rs-red text-sm font-medium uppercase tracking-wider">Live Dispatch Active — {time} CT</span>
        </motion.div>

        {/* Main headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="font-heading text-5xl sm:text-7xl lg:text-8xl text-rs-white leading-[0.95] mb-6"
        >
          HOUSTON'S
          <br />
          <span className="text-rs-red text-glow">PREMIER</span> ROADSIDE
          <br />
          RESPONSE TEAM
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-lg sm:text-xl text-rs-gray max-w-2xl mx-auto mb-10 font-light"
        >
          24/7 emergency towing, jump starts, tire changes, lockouts & fuel delivery.
          Average response time under 25 minutes across Greater Houston.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          <a
            href="tel:+18327191000"
            className="flex items-center gap-3 bg-rs-red hover:bg-rs-red-light text-white px-8 py-4 rounded-lg font-bold text-lg transition-all hover:scale-105 shadow-lg shadow-rs-red/25"
          >
            <Phone size={20} />
            CALL NOW — (832) 719-1000
          </a>
          <a
            href="#contact"
            className="flex items-center gap-3 border border-rs-white/20 hover:border-rs-gold text-rs-white hover:text-rs-gold px-8 py-4 rounded-lg font-semibold transition-all"
          >
            Request Service Online
          </a>
        </motion.div>

        {/* Trust badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-3xl mx-auto"
        >
          {[
            { icon: Clock, label: '24/7/365', sub: 'Always Open' },
            { icon: MapPin, label: '25 Min', sub: 'Avg Response' },
            { icon: Shield, label: 'Licensed', sub: '& Insured' },
            { icon: Phone, label: 'Local', sub: 'Houston Owned' },
          ].map((b) => (
            <div key={b.label} className="flex flex-col items-center gap-2">
              <b.icon className="text-rs-gold" size={24} />
              <span className="font-heading text-xl text-rs-white">{b.label}</span>
              <span className="text-xs text-rs-gray uppercase tracking-wider">{b.sub}</span>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-rs-black to-transparent" />
    </section>
  )
}
