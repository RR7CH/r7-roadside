import { dispatchNumber, dispatchTel } from '../data/brand'
import { Clock, MapPin, Moon, Phone, ShieldCheck, Zap } from 'lucide-react'
import BookingForm from '../components/BookingForm'

const bookingProof = [
  { label: 'Open 24/7', detail: 'Roadside help day or night', icon: Clock },
  { label: 'Houston local', detail: 'Serving Greater Houston', icon: MapPin },
  { label: 'Quote first', detail: 'Dispatch confirms details', icon: ShieldCheck },
]

const trustItems = [
  { label: 'Fast Response', icon: Zap },
  { label: 'Licensed & Insured', icon: ShieldCheck },
  { label: '24/7 Available', icon: Moon },
]

const bookingPageSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': 'https://www.r7roadside.com/book#webpage',
      url: 'https://www.r7roadside.com/book',
      name: 'Book R7 Roadside Assistance',
      description: 'Book R7 Roadside Assistance online for 24/7 emergency roadside assistance in Houston, TX.',
      isPartOf: {
        '@id': 'https://www.r7roadside.com/#website',
      },
      about: {
        '@id': 'https://www.r7roadside.com/#business',
      },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': 'https://www.r7roadside.com/book#breadcrumb',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: 'https://www.r7roadside.com',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Book',
          item: 'https://www.r7roadside.com/book',
        },
      ],
    },
  ],
}

export default function BookingPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(bookingPageSchema) }}
      />
      <section className="relative overflow-hidden pt-2 lg:pt-6">
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/18 to-rs-black" />
        <div className="relative mx-auto grid max-w-7xl gap-8 px-4 pb-14 pt-8 sm:px-6 lg:grid-cols-[0.78fr_1fr] lg:px-8">
          <div className="lg:pt-10">
            <nav aria-label="Breadcrumb" className="mb-7 text-sm font-bold uppercase tracking-[0.16em] text-rs-white/58">
              <a href="/" className="hover:text-rs-white">Home</a>
              <span className="mx-3 text-rs-white">/</span>
              <span>Book</span>
            </nav>

            <p className="text-xs font-black uppercase tracking-[0.24em] text-rs-white">Online roadside booking</p>
            <h1 className="mt-4 font-heading text-5xl leading-[0.94] text-rs-white sm:text-7xl">
              Book R7 Roadside Assistance
            </h1>
            <p className="mt-6 max-w-2xl text-xl font-bold leading-relaxed text-rs-white/82">
              24/7 roadside assistance — we come to you
            </p>
            <p className="mt-4 max-w-2xl leading-relaxed text-rs-white/64">
              Send your service details, vehicle, and exact location. R7 will confirm availability, quote, and next
              steps before dispatch.
            </p>

            <div className="mt-8 hidden gap-3 lg:grid">
              {bookingProof.map((item) => (
                <div key={item.label} className="rounded-lg border border-white/10 bg-black/32 p-4 backdrop-blur-md">
                  <item.icon className="mb-3 text-rs-white" size={22} />
                  <div className="text-sm font-black uppercase tracking-[0.14em] text-rs-white">{item.label}</div>
                  <div className="mt-1 text-sm text-rs-white/62">{item.detail}</div>
                </div>
              ))}
            </div>

            <div className="hidden lg:block">
              <a
                href={dispatchTel}
                className="call-cta gap-2 px-5 text-xl"
              >
                <Phone size={20} />
                Call {dispatchNumber}
              </a>
            </div>
          </div>

          <div className="lg:pt-10">
            <div className="mb-5">
              <p className="text-xs font-black uppercase tracking-[0.22em] text-rs-white">Emergency dispatch</p>
              <h2 className="mt-2 font-heading text-3xl leading-tight text-rs-white sm:text-4xl">
                Request roadside service
              </h2>
            </div>

            <div className="mb-5 grid gap-3 sm:grid-cols-3">
              {trustItems.map((item) => (
                <div
                  key={item.label}
                  className="flex min-h-[68px] items-center justify-center gap-2 rounded-lg border border-rs-red/20 bg-rs-black/60 px-3 text-center text-sm font-black text-rs-white"
                >
                  <item.icon className="shrink-0 text-rs-white" size={18} />
                  {item.label}
                </div>
              ))}
            </div>

            <BookingForm source="r7-roadside-book-page" submitLabel="Dispatch Help Now →" />

            <p className="mt-4 text-center text-sm font-bold text-rs-white/68">
              Prefer to call?{' '}
              <a href={dispatchTel} className="font-heading text-xl font-extrabold text-rs-gold hover:underline">
                {dispatchNumber}
              </a>
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-3 lg:hidden">
            {bookingProof.map((item) => (
              <div key={item.label} className="rounded-lg border border-white/10 bg-black/32 p-4 backdrop-blur-md">
                <item.icon className="mb-3 text-rs-white" size={22} />
                <div className="text-sm font-black uppercase tracking-[0.14em] text-rs-white">{item.label}</div>
                <div className="mt-1 text-sm text-rs-white/62">{item.detail}</div>
              </div>
            ))}

            <a
              href={dispatchTel}
              className="call-cta gap-2 px-5 text-xl"
            >
              <Phone size={20} />
              Call {dispatchNumber}
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
