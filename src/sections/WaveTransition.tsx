import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'

export default function WaveTransition() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  })

  const y1 = useTransform(scrollYProgress, [0, 1], [0, -50])
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -30])

  return (
    <div ref={ref} className="relative h-48 overflow-hidden bg-[#0a0a0a]">
      <motion.svg
        style={{ y: y1 }}
        className="absolute bottom-0 w-full"
        viewBox="0 0 1440 120"
        fill="none"
        preserveAspectRatio="none"
      >
        <path
          d="M0 120L48 110C96 100 192 80 288 75C384 70 480 80 576 85C672 90 768 90 864 85C960 80 1056 70 1152 70C1248 70 1344 80 1392 85L1440 90V120H1392C1344 120 1248 120 1152 120C1056 120 960 120 864 120C768 120 672 120 576 120C480 120 384 120 288 120C192 120 96 120 48 120H0Z"
          fill="url(#wave-gradient-1)"
        />
        <defs>
          <linearGradient id="wave-gradient-1" x1="0" y1="0" x2="1440" y2="0">
            <stop stopColor="#c41e1e" stopOpacity="0.15" />
            <stop offset="0.5" stopColor="#c9a84c" stopOpacity="0.1" />
            <stop offset="1" stopColor="#c41e1e" stopOpacity="0.15" />
          </linearGradient>
        </defs>
      </motion.svg>

      <motion.svg
        style={{ y: y2 }}
        className="absolute bottom-0 w-full"
        viewBox="0 0 1440 120"
        fill="none"
        preserveAspectRatio="none"
      >
        <path
          d="M0 120L60 105C120 90 240 60 360 55C480 50 600 70 720 75C840 80 960 70 1080 65C1200 60 1320 70 1380 75L1440 80V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
          fill="url(#wave-gradient-2)"
        />
        <defs>
          <linearGradient id="wave-gradient-2" x1="0" y1="0" x2="1440" y2="0">
            <stop stopColor="#c41e1e" stopOpacity="0.08" />
            <stop offset="0.5" stopColor="#c9a84c" stopOpacity="0.05" />
            <stop offset="1" stopColor="#c41e1e" stopOpacity="0.08" />
          </linearGradient>
        </defs>
      </motion.svg>
    </div>
  )
}
