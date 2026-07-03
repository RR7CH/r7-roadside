import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Wrench, Clock, Shield, RotateCcw } from 'lucide-react'

export default function TireAnimation() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })
  const [isChanging, setIsChanging] = useState(false)
  const [progress, setProgress] = useState(0)
  const [complete, setComplete] = useState(false)

  const startAnimation = () => {
    if (isChanging || complete) {
      setIsChanging(false)
      setComplete(false)
      setProgress(0)
      return
    }
    setIsChanging(true)
    setProgress(0)
    
    const interval = setInterval(() => {
      setProgress(p => {
        if (p >= 100) {
          clearInterval(interval)
          setIsChanging(false)
          setComplete(true)
          return 100
        }
        return p + 2
      })
    }, 50)
  }

  return (
    <section ref={ref} className="py-24 relative bg-rs-dark/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-rs-red text-sm font-semibold uppercase tracking-[0.3em]">See It In Action</span>
          <h2 className="font-heading text-4xl sm:text-6xl mt-3">
            FLAT TIRE TO <span className="text-rs-gold">ROAD READY</span>
          </h2>
          <p className="text-rs-gray max-w-xl mx-auto mt-4">
            Click the button below to see how fast we get you back on the road.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 0.2 }}
          className="relative max-w-2xl mx-auto"
        >
          {/* Animation stage */}
          <div className="relative h-64 bg-rs-black border border-white/10 rounded-xl overflow-hidden flex items-center justify-center">
            {/* Background grid */}
            <div className="absolute inset-0 opacity-[0.03]" style={{
              backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
              backgroundSize: '60px 60px'
            }} />
            
            {/* Road line */}
            <div className="absolute bottom-16 left-0 right-0 h-px bg-gradient-to-r from-transparent via-rs-gray/30 to-transparent" />

            {/* Car */}
            <motion.div
              animate={{ x: complete ? 200 : 0 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="relative"
            >
              {/* Car body */}
              <div className="w-64 h-20 bg-gradient-to-r from-rs-dark via-rs-dark to-rs-dark border border-white/10 rounded-lg relative">
                <div className="absolute top-2 left-12 right-16 h-8 bg-rs-black/50 rounded" />
                <div className="absolute top-6 right-0 w-3 h-5 bg-rs-gold/30 rounded-l" />
                <div className="absolute top-6 left-0 w-3 h-5 bg-rs-red/50 rounded-r" />
              </div>

              {/* Wheels */}
              <div className="flex justify-between px-6 -mt-5">
                {/* Rear wheel */}
                <motion.div
                  animate={{ rotate: isChanging ? 360 : 0 }}
                  transition={{ duration: 1, repeat: isChanging ? Infinity : 0, ease: 'linear' }}
                  className="relative w-16 h-16"
                >
                  <div className={`absolute inset-0 rounded-full border-4 ${complete ? 'border-rs-gold/60' : 'border-rs-gray/40'} bg-rs-dark transition-colors`} />
                  <div className={`absolute inset-2 rounded-full border-2 ${complete ? 'border-rs-gold' : 'border-rs-gold/50'} transition-colors`} />
                  {[0, 60, 120, 180, 240, 300].map((deg) => (
                    <div key={deg} className="absolute top-1/2 left-1/2 w-px h-5 bg-rs-gold/30 origin-bottom"
                      style={{ transform: `translate(-50%, -100%) rotate(${deg}deg)` }} />
                  ))}
                  <div className="absolute top-1/2 left-1/2 w-2.5 h-2.5 bg-rs-gold rounded-full -translate-x-1/2 -translate-y-1/2" />
                </motion.div>

                {/* Front wheel */}
                <motion.div
                  animate={{ rotate: isChanging ? 360 : 0 }}
                  transition={{ duration: 1, repeat: isChanging ? Infinity : 0, ease: 'linear' }}
                  className="relative w-16 h-16"
                >
                  <div className={`absolute inset-0 rounded-full border-4 ${complete ? 'border-rs-gold/60' : 'border-rs-gray/40'} bg-rs-dark transition-colors`} />
                  <div className={`absolute inset-2 rounded-full border-2 ${complete ? 'border-rs-gold' : 'border-rs-gold/50'} transition-colors`} />
                  {[0, 60, 120, 180, 240, 300].map((deg) => (
                    <div key={deg} className="absolute top-1/2 left-1/2 w-px h-5 bg-rs-gold/30 origin-bottom"
                      style={{ transform: `translate(-50%, -100%) rotate(${deg}deg)` }} />
                  ))}
                  <div className="absolute top-1/2 left-1/2 w-2.5 h-2.5 bg-rs-gold rounded-full -translate-x-1/2 -translate-y-1/2" />
                </motion.div>
              </div>

              {/* Wrench */}
              <motion.div
                animate={{ 
                  scale: isChanging ? [0, 1, 1, 0] : 0,
                  x: isChanging ? [-20, -40, -40, -20] : -20,
                  y: isChanging ? [0, -10, -10, 0] : 0
                }}
                transition={{ duration: 2, times: [0, 0.2, 0.8, 1] }}
                className="absolute -left-12 top-1/2 -translate-y-1/2"
              >
                <Wrench className="text-rs-gold" size={40} />
                {/* Sparks */}
                <motion.div
                  animate={{ opacity: isChanging ? [0, 1, 1, 0] : 0 }}
                  transition={{ duration: 2, times: [0, 0.2, 0.8, 1] }}
                  className="absolute -top-3 -right-3"
                >
                  {[...Array(6)].map((_, i) => (
                    <div key={i} className="absolute w-1 h-1 bg-rs-gold rounded-full"
                      style={{ transform: `rotate(${i * 60}deg) translateX(10px)` }} />
                  ))}
                </motion.div>
              </motion.div>
            </motion.div>

            {/* Progress bar */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-56">
              <div className="flex items-center justify-between text-xs text-rs-gray mb-1.5">
                <span>{complete ? 'Road Ready!' : isChanging ? 'Changing...' : 'Flat Tire'}</span>
                <span>{Math.round(progress)}%</span>
              </div>
              <div className="h-1.5 bg-rs-dark rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-rs-red to-rs-gold rounded-full"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          </div>

          {/* Control button */}
          <div className="mt-6 text-center">
            <button
              onClick={startAnimation}
              className="inline-flex items-center gap-2 bg-rs-red hover:bg-rs-red-light text-white px-8 py-3 rounded-lg font-bold transition-colors"
            >
              {complete ? <RotateCcw size={18} /> : isChanging ? <Clock size={18} /> : <Wrench size={18} />}
              {complete ? 'Replay' : isChanging ? 'Working...' : 'Change My Tire'}
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 mt-8">
            {[
              { icon: Clock, label: '15 Min', sub: 'Avg Tire Change' },
              { icon: Wrench, label: 'All Makes', sub: 'Any Vehicle' },
              { icon: Shield, label: 'Insured', sub: 'Zero Damage' },
            ].map((s) => (
              <div key={s.label} className="text-center p-4 bg-rs-dark/50 border border-white/5 rounded-lg">
                <s.icon className="mx-auto text-rs-red mb-2" size={20} />
                <div className="font-heading text-lg">{s.label}</div>
                <div className="text-xs text-rs-gray">{s.sub}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
