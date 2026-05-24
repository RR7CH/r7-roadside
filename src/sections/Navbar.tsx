import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Phone, Menu, X } from 'lucide-react'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    { label: 'Services', href: '#services' },
    { label: 'Coverage', href: '#coverage' },
    { label: 'Team', href: '#team' },
    { label: 'Reviews', href: '#reviews' },
    { label: 'Contact', href: '#contact' },
  ]

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-rs-black/95 backdrop-blur-md border-b border-rs-red/20' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <a href="#" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-rs-red rounded flex items-center justify-center">
              <span className="font-heading text-white text-lg">R7</span>
            </div>
            <span className="font-heading text-2xl tracking-wider text-rs-white">
              ROADSIDE
            </span>
          </a>

          <div className="hidden lg:flex items-center gap-8">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                className="text-sm font-medium text-rs-gray hover:text-rs-white transition-colors uppercase tracking-widest"
              >
                {l.label}
              </a>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-4">
            <a
              href="tel:+18327191000"
              className="flex items-center gap-2 bg-rs-red hover:bg-rs-red-light text-white px-5 py-2.5 rounded font-semibold text-sm transition-colors"
            >
              <Phone size={16} />
              (832) 719-1000
            </a>
          </div>

          <button
            className="lg:hidden text-rs-white"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-rs-dark border-t border-rs-red/20"
          >
            <div className="px-4 py-4 space-y-3">
              {links.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  onClick={() => setMobileOpen(false)}
                  className="block text-rs-gray hover:text-rs-white py-2 uppercase tracking-widest text-sm"
                >
                  {l.label}
                </a>
              ))}
              <a
                href="tel:+18327191000"
                className="flex items-center justify-center gap-2 bg-rs-red text-white px-5 py-3 rounded font-semibold mt-4"
              >
                <Phone size={16} />
                (832) 719-1000
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
