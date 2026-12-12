import { dispatchNumber, dispatchTel } from '../data/brand'
import { useRef, useState, type FormEvent } from 'react'
import { AlertCircle, CheckCircle, Send } from 'lucide-react'
import { coreServiceLinks } from '../data/siteLinks'
import { trackBookingError, trackBookingInquiry, trackEvent } from '../utils/analytics'

const serviceOptions = [...coreServiceLinks.map(({ label }) => label), 'Towing', 'Winch Out', 'Other']

const initialForm = {
  fullName: '',
  phoneNumber: '',
  serviceNeeded: '',
  vehicle: '',
  currentLocation: '',
  message: '',
  website: '',
}

type BookingFormState = typeof initialForm
type BookingStatus = 'idle' | 'submitting' | 'success' | 'error'

type BookingFormProps = {
  source: string
  className?: string
  submitLabel?: string
}

const inputClass =
  'w-full rounded-lg border border-white/10 bg-black/40 px-4 py-3 text-rs-white outline-none transition-colors placeholder:text-rs-white/38 focus:border-rs-red focus:ring-2 focus:ring-rs-red/20'

const labelClass = 'mb-2 block text-xs font-black uppercase tracking-[0.16em] text-rs-white/58'

export default function BookingForm({ source, className = '', submitLabel = 'Book R7 Service' }: BookingFormProps) {
  const [form, setForm] = useState<BookingFormState>(initialForm)
  const [status, setStatus] = useState<BookingStatus>('idle')
  const hasTrackedStart = useRef(false)
  const noteId = `${source}-booking-note`

  const updateField = (field: keyof BookingFormState, value: string) => {
    setForm((current) => ({ ...current, [field]: value }))
  }

  const trackFormStart = () => {
    if (hasTrackedStart.current) return
    hasTrackedStart.current = true
    trackEvent('booking_form_started', {
      source,
      page_path: window.location.pathname,
    })
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (form.website) return

    trackEvent('booking_submit_attempt', {
      service: form.serviceNeeded || 'not_selected',
      source,
      page_path: window.location.pathname,
    })

    const webhookUrl = import.meta.env.VITE_ZAPIER_WEBHOOK_URL?.trim() || '/api/lead'
    if (!webhookUrl) {
      setStatus('error')
      trackBookingError(source)
      return
    }

    setStatus('submitting')

    try {
      const response = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: form.fullName,
          phoneNumber: form.phoneNumber,
          serviceNeeded: form.serviceNeeded,
          vehicleYearMakeModel: form.vehicle,
          currentLocation: form.currentLocation,
          message: form.message,
          source,
          destinationSheet: 'R7 Bookings',
          pagePath: window.location.pathname,
          capturedAt: new Date().toISOString(),
        }),
      })

      if (!response.ok) throw new Error('Zapier webhook failed')

      setStatus('success')
      setForm(initialForm)
      trackBookingInquiry(form.serviceNeeded, source)
    } catch {
      setStatus('error')
      trackBookingError(source)
    }
  }

  if (status === 'success') {
    return (
      <div
        role="status"
        aria-live="polite"
        className={`liquid-glass border border-rs-red/30 rounded-xl p-8 text-center ${className}`}
      >
        <CheckCircle className="mx-auto mb-4 text-rs-white" size={48} />
        <h3 className="font-heading text-2xl text-rs-white">Booking Request Received</h3>
        <p className="mx-auto mt-3 max-w-xl text-rs-white/70">
          R7 has your roadside details. For the fastest dispatch confirmation, <a href={dispatchTel} className="underline">call {dispatchNumber}</a>.
        </p>
        <button
          type="button"
          onClick={() => setStatus('idle')}
          className="mt-5 text-sm font-bold text-rs-white underline-offset-4 hover:text-rs-white hover:underline"
        >
          Submit another request
        </button>
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      onFocusCapture={trackFormStart}
      aria-describedby={noteId}
      aria-busy={status === 'submitting'}
      className={`liquid-glass rounded-xl p-6 sm:p-8 ${className}`}
    >
      <div className="space-y-5">
        {status === 'error' && (
          <div
            role="alert"
            className="flex items-start gap-2 rounded-lg border border-rs-red/25 bg-rs-red/10 p-3 text-sm font-bold text-rs-white"
          >
            <AlertCircle className="mt-0.5 shrink-0" size={16} />
            <p>Form delivery is not confirmed. Please <a className="underline" href={dispatchTel}>call {dispatchNumber}</a> for immediate roadside help.</p>
          </div>
        )}

        <p id={noteId} className="rounded-lg border border-white/10 bg-white/[0.03] p-3 text-sm font-bold text-rs-white/68">
          Takes about 30 seconds. R7 uses these details only to contact you about this roadside request.
        </p>

        <div className="grid gap-5 sm:grid-cols-2">
          <label className="block">
            <span className={labelClass}>Full Name *</span>
            <input
              required
              type="text"
              autoComplete="name"
              value={form.fullName}
              onChange={(event) => updateField('fullName', event.target.value)}
              className={inputClass}
              placeholder="Your name"
            />
          </label>

          <label className="block">
            <span className={labelClass}>Phone Number *</span>
            <input
              required
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              value={form.phoneNumber}
              onChange={(event) => updateField('phoneNumber', event.target.value)}
              className={inputClass}
              placeholder="Best callback number"
            />
          </label>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <label className="block">
            <span className={labelClass}>Service Needed *</span>
            <select
              required
              value={form.serviceNeeded}
              onChange={(event) => updateField('serviceNeeded', event.target.value)}
              className={inputClass}
            >
              <option value="">Select service</option>
              {serviceOptions.map((service) => (
                <option key={service} value={service}>
                  {service}
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className={labelClass}>Vehicle Year / Make / Model *</span>
            <input
              required
              type="text"
              value={form.vehicle}
              onChange={(event) => updateField('vehicle', event.target.value)}
              className={inputClass}
              placeholder="2021 Toyota Camry"
            />
          </label>
        </div>

        <label className="block">
          <span className={labelClass}>Current Location *</span>
          <input
            required
            type="text"
            value={form.currentLocation}
            onChange={(event) => updateField('currentLocation', event.target.value)}
            className={inputClass}
            placeholder="Address, cross streets, or nearby landmark"
          />
        </label>

        <label className="block">
          <span className={labelClass}>Message</span>
          <textarea
            rows={4}
            value={form.message}
            onChange={(event) => updateField('message', event.target.value)}
            className={`${inputClass} resize-none`}
            placeholder="Tell us what happened, where the vehicle is parked, or any safety details."
          />
        </label>

        <div className="absolute left-[-9999px] opacity-0" aria-hidden="true">
          <label>
            Website
            <input
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={form.website}
              onChange={(event) => updateField('website', event.target.value)}
            />
          </label>
        </div>

        <button
          type="submit"
          disabled={status === 'submitting'}
          className="inline-flex min-h-[56px] w-full items-center justify-center gap-3 rounded-lg bg-rs-red px-5 text-lg font-black text-white transition-transform hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-70"
        >
          <Send size={20} />
          {status === 'submitting' ? 'Sending...' : submitLabel}
        </button>

        <p className="text-center text-xs leading-relaxed text-rs-white/54">
          For dangerous or life-threatening situations, call 911 first. For the fastest roadside response, <a className="underline" href={dispatchTel}>call {dispatchNumber}</a>.
        </p>
      </div>
    </form>
  )
}
