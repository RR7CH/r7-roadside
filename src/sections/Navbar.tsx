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
    { label: 'Book', href: '/book' },
    { label: 'Services', href: '/services' },
    { label: 'Pricing', href: '/plans-pricing' },
    { label: 'Coverage', href: '/#coverage' },
    { label: 'FAQ', href: '/faqs' },
    { label: 'Reviews', href: '/#reviews' },
    { label: 'Contact', href: '/contact' },
  ]

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      aria-label="Main navigation"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-rs-black/95 backdrop-blur-md border-b border-rs-red/20' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-28 lg:h-36">
          <a href="/" className="flex items-center gap-3 group relative" aria-label="R7 Roadside home">
            <div className="relative logo-nav-container">
              <div className="absolute inset-0 blur-xl opacity-60 bg-rs-red/40 rounded-full scale-150" />
              <div className="relative z-10 logo-shine rounded-xl">
                <img
                  src="/r7-logo.webp"
                  alt="R7 Roadside"
                  width="704"
                  height="1521"
                  decoding="async"
                  className="h-40 lg:h-48 w-auto object-contain drop-shadow-[0_0_15px_rgba(196,30,30,0.7)] group-hover:drop-shadow-[0_0_25px_rgba(196,30,30,1)] transition-all duration-300"
                />
              </div>
            </div>
          </a>

          <div className="hidden lg:flex items-center gap-8">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                className="text-sm font-medium text-rs-gray hover:text-film transition-colors uppercase tracking-widest"
              >
                {l.label}
              </a>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-4">
            <a
              href="tel:+13464467304"
              className="flex items-center gap-2 bg-rs-red hover:bg-rs-red-light text-white px-5 py-2.5 rounded font-semibold text-sm transition-colors"
            >
              <Phone size={16} />
              Call R7 Now
            </a>
          </div>

          <button
            className="lg:hidden text-rs-white"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-menu"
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
                  className="block text-rs-gray hover:text-film py-2 uppercase tracking-widest text-sm"
                >
                  {l.label}
                </a>
              ))}
              <a
                href="tel:+13464467304"
                className="flex items-center justify-center gap-2 bg-rs-red text-white px-5 py-3 rounded font-semibold mt-4"
              >
                <Phone size={16} />
                (346) 446-7304
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
