import { Phone, Mail, MapPin, Instagram, Facebook, ArrowUp } from 'lucide-react'

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer className="bg-rs-black border-t border-white/5 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-rs-red rounded flex items-center justify-center">
                <span className="font-heading text-white text-lg">R7</span>
              </div>
              <span className="font-heading text-2xl tracking-wider">ROADSIDE</span>
            </div>
            <p className="text-rs-gray text-sm leading-relaxed">
              Houston's premier emergency roadside response team. Available 24/7/365 for towing,
              jump starts, tire changes, lockouts, and fuel delivery.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading text-lg mb-4">Services</h4>
            <ul className="space-y-2 text-sm text-rs-gray">
              <li><a href="#services" className="hover:text-rs-white transition-colors">Emergency Towing</a></li>
              <li><a href="#services" className="hover:text-rs-white transition-colors">Jump Starts</a></li>
              <li><a href="#services" className="hover:text-rs-white transition-colors">Flat Tire Change</a></li>
              <li><a href="#services" className="hover:text-rs-white transition-colors">Lockout Service</a></li>
              <li><a href="#services" className="hover:text-rs-white transition-colors">Fuel Delivery</a></li>
              <li><a href="#services" className="hover:text-rs-white transition-colors">Winching & Recovery</a></li>
            </ul>
          </div>

          {/* Service Area */}
          <div>
            <h4 className="font-heading text-lg mb-4">Service Area</h4>
            <ul className="space-y-2 text-sm text-rs-gray">
              <li>Downtown Houston</li>
              <li>Katy / Cypress</li>
              <li>Sugar Land / Richmond</li>
              <li>Pearland / Alvin</li>
              <li>The Woodlands / Spring</li>
              <li>Baytown / Pasadena</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading text-lg mb-4">Contact</h4>
            <div className="space-y-3 text-sm">
              <a href="tel:+18327191000" className="flex items-center gap-2 text-rs-gray hover:text-rs-white transition-colors">
                <Phone size={14} className="text-rs-red" />
                (832) 719-1000
              </a>
              <div className="flex items-center gap-2 text-rs-gray">
                <Mail size={14} className="text-rs-red" />
                dispatch@r7roadside.com
              </div>
              <div className="flex items-center gap-2 text-rs-gray">
                <MapPin size={14} className="text-rs-red" />
                Houston, TX
              </div>
              <div className="flex items-center gap-3 pt-2">
                <a href="#" className="w-9 h-9 bg-rs-dark border border-white/10 rounded-lg flex items-center justify-center hover:border-rs-red transition-colors">
                  <Instagram size={16} />
                </a>
                <a href="#" className="w-9 h-9 bg-rs-dark border border-white/10 rounded-lg flex items-center justify-center hover:border-rs-red transition-colors">
                  <Facebook size={16} />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/5 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-rs-gray">
            © 2026 R7 Roadside. All rights reserved. Licensed & Insured.
          </p>
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-xs text-rs-gray hover:text-rs-white transition-colors"
          >
            Back to top
            <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  )
}
