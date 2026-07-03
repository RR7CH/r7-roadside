import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'

interface SectionTransitionProps {
  variant?: 'wave' | 'curve' | 'fade' | 'slant' | 'mountain' | 'glow'
  colorFrom?: string
  colorTo?: string
  height?: number
  accentColor?: string
}

export default function SectionTransition({
  variant = 'wave',
  colorFrom = '#0a0a0a',
  colorTo = '#0d0d0d',
  height = 120,
  accentColor = '#c41e1e',
}: SectionTransitionProps) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const y1 = useTransform(scrollYProgress, [0, 1], [40, -40])
  const y2 = useTransform(scrollYProgress, [0, 1], [20, -20])
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.3, 1, 0.3])

  if (variant === 'fade') {
    return (
      <div
        ref={ref}
        className="relative w-full overflow-hidden"
        style={{ height }}
      >
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(to bottom, ${colorFrom} 0%, ${colorTo} 100%)`,
          }}
        />
        {/* Glowing horizon line */}
        <motion.div
          style={{ opacity }}
          className="absolute top-1/2 left-0 right-0 h-px"
        >
          <div className="h-full bg-gradient-to-r from-transparent via-rs-red/30 to-transparent" />
        </motion.div>
        {/* Second subtle glow line */}
        <motion.div
          style={{ y: y2 }}
          className="absolute top-1/3 left-0 right-0 h-px"
        >
          <div className="h-full bg-gradient-to-r from-transparent via-rs-gold/10 to-transparent" />
        </motion.div>
      </div>
    )
  }

  if (variant === 'slant') {
    return (
      <div ref={ref} className="relative w-full overflow-hidden" style={{ height }}>
        <svg
          viewBox="0 0 1440 120"
          fill="none"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full"
        >
          <path
            d={`M0 0L1440 ${height}V0H0Z`}
            fill={colorTo}
          />
          <path
            d={`M0 ${height * 0.3}L1440 ${height}V${height * 0.7}L0 0Z`}
            fill="url(#slant-gradient)"
            opacity="0.4"
          />
          <path
            d={`M0 ${height * 0.5}L1440 ${height * 0.8}V${height * 0.6}L0 ${height * 0.2}Z`}
            fill="url(#slant-accent)"
            opacity="0.2"
          />
          <defs>
            <linearGradient id="slant-gradient" x1="0" y1="0" x2="1440" y2="0">
              <stop stopColor="#c41e1e" stopOpacity="0.25" />
              <stop offset="0.5" stopColor="#c9a84c" stopOpacity="0.15" />
              <stop offset="1" stopColor="#c41e1e" stopOpacity="0.25" />
            </linearGradient>
            <linearGradient id="slant-accent" x1="0" y1="0" x2="1440" y2="0">
              <stop stopColor="#c41e1e" stopOpacity="0.1" />
              <stop offset="0.5" stopColor="#c9a84c" stopOpacity="0.05" />
              <stop offset="1" stopColor="#c41e1e" stopOpacity="0.1" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    )
  }

  if (variant === 'curve') {
    return (
      <div ref={ref} className="relative w-full overflow-hidden" style={{ height }}>
        <svg
          viewBox="0 0 1440 120"
          fill="none"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full"
        >
          <path
            d="M0 0C480 120 960 120 1440 0V120H0V0Z"
            fill={colorTo}
          />
          <path
            d="M0 20C480 130 960 130 1440 20"
            stroke="url(#curve-stroke)"
            strokeWidth="2"
            fill="none"
            opacity="0.5"
          />
          <path
            d="M0 40C480 110 960 110 1440 40"
            stroke="url(#curve-stroke-2)"
            strokeWidth="1"
            fill="none"
            opacity="0.3"
          />
          <defs>
            <linearGradient id="curve-stroke" x1="0" y1="0" x2="1440" y2="0">
              <stop stopColor="#c41e1e" stopOpacity="0.6" />
              <stop offset="0.5" stopColor="#c9a84c" stopOpacity="0.4" />
              <stop offset="1" stopColor="#c41e1e" stopOpacity="0.6" />
            </linearGradient>
            <linearGradient id="curve-stroke-2" x1="0" y1="0" x2="1440" y2="0">
              <stop stopColor="#c41e1e" stopOpacity="0.3" />
              <stop offset="0.5" stopColor="#c9a84c" stopOpacity="0.2" />
              <stop offset="1" stopColor="#c41e1e" stopOpacity="0.3" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    )
  }

  if (variant === 'mountain') {
    return (
      <div ref={ref} className="relative w-full overflow-hidden" style={{ height }}>
        <svg
          viewBox="0 0 1440 120"
          fill="none"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full"
        >
          <path
            d="M0 120L240 40L480 80L720 20L960 70L1200 30L1440 60V120H0Z"
            fill={colorTo}
          />
          <path
            d="M0 120L240 60L480 100L720 50L960 90L1200 55L1440 80V120H0Z"
            fill="url(#mountain-gradient)"
            opacity="0.3"
          />
          <defs>
            <linearGradient id="mountain-gradient" x1="0" y1="0" x2="1440" y2="0">
              <stop stopColor="#c41e1e" stopOpacity="0.2" />
              <stop offset="0.5" stopColor="#c9a84c" stopOpacity="0.1" />
              <stop offset="1" stopColor="#c41e1e" stopOpacity="0.2" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    )
  }

  if (variant === 'glow') {
    return (
      <div ref={ref} className="relative w-full overflow-hidden" style={{ height }}>
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(to bottom, ${colorFrom} 0%, ${colorTo} 100%)`,
          }}
        />
        <motion.div
          style={{ y: y1, opacity }}
          className="absolute inset-0 flex items-center justify-center"
        >
          <div className="w-full h-20 bg-gradient-to-r from-transparent via-rs-red/10 to-transparent blur-xl" />
        </motion.div>
        <motion.div
          style={{ y: y2 }}
          className="absolute inset-0 flex items-center justify-center"
        >
          <div className="w-1/2 h-1 bg-gradient-to-r from-transparent via-rs-gold/20 to-transparent" />
        </motion.div>
      </div>
    )
  }

  // Default wave with parallax layers
  return (
    <div ref={ref} className="relative w-full overflow-hidden" style={{ height }}>
      <motion.svg
        style={{ y: y1 }}
        viewBox="0 0 1440 120"
        fill="none"
        preserveAspectRatio="none"
        className="absolute bottom-0 w-full"
      >
        <path
          d="M0 120L48 110C96 100 192 80 288 75C384 70 480 80 576 85C672 90 768 90 864 85C960 80 1056 70 1152 70C1248 70 1344 80 1392 85L1440 90V120H1392C1344 120 1248 120 1152 120C1056 120 960 120 864 120C768 120 672 120 576 120C480 120 384 120 288 120C192 120 96 120 48 120H0Z"
          fill={colorTo}
        />
      </motion.svg>

      <motion.svg
        style={{ y: y2 }}
        viewBox="0 0 1440 120"
        fill="none"
        preserveAspectRatio="none"
        className="absolute bottom-0 w-full"
      >
        <path
          d="M0 120L60 105C120 90 240 60 360 55C480 50 600 70 720 75C840 80 960 70 1080 65C1200 60 1320 70 1380 75L1440 80V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
          fill="url(#wave-gradient-1)"
          opacity="0.6"
        />
        <defs>
          <linearGradient id="wave-gradient-1" x1="0" y1="0" x2="1440" y2="0">
            <stop stopColor="#c41e1e" stopOpacity="0.2" />
            <stop offset="0.5" stopColor="#c9a84c" stopOpacity="0.15" />
            <stop offset="1" stopColor="#c41e1e" stopOpacity="0.2" />
          </linearGradient>
        </defs>
      </motion.svg>

      <motion.svg
        style={{ y: useTransform(scrollYProgress, [0, 1], [10, -10]) }}
        viewBox="0 0 1440 120"
        fill="none"
        preserveAspectRatio="none"
        className="absolute bottom-0 w-full"
      >
        <path
          d="M0 120L30 112C60 104 120 88 180 85C240 82 300 90 360 92C420 94 480 88 540 86C600 84 660 88 720 90C780 92 840 88 900 85C960 82 1020 88 1080 90C1140 92 1200 86 1260 84C1320 82 1380 88 1410 91L1440 94V120H1410C1380 120 1320 120 1260 120C1200 120 1140 120 1080 120C1020 120 960 120 900 120C840 120 780 120 720 120C660 120 600 120 540 120C480 120 420 120 360 120C300 120 240 120 180 120C120 120 60 120 30 120H0Z"
          fill="url(#wave-gradient-2)"
          opacity="0.3"
        />
        <defs>
          <linearGradient id="wave-gradient-2" x1="0" y1="0" x2="1440" y2="0">
            <stop stopColor="#c41e1e" stopOpacity="0.1" />
            <stop offset="0.5" stopColor="#c9a84c" stopOpacity="0.08" />
            <stop offset="1" stopColor="#c41e1e" stopOpacity="0.1" />
          </linearGradient>
        </defs>
      </motion.svg>
    </div>
  )
}
