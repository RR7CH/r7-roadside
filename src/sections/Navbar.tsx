import { useState } from 'react'
import { Menu, Phone, X } from 'lucide-react'
import { brandMark, brandName, dispatchNumber, dispatchTel } from '../data/brand'

const links = [
  { label: 'Services', href: '/services' },
  { label: 'Service Areas', href: '/service-areas' },
  { label: 'FAQ', href: '/faqs' },
  { label: 'About', href: '/about-us' },
  { label: 'Contact', href: '/contact' },
]

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-rs-red/45 bg-rs-black">
      <nav aria-label="Main navigation" className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between gap-2 lg:h-24">
          <a href="/" className="flex min-w-0 shrink items-center gap-2" aria-label={`${brandName} home`}>
            <img
              src={brandMark}
              alt=""
              width={480}
              height={269}
              className="h-9 w-auto shrink-0 rounded border border-rs-red/60 bg-rs-dark object-cover shadow-[0_0_14px_rgba(217,27,36,0.55)] sm:h-12"
            />
            <span className="font-heading text-sm font-extrabold uppercase leading-none sm:text-xl">
              R7 Roadside<br className="sm:hidden" /> Assistance
            </span>
          </a>

          <div className="hidden items-center gap-5 lg:flex xl:gap-8">
            {links.map(({ label, href }) => (
              <a key={href} href={href} className="whitespace-nowrap text-sm font-semibold text-rs-white hover:underline">
                {label}
              </a>
            ))}
          </div>

          <div className="flex shrink-0 items-center gap-1 sm:gap-3">
            <a href={dispatchTel} aria-label={`Call Now: ${dispatchNumber}`} className="call-cta gap-1.5 px-2.5 text-base leading-none sm:px-5 sm:text-xl">
              <Phone size={15} aria-hidden="true" />
              <span><span className="block text-xs leading-none sm:inline sm:text-inherit">Call Now: </span>{dispatchNumber}</span>
            </a>
            <button
              type="button"
              className="grid h-11 w-10 place-items-center text-rs-white lg:hidden"
              onClick={() => setMobileOpen((open) => !open)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        <div id="mobile-menu" hidden={!mobileOpen} className="max-h-[calc(100dvh-5rem)] overflow-y-auto border-t border-white/15 py-2 lg:hidden">
          {[...links, { label: 'Book', href: '/book' }, { label: 'Pricing', href: '/plans-pricing' }].map(({ label, href }) => (
            <a key={href} href={href} className="block px-2 py-3 text-sm font-semibold text-rs-white hover:underline">
              {label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  )
}
