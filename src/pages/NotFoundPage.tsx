import { Phone } from 'lucide-react'

export default function NotFoundPage() {
  return (
    <section className="relative min-h-[70vh] overflow-hidden pt-36 lg:pt-44">
      <div className="absolute inset-0 bg-gradient-to-b from-black/44 via-transparent to-[#050505]" />
      <div className="relative mx-auto max-w-4xl px-4 pb-20 pt-10 text-center sm:px-6 lg:px-8">
        <h1 className="font-heading text-5xl text-rs-white sm:text-7xl">Page Not Found</h1>
        <p className="mx-auto mt-6 max-w-2xl text-xl leading-relaxed text-rs-white/78">
          The page you requested is not available. Use the service hub or call dispatch if you need roadside help now.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <a
            href="/services"
            className="inline-flex min-h-[56px] items-center justify-center rounded-lg border border-white/18 bg-black/36 px-7 text-lg font-black text-white backdrop-blur-md transition-colors hover:border-rs-gold/60"
          >
            View Services
          </a>
          <a
            href="tel:+13464467304"
            className="inline-flex min-h-[56px] items-center justify-center gap-3 rounded-lg bg-rs-red px-7 text-lg font-black text-white transition-transform hover:-translate-y-0.5"
          >
            <Phone size={20} />
            Call (346) 446-7304
          </a>
        </div>
      </div>
    </section>
  )
}
