import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight, Camera } from 'lucide-react'

const galleryImages = [
  {
    src: '/service-tire-replacement.png',
    alt: 'Mobile Tire Replacement Service',
    caption: 'Mobile Tire Replacement',
  },
  {
    src: '/service-battery.png',
    alt: 'Battery Replacement on Site',
    caption: 'Battery Replacement',
  },
  {
    src: '/service-tire-changes.jpg',
    alt: 'Tire Change Service',
    caption: 'Tire Change with Spare',
  },
  {
    src: '/service-jumpstart.jpg',
    alt: 'Jump Start Service',
    caption: 'Jump Start Service',
  },
  {
    src: '/service-unlock.jpg',
    alt: 'Car Unlocking Service',
    caption: 'Lockout Service',
  },
  {
    src: '/service-fuel.jpg',
    alt: 'Fuel Delivery Service',
    caption: 'Fuel Delivery',
  },
]

export default function Gallery() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)

  const nextImage = () => {
    if (selectedIndex !== null) {
      setSelectedIndex((selectedIndex + 1) % galleryImages.length)
    }
  }

  const prevImage = () => {
    if (selectedIndex !== null) {
      setSelectedIndex((selectedIndex - 1 + galleryImages.length) % galleryImages.length)
    }
  }

  return (
    <section id="gallery" className="py-24 relative overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <Camera className="text-rs-red" size={20} />
            <span className="text-film-red text-sm font-semibold uppercase tracking-[0.3em]">Gallery</span>
          </div>
          <h2 className="font-heading text-4xl sm:text-6xl mt-3 mb-4 text-film">REAL WORK. REAL RESULTS.</h2>
          <p className="text-film-silver max-w-2xl mx-auto">
            See our technicians in action. Quality service you can trust, documented on every call.
          </p>
        </motion.div>

        {/* Masonry-style grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {galleryImages.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className={`relative group cursor-pointer overflow-hidden rounded-xl ${
                i === 0 || i === 3 ? 'md:col-span-2 md:row-span-2' : ''
              }`}
              onClick={() => setSelectedIndex(i)}
            >
              <div className={`relative ${i === 0 || i === 3 ? 'h-64 md:h-96' : 'h-48 md:h-56'}`}>
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-rs-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <p className="text-rs-white font-heading text-sm">{img.caption}</p>
                </div>
                {/* Red corner accent */}
                <div className="absolute top-0 right-0 w-12 h-12 bg-gradient-to-bl from-rs-red/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
          className="mt-12 text-center"
        >
            <p className="text-film-silver text-sm">
            Have a job you want documented?{' '}
            <a href="#contact" className="text-film-red hover:text-rs-red-light transition-colors">
              Request service →
            </a>
          </p>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-rs-black/95 backdrop-blur-sm flex items-center justify-center"
            onClick={() => setSelectedIndex(null)}
          >
            <button
              className="absolute top-6 right-6 text-rs-white hover:text-rs-red transition-colors"
              onClick={() => setSelectedIndex(null)}
            >
              <X size={32} />
            </button>
            
            <button
              className="absolute left-6 top-1/2 -translate-y-1/2 text-rs-white hover:text-rs-red transition-colors"
              onClick={(e) => { e.stopPropagation(); prevImage() }}
            >
              <ChevronLeft size={40} />
            </button>
            
            <button
              className="absolute right-6 top-1/2 -translate-y-1/2 text-rs-white hover:text-rs-red transition-colors"
              onClick={(e) => { e.stopPropagation(); nextImage() }}
            >
              <ChevronRight size={40} />
            </button>

            <motion.img
              key={selectedIndex}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              src={galleryImages[selectedIndex].src}
              alt={galleryImages[selectedIndex].alt}
              className="max-w-[90vw] max-h-[80vh] object-contain rounded-lg"
              onClick={(e) => e.stopPropagation()}
            />
            
            <div className="absolute bottom-6 left-0 right-0 text-center">
              <p className="text-rs-white font-heading">{galleryImages[selectedIndex].caption}</p>
              <p className="text-rs-gray text-sm mt-1">{selectedIndex + 1} / {galleryImages.length}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
