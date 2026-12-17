import { ArrowUp, Facebook, Instagram, Mail, Phone, Star } from 'lucide-react'
import { brandMark, brandName, dispatchNumber, dispatchTel } from '../data/brand'
import { coreServiceLinks } from '../data/siteLinks'

const quickLinks = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'Service Areas', href: '/service-areas' },
  { label: 'FAQ', href: '/faqs' },
  { label: 'Contact', href: '/contact' },
  { label: 'About', href: '/about-us' },
  { label: 'Book', href: '/book' },
  { label: 'Pricing', href: '/plans-pricing' },
  { label: 'Reviews', href: '/#reviews' },
]

export default function Footer() {
  return (
    <footer className="site-footer border-t-2 border-rs-red bg-rs-black pt-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <a href="/" className="mb-4 inline-flex items-center gap-3 font-heading text-xl font-extrabold">
              <img src={brandMark} alt="" width={480} height={269} loading="lazy" className="h-12 w-auto rounded border border-rs-red/60 bg-rs-dark object-cover shadow-[0_0_14px_rgba(217,27,36,0.55)]" />
              {brandName}
            </a>
            <p className="text-sm leading-relaxed text-rs-gray">
              24/7 mobile roadside assistance in Houston, Humble, and along surrounding highways.
            </p>
          </div>

          <div>
            <h2 className="mb-4 text-xl">Services</h2>
            <ul className="space-y-2 text-sm text-rs-gray">
              {coreServiceLinks.map(({ slug, label }) => (
                <li key={slug}><a href={`/${slug}`} className="hover:text-rs-white hover:underline">{label}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="mb-4 text-xl">Quick Links</h2>
            <ul className="space-y-2 text-sm text-rs-gray">
              {quickLinks.map(({ label, href }) => (
                <li key={href}><a href={href} className="hover:text-rs-white hover:underline">{label}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="mb-4 text-xl">24/7 Dispatch</h2>
            <a href={dispatchTel} className="call-cta gap-2 px-4 text-xl">
              <Phone size={17} aria-hidden="true" /> {dispatchNumber}
            </a>
            <a href="mailto:dispatch@r7roadside.com" className="mt-4 flex items-center gap-2 break-all text-sm text-rs-gray hover:text-rs-white">
              <Mail size={15} className="shrink-0" aria-hidden="true" /> dispatch@r7roadside.com
            </a>
            <a href="/" className="mt-3 inline-block text-sm text-rs-gray hover:underline">www.r7roadside.com</a>
            <div className="mt-4 flex gap-2">
              <a href="https://instagram.com/r7roadside" target="_blank" rel="noopener noreferrer" aria-label={`${brandName} on Instagram`} className="liquid-glass grid h-9 w-9 place-items-center rounded-lg"><Instagram size={16} /></a>
              <a href="https://facebook.com/r7roadside" target="_blank" rel="noopener noreferrer" aria-label={`${brandName} on Facebook`} className="liquid-glass grid h-9 w-9 place-items-center rounded-lg"><Facebook size={16} /></a>
              <a href="https://g.page/r/Cd5vL8kGv5ZREBM/review" target="_blank" rel="noopener noreferrer" aria-label="Leave a Google review" className="liquid-glass grid h-9 w-9 place-items-center rounded-lg"><Star size={16} /></a>
            </div>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-rs-gray">
          <p>© 2026 {brandName}. All rights reserved. Trained professionals and insured.</p>
          <div className="flex flex-wrap items-center gap-4">
            <a href="/jobs" className="hover:underline">Jobs</a>
            <a href="/insurance-roadside-assistance" className="hover:underline">Insurance Help</a>
            <a href="/privacy-policy" className="hover:underline">Privacy</a>
            <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="inline-flex items-center gap-1 hover:underline">
              Back to top <ArrowUp size={14} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
