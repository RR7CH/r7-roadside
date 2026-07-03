import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Phone, Mail, MapPin } from 'lucide-react'
import BookingForm from '../components/BookingForm'

export default function LeadForm() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="contact" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-film-red text-sm font-semibold uppercase tracking-[0.3em]">Get Help</span>
          <h2 className="font-heading text-4xl sm:text-6xl mt-3 mb-4 text-film">CONTACT US TODAY</h2>
          <p className="text-film-silver max-w-2xl mx-auto">
            Emergency? Call us directly for fastest response. For non-urgent requests, fill out the form below.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="lg:col-span-2 space-y-8"
          >
            <div>
              <h3 className="font-heading text-2xl mb-6">Call Us Now</h3>
              <a
                href="tel:+13464467304"
                className="flex items-center gap-4 liquid-glass rounded-xl p-5 mb-4 group liquid-glass-hover"
              >
                <div className="w-12 h-12 rounded-lg flex items-center justify-center" style={{ background: 'linear-gradient(135deg, rgba(196,30,30,0.3) 0%, rgba(196,30,30,0.6) 100%)' }}>
                  <Phone className="text-white" size={24} />
                </div>
                <div>
                  <div className="text-xs text-rs-gray uppercase tracking-wider">Primary Dispatch</div>
                  <div className="font-heading text-2xl text-rs-white">(346) 446-7304</div>
                </div>
              </a>
              <a
                href="tel:+13462731662"
                className="flex items-center gap-4 liquid-glass rounded-xl p-5 group liquid-glass-hover"
              >
                <div className="w-12 h-12 rounded-lg flex items-center justify-center" style={{ background: 'linear-gradient(135deg, rgba(196,30,30,0.3) 0%, rgba(196,30,30,0.6) 100%)' }}>
                  <Phone className="text-white" size={24} />
                </div>
                <div>
                  <div className="text-xs text-rs-gray uppercase tracking-wider">Alternate Line</div>
                  <div className="font-heading text-2xl text-rs-white">(346) 273-1662</div>
                </div>
              </a>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-3 text-rs-gray">
                <Mail size={18} className="text-rs-red" />
                <span>dispatch@r7roadside.com</span>
              </div>
              <div className="flex items-center gap-3 text-rs-gray">
                <MapPin size={18} className="text-rs-red" />
                <span>Houston, TX — Serving Greater Houston Area</span>
              </div>
            </div>

            <div className="p-5 liquid-glass rounded-xl">
              <h4 className="font-heading text-lg mb-3">Opening Hours</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-rs-gray">Every Day</span>
                  <span className="text-rs-gold">Open 24/7</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3 }}
            className="lg:col-span-3"
          >
            <BookingForm source="r7-roadside-contact-section" submitLabel="Request Roadside Service" />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
