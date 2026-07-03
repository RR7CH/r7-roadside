import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

export default function Problem() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  const words = [
    { text: 'STRANDED', highlight: true },
    { text: 'on', highlight: false },
    { text: 'the', highlight: false },
    { text: 'side', highlight: false },
    { text: 'of', highlight: false },
    { text: 'the', highlight: false },
    { text: 'road?', highlight: true },
  ]

  return (
    <section className="relative py-32 overflow-hidden">
      {/* Dark background with subtle texture */}
      <div className="absolute inset-0 bg-[#0a0a0a]" />
      <div className="absolute inset-0 opacity-[0.02]" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`
      }} />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          {/* Animated headline — word by word */}
          <h2 className="font-heading text-5xl sm:text-7xl lg:text-8xl mb-8 leading-[0.95] tracking-tight">
            {words.map((w, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.1 + i * 0.08, duration: 0.5 }}
                className={`inline-block mr-[0.3em] ${w.highlight ? 'text-rs-red text-glow' : 'text-rs-white'}`}
              >
                {w.text}
              </motion.span>
            ))}
          </h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="text-rs-gray text-lg sm:text-xl max-w-3xl mx-auto leading-relaxed mb-6"
          >
            It happens to everyone. A flat tire on the freeway. A dead battery in the parking lot. 
            Keys locked inside. Running out of gas. These moments are stressful, inconvenient, and sometimes dangerous.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 1.0, duration: 0.6 }}
            className="text-rs-gray text-lg sm:text-xl max-w-3xl mx-auto leading-relaxed"
          >
            You need someone who can get there <span className="text-rs-white font-semibold">fast</span>, handle it <span className="text-rs-white font-semibold">professionally</span>, and not charge you an arm and a leg. That's exactly what R7 Roadside does.
          </motion.p>
        </motion.div>
      </div>
    </section>
  )
}
