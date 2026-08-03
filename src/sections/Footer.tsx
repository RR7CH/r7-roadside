import { Phone, Mail, MapPin, Instagram, Facebook, ArrowUp, Star } from 'lucide-react'
import { serviceLinks } from '../data/siteLinks'

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer className="relative border-t border-white/5 pt-16 pb-8">
      {/* Subtle city fade at footer */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="relative group">
                <img
                  src="/r7-logo.webp"
                  alt="R7 Roadside"
                  width="704"
                  height="1521"
                  loading="lazy"
                  decoding="async"
                  className="h-16 w-auto object-contain mb-4 drop-shadow-[0_0_16px_rgba(196,30,30,0.5)]"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 ease-in-out pointer-events-none" />
              </div>
            </div>
            <p className="text-film-silver text-sm leading-relaxed">
              Houston's premier emergency roadside response team. Available 24/7/365 for tire changes,
              jump starts, battery replacement, lockouts, and fuel delivery.
            </p>
          </div>

          {/* Services */}
          <div>
            <h2 className="font-heading text-lg mb-4 text-film">Services</h2>
            <ul className="space-y-2 text-sm text-film-silver">
              {serviceLinks.map((service) => (
                <li key={service.slug}>
                  <a href={`/${service.slug}`} className="hover:text-rs-white transition-colors">
                    {service.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Service Area */}
          <div>
            <h2 className="font-heading text-lg mb-4 text-film">Cities Served</h2>
            <ul className="space-y-2 text-sm text-film-silver">
              <li>Houston, TX</li>
              <li>Spring, TX</li>
              <li>Katy, TX</li>
              <li>Porter, TX</li>
              <li>Dayton, TX</li>
              <li>Baytown, TX</li>
              <li>and surrounding areas</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h2 className="font-heading text-lg mb-4 text-film">Contact</h2>
            <div className="space-y-3 text-sm">
              <a href="tel:+13464467304" className="flex items-center gap-2 text-film-silver hover:text-rs-white transition-colors">
                <Phone size={14} className="text-rs-red" />
                (346) 446-7304
              </a>
              <a href="tel:+13462731662" className="flex items-center gap-2 text-film-silver hover:text-rs-white transition-colors">
                <Phone size={14} className="text-rs-red" />
                (346) 273-1662
              </a>
              <div className="flex items-center gap-2 text-film-silver">
                <Mail size={14} className="text-rs-red" />
                dispatch@r7roadside.com
              </div>
              <div className="flex items-center gap-2 text-film-silver">
                <MapPin size={14} className="text-rs-red" />
                Houston, TX
              </div>
              <div className="flex items-center gap-3 pt-2">
                <a href="https://instagram.com/r7roadside" target="_blank" rel="noopener noreferrer" aria-label="R7 Roadside on Instagram" className="w-9 h-9 liquid-glass rounded-lg flex items-center justify-center hover:border-rs-red transition-colors">
                  <Instagram size={16} />
                </a>
                <a href="https://facebook.com/r7roadside" target="_blank" rel="noopener noreferrer" aria-label="R7 Roadside on Facebook" className="w-9 h-9 liquid-glass rounded-lg flex items-center justify-center hover:border-rs-red transition-colors">
                  <Facebook size={16} />
                </a>
                <a href="https://g.page/r/Cd5vL8kGv5ZREBM/review" target="_blank" rel="noopener noreferrer" aria-label="Leave R7 Roadside a Google review" className="w-9 h-9 liquid-glass rounded-lg flex items-center justify-center hover:border-rs-gold transition-colors" title="Google Review">
                  <Star size={16} className="text-rs-gold" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/5 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-rs-gray">
            © 2026 R7 Roadside Assistance. All rights reserved. Trained professionals and insured.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-rs-gray">
            <a href="/about-us" className="hover:text-rs-white transition-colors">About</a>
            <a href="/book" className="hover:text-rs-white transition-colors">Book</a>
            <a href="/faqs" className="hover:text-rs-white transition-colors">FAQ</a>
            <a href="/jobs" className="hover:text-rs-white transition-colors">Jobs</a>
            <a href="/insurance-roadside-assistance" className="hover:text-rs-white transition-colors">Insurance Help</a>
            <a href="/privacy-policy" className="hover:text-rs-white transition-colors">Privacy</a>
            <button
              onClick={scrollToTop}
              className="flex items-center gap-2 hover:text-rs-white transition-colors"
            >
              Back to top
              <ArrowUp size={14} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
