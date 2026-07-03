import { useRef, ReactNode } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

interface FlowSectionProps {
  children: ReactNode
  className?: string
  id?: string
}

export function FlowSection({ children, className = '', id }: FlowSectionProps) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start']
  })

  // As section enters: fade in + slide up
  // As section exits: fade out + slide up more
  const opacity = useTransform(scrollYProgress, [0, 0.15, 0.85, 1], [0, 1, 1, 0])
  const y = useTransform(scrollYProgress, [0, 0.15, 0.85, 1], [80, 0, 0, -80])
  const scale = useTransform(scrollYProgress, [0, 0.15, 0.85, 1], [0.95, 1, 1, 0.95])

  return (
    <section ref={ref} id={id} className={`relative ${className}`}>
      <motion.div
        style={{ opacity, y, scale }}
        className="w-full"
      >
        {children}
      </motion.div>
    </section>
  )
}

interface FlowTransitionProps {
  fromColor: string
  toColor: string
  height?: number
  variant?: 'morph' | 'diagonal' | 'liquid'
}

export function FlowTransition({ fromColor, toColor, height = 150, variant = 'morph' }: FlowTransitionProps) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start']
  })

  const morphProgress = useTransform(scrollYProgress, [0, 0.5, 1], [0, 0.5, 1])

  if (variant === 'diagonal') {
    return (
      <div ref={ref} className="relative w-full overflow-hidden" style={{ height }}>
        <motion.div
          style={{
            background: `linear-gradient(135deg, ${fromColor} 50%, ${toColor} 50%)`,
            clipPath: useTransform(morphProgress, [0, 1], [
              'polygon(0 0, 100% 0, 100% 100%, 0 100%)',
              'polygon(0 0, 100% 0, 100% 0, 0 100%)'
            ])
          }}
          className="absolute inset-0"
        />
        {/* Animated accent line */}
        <motion.div
          style={{
            x: useTransform(scrollYProgress, [0, 1], ['-100%', '100%']),
            opacity: useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0])
          }}
          className="absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-rs-red/40 to-transparent"
        />
      </div>
    )
  }

  if (variant === 'liquid') {
    return (
      <div ref={ref} className="relative w-full overflow-hidden" style={{ height }}>
        <svg
          viewBox="0 0 1440 150"
          fill="none"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full"
        >
          <motion.path
            d="M0 0H1440V150H0V0Z"
            fill={toColor}
            style={{
              clipPath: useTransform(morphProgress, [0, 0.5, 1], [
                'circle(0% at 50% 0%)',
                'circle(75% at 50% 0%)',
                'circle(150% at 50% 0%)'
              ])
            }}
          />
        </svg>
        {/* Liquid glass overlay */}
        <motion.div
          style={{
            opacity: useTransform(scrollYProgress, [0, 0.5, 1], [0, 0.3, 0])
          }}
          className="absolute inset-0 backdrop-blur-sm"
        />
      </div>
    )
  }

  // Default morph — wave that animates as you scroll
  return (
    <div ref={ref} className="relative w-full overflow-hidden" style={{ height }}>
      <svg
        viewBox="0 0 1440 150"
        fill="none"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full"
      >
        <defs>
          <linearGradient id={`morph-grad-${fromColor.replace('#', '')}`} x1="0" y1="0" x2="1440" y2="0">
            <stop offset="0" stopColor="#c41e1e" stopOpacity="0.2" />
            <stop offset="0.5" stopColor="#c9a84c" stopOpacity="0.1" />
            <stop offset="1" stopColor="#c41e1e" stopOpacity="0.2" />
          </linearGradient>
        </defs>

        {/* Background fill */}
        <motion.path
          d="M0 150L1440 150V0H0V150Z"
          fill={toColor}
          style={{
            y: useTransform(scrollYProgress, [0, 1], [150, 0])
          }}
        />

        {/* Animated wave layer 1 */}
        <motion.path
          d="M0 150C240 120 480 80 720 90C960 100 1200 130 1440 110V150H0Z"
          fill={fromColor}
          style={{
            y: useTransform(scrollYProgress, [0, 1], [80, -20])
          }}
        />

        {/* Animated wave layer 2 with accent */}
        <motion.path
          d="M0 150C360 100 720 60 1080 80C1260 90 1350 110 1440 100V150H0Z"
          fill={`url(#morph-grad-${fromColor.replace('#', '')})`}
          style={{
            y: useTransform(scrollYProgress, [0, 1], [60, -40]),
            opacity: useTransform(scrollYProgress, [0, 0.5, 1], [0.5, 1, 0.5])
          }}
        />
      </svg>
    </div>
  )
}
