import { useRef, useState, type FormEvent } from 'react'
import { motion, useInView } from 'framer-motion'
import { AlertTriangle, Clock, MapPin, Phone, Send, ShieldCheck, Star } from 'lucide-react'
import { trackBookingError, trackBookingInquiry, trackEvent } from '../utils/analytics'

const services = [
  'Flat tire / spare install',
  'Mobile tire replacement',
  'Jump start',
  'Vehicle lockout',
  'Fuel delivery',
  'Battery replacement',
  'Stripped lug nut removal',
]

const proof = [
  { label: 'Open 24/7', value: 'day or night', icon: Clock },
  { label: 'Houston dispatch', value: 'local coverage', icon: MapPin },
  { label: 'Quote first', value: 'no surprises', icon: ShieldCheck },
]

export default function Hero() {
  const ref = useRef(null)
  const hasTrackedStart = useRef(false)
  const inView = useInView(ref, { once: true })
  const [form, setForm] = useState({
    name: '',
    phone: '',
    location: '',
    service: '',
    website: '',
  })
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  const trackFormStart = () => {
    if (hasTrackedStart.current) return
    hasTrackedStart.current = true
    trackEvent('booking_form_started', {
      source: 'r7-roadside-hero',
      page_path: window.location.pathname,
    })
  }

  const submitLead = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (form.website) return

    trackEvent('booking_submit_attempt', {
      service: form.service || 'not_selected',
      source: 'r7-roadside-hero',
      page_path: window.location.pathname,
    })

    const webhookUrl = import.meta.env.VITE_ZAPIER_WEBHOOK_URL?.trim()
    if (!webhookUrl) {
      setStatus('error')
      trackBookingError('r7-roadside-hero')
      return
    }

    setStatus('sending')

    try {
      const res = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: form.name,
          phoneNumber: form.phone,
          serviceNeeded: form.service,
          vehicleYearMakeModel: 'Not provided from homepage quick form',
          currentLocation: form.location,
          message: 'Submitted from hero dispatch form',
          source: 'r7-roadside-hero',
          destinationSheet: 'R7 Bookings',
          pagePath: window.location.pathname,
          capturedAt: new Date().toISOString(),
        }),
      })

      if (!res.ok) throw new Error('lead failed')
      setStatus('sent')
      setForm({ name: '', phone: '', location: '', service: '', website: '' })
      trackBookingInquiry(form.service, 'r7-roadside-hero')
    } catch {
      setStatus('error')
      trackBookingError('r7-roadside-hero')
    }
  }

  return (
    <section ref={ref} className="relative min-h-screen overflow-hidden pt-28 lg:pt-36">
      <div className="absolute inset-0 z-[1]">
        <div
          className="absolute inset-0 bg-[url('/hero-houston.webp')] bg-cover bg-bottom"
          style={{ opacity: 0.62, filter: 'saturate(1.1) contrast(1.1)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050505]/92 via-[#050505]/62 to-[#050505]/18" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#050505]/38 via-transparent to-[#050505]" />
      </div>

      <div className="relative z-10 mx-auto grid min-h-[calc(100vh-9rem)] max-w-7xl items-center gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[1.02fr_0.78fr] lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65 }}
          className="max-w-3xl"
        >
          <div className="mb-7 inline-flex items-center gap-3 rounded-lg border border-rs-red/35 bg-rs-red/15 px-4 py-3 text-sm font-bold uppercase tracking-[0.16em] text-rs-white shadow-[0_18px_50px_rgba(196,30,30,0.18)]">
            <span className="relative flex h-3 w-3">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-rs-red opacity-75" />
              <span className="relative inline-flex h-3 w-3 rounded-full bg-rs-red" />
            </span>
            Emergency roadside dispatch
          </div>

          <h1 className="font-heading text-[4.1rem] leading-[0.84] tracking-tight text-rs-white sm:text-8xl lg:text-[8.6rem]">
            STUCK IN
            <br />
            <span className="text-film-warm">HOUSTON?</span>
          </h1>

          <p className="mt-7 max-w-2xl text-xl leading-relaxed text-rs-white/84 sm:text-2xl">
            R7 comes to your location for flats, lockouts, jump starts, fuel delivery, and battery help.
            Call now or send your location and we will confirm the quote before dispatch.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="tel:+13464467304"
              className="inline-flex min-h-[58px] items-center justify-center gap-3 rounded-lg bg-rs-red px-7 text-lg font-black text-white shadow-[0_18px_45px_rgba(196,30,30,0.35)] transition-transform hover:-translate-y-0.5"
            >
              <Phone size={22} />
              Call (346) 446-7304
            </a>
            <a
              href="#contact"
              className="inline-flex min-h-[58px] items-center justify-center rounded-lg border border-white/18 bg-black/36 px-7 text-lg font-black text-white backdrop-blur-md transition-colors hover:border-rs-gold/60"
            >
              Request Quote
            </a>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {proof.map((item) => (
              <div key={item.label} className="rounded-lg border border-white/10 bg-black/38 p-4 backdrop-blur-md">
                <item.icon className="mb-3 text-rs-gold" size={22} />
                <div className="text-sm font-black uppercase tracking-[0.14em] text-rs-white">{item.label}</div>
                <div className="mt-1 text-sm text-rs-white/62">{item.value}</div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65, delay: 0.12 }}
          className="rounded-xl border border-white/12 bg-[#080808]/82 p-5 shadow-[0_28px_90px_rgba(0,0,0,0.48)] backdrop-blur-xl sm:p-7"
        >
          <div className="mb-6 flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.22em] text-rs-red">Get help now</p>
              <h2 className="mt-2 font-heading text-3xl text-rs-white">Send Dispatch Details</h2>
            </div>
            <div className="rounded-lg border border-rs-gold/25 bg-rs-gold/10 px-3 py-2 text-right">
              <div className="flex items-center justify-end gap-1 text-rs-gold">
                <Star size={14} fill="currentColor" />
                <span className="font-black">4.9</span>
              </div>
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-rs-white/62">Google</p>
            </div>
          </div>

          <form onSubmit={submitLead} onFocusCapture={trackFormStart} aria-busy={status === 'sending'} className="space-y-4">
            <p className="rounded-lg border border-white/10 bg-white/[0.03] p-3 text-sm font-bold text-rs-white/68">
              Takes about 30 seconds. R7 uses these details only to contact you about this roadside request.
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="mb-2 block text-xs font-black uppercase tracking-[0.16em] text-rs-white/58">Name</span>
                <input
                  required
                  type="text"
                  autoComplete="name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full rounded-lg border border-white/10 bg-black/40 px-4 py-3 text-rs-white outline-none transition-colors placeholder:text-rs-white/38 focus:border-rs-red"
                  placeholder="Your name"
                />
              </label>
              <label className="block">
                <span className="mb-2 block text-xs font-black uppercase tracking-[0.16em] text-rs-white/58">Phone</span>
                <input
                  required
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full rounded-lg border border-white/10 bg-black/40 px-4 py-3 text-rs-white outline-none transition-colors placeholder:text-rs-white/38 focus:border-rs-red"
                  placeholder="Best callback number"
                />
              </label>
            </div>

            <label className="block">
              <span className="mb-2 block text-xs font-black uppercase tracking-[0.16em] text-rs-white/58">Where are you?</span>
              <input
                required
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
                className="w-full rounded-lg border border-white/10 bg-black/40 px-4 py-3 text-rs-white outline-none transition-colors placeholder:text-rs-white/38 focus:border-rs-red"
                placeholder="Address, cross streets, or area"
              />
            </label>

            <label className="block">
              <span className="mb-2 block text-xs font-black uppercase tracking-[0.16em] text-rs-white/58">Service needed</span>
              <select
                required
                value={form.service}
                onChange={(e) => setForm({ ...form, service: e.target.value })}
                className="w-full rounded-lg border border-white/10 bg-black/40 px-4 py-3 text-rs-white outline-none transition-colors focus:border-rs-red"
              >
                <option value="">Choose roadside service</option>
                {services.map((service) => (
                  <option key={service} value={service}>{service}</option>
                ))}
              </select>
            </label>

            <div className="absolute left-[-9999px] opacity-0" aria-hidden="true">
              <label>
                Website
                <input
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={(e) => setForm({ ...form, website: e.target.value })}
                />
              </label>
            </div>

            <button
              type="submit"
              disabled={status === 'sending'}
              className="inline-flex min-h-[56px] w-full items-center justify-center gap-3 rounded-lg bg-rs-red px-5 text-lg font-black text-white transition-transform hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-70"
            >
              <Send size={20} />
              {status === 'sending' ? 'Sending...' : 'Send My Location'}
            </button>

            {status === 'sent' && (
              <p role="status" aria-live="polite" className="rounded-lg border border-rs-gold/30 bg-rs-gold/10 px-4 py-3 text-sm font-bold text-rs-gold">
                Request received. For fastest response, call the dispatch line now.
              </p>
            )}

            {status === 'error' && (
              <p role="alert" className="rounded-lg border border-rs-red/30 bg-rs-red/10 px-4 py-3 text-sm font-bold text-rs-red">
                Form delivery is not confirmed. Call (346) 446-7304 for immediate help.
              </p>
            )}

            <div className="flex items-start gap-3 rounded-lg border border-white/10 bg-white/[0.03] p-4 text-sm text-rs-white/66">
              <AlertTriangle className="mt-0.5 shrink-0 text-rs-gold" size={18} />
              R7 is roadside help, not emergency medical or police response. Call 911 for dangerous or life-threatening situations.
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  )
}
