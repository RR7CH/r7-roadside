import { useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Phone, Mail, MapPin, Send, CheckCircle, AlertCircle } from 'lucide-react'

export default function LeadForm() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  const [form, setForm] = useState({
    name: '',
    phone: '',
    location: '',
    service: '',
    urgency: 'standard',
    message: '',
  })
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('submitting')

    try {
      const res = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          source: 'r7-roadside-website',
          capturedAt: new Date().toISOString(),
        }),
      })

      if (res.ok) {
        setStatus('success')
        setForm({ name: '', phone: '', location: '', service: '', urgency: 'standard', message: '' })
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="py-24 relative bg-rs-dark/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-rs-red text-sm font-semibold uppercase tracking-[0.3em]">Get Help</span>
          <h2 className="font-heading text-4xl sm:text-6xl mt-3 mb-4">REQUEST SERVICE NOW</h2>
          <p className="text-rs-gray max-w-2xl mx-auto">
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
              <h3 className="font-heading text-2xl mb-6">Emergency Contact</h3>
              <a
                href="tel:+18327191000"
                className="flex items-center gap-4 bg-rs-red/10 border border-rs-red/20 rounded-xl p-5 hover:bg-rs-red/20 transition-colors"
              >
                <div className="w-12 h-12 bg-rs-red rounded-lg flex items-center justify-center">
                  <Phone className="text-white" size={24} />
                </div>
                <div>
                  <div className="text-xs text-rs-gray uppercase tracking-wider">24/7 Dispatch</div>
                  <div className="font-heading text-2xl text-rs-white">(832) 719-1000</div>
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

            <div className="p-5 bg-rs-black border border-white/5 rounded-xl">
              <h4 className="font-heading text-lg mb-3">Response Times</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-rs-gray">Downtown / Inner Loop</span>
                  <span className="text-rs-gold">15-20 min</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-rs-gray">Suburbs (Katy, Sugar Land)</span>
                  <span className="text-rs-gold">20-30 min</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-rs-gray">Outer areas</span>
                  <span className="text-rs-gold">30-45 min</span>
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
            {status === 'success' ? (
              <div className="bg-rs-dark border border-rs-gold/30 rounded-xl p-8 text-center">
                <CheckCircle className="mx-auto text-rs-gold mb-4" size={48} />
                <h3 className="font-heading text-2xl mb-2">Request Received</h3>
                <p className="text-rs-gray mb-4">
                  Our dispatch team has been notified. Expect a call within 5 minutes for emergency requests.
                </p>
                <button
                  onClick={() => setStatus('idle')}
                  className="text-rs-gold hover:text-rs-gold-light underline"
                >
                  Submit another request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-rs-dark border border-white/5 rounded-xl p-6 sm:p-8 space-y-5">
                {status === 'error' && (
                  <div className="flex items-center gap-2 text-rs-red bg-rs-red/10 p-3 rounded-lg text-sm">
                    <AlertCircle size={16} />
                    Something went wrong. Please call us directly.
                  </div>
                )}

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs text-rs-gray uppercase tracking-wider mb-2">Full Name *</label>
                    <input
                      required
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full bg-rs-black border border-white/10 rounded-lg px-4 py-3 text-rs-white focus:border-rs-red focus:outline-none transition-colors"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-rs-gray uppercase tracking-wider mb-2">Phone *</label>
                    <input
                      required
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full bg-rs-black border border-white/10 rounded-lg px-4 py-3 text-rs-white focus:border-rs-red focus:outline-none transition-colors"
                      placeholder="(713) 555-0123"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs text-rs-gray uppercase tracking-wider mb-2">Your Location *</label>
                    <input
                      required
                      type="text"
                      value={form.location}
                      onChange={(e) => setForm({ ...form, location: e.target.value })}
                      className="w-full bg-rs-black border border-white/10 rounded-lg px-4 py-3 text-rs-white focus:border-rs-red focus:outline-none transition-colors"
                      placeholder="Intersection or address"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-rs-gray uppercase tracking-wider mb-2">Service Needed *</label>
                    <select
                      required
                      value={form.service}
                      onChange={(e) => setForm({ ...form, service: e.target.value })}
                      className="w-full bg-rs-black border border-white/10 rounded-lg px-4 py-3 text-rs-white focus:border-rs-red focus:outline-none transition-colors"
                    >
                      <option value="">Select service</option>
                      <option value="towing">Emergency Towing</option>
                      <option value="jumpstart">Jump Start</option>
                      <option value="tire">Flat Tire Change</option>
                      <option value="lockout">Lockout Service</option>
                      <option value="fuel">Fuel Delivery</option>
                      <option value="winch">Winching / Recovery</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs text-rs-gray uppercase tracking-wider mb-2">Urgency</label>
                  <div className="flex gap-3">
                    {['standard', 'urgent', 'emergency'].map((u) => (
                      <button
                        key={u}
                        type="button"
                        onClick={() => setForm({ ...form, urgency: u })}
                        className={`flex-1 py-2 rounded-lg text-sm font-medium capitalize transition-all ${
                          form.urgency === u
                            ? u === 'emergency'
                              ? 'bg-rs-red text-white'
                              : 'bg-rs-gold text-rs-black'
                            : 'bg-rs-black border border-white/10 text-rs-gray hover:text-rs-white'
                        }`}
                      >
                        {u}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs text-rs-gray uppercase tracking-wider mb-2">Additional Details</label>
                  <textarea
                    rows={3}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full bg-rs-black border border-white/10 rounded-lg px-4 py-3 text-rs-white focus:border-rs-red focus:outline-none transition-colors resize-none"
                    placeholder="Vehicle make/model, situation details..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="w-full flex items-center justify-center gap-2 bg-rs-red hover:bg-rs-red-light disabled:opacity-50 text-white font-bold py-4 rounded-lg transition-all hover:scale-[1.02]"
                >
                  <Send size={18} />
                  {status === 'submitting' ? 'Sending...' : 'Request Service'}
                </button>

                <p className="text-xs text-rs-gray text-center">
                  For life-threatening emergencies, call 911. For fastest roadside response, call (832) 719-1000.
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
