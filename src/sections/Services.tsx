import { ArrowRight } from 'lucide-react'
import { coreServicePages, servicePath } from '../data/services'

export default function Services() {
  return (
    <section
      id="services"
      className="relative overflow-hidden bg-gradient-to-b from-[#3a1215] via-rs-dark to-rs-black py-16 lg:py-24"
    >
      {/* Road stripe accent */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-1.5 bg-[repeating-linear-gradient(90deg,#FACC15_0_48px,transparent_48px_80px)] opacity-80"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-32 top-10 h-96 w-96 rounded-full bg-rs-red/25 blur-3xl"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl uppercase sm:text-6xl">24/7 Roadside Services</h2>
        <div className="mt-3 h-1 w-24 rounded bg-rs-gold" aria-hidden="true" />
        <p className="mt-4 max-w-2xl leading-relaxed text-rs-gray">
          Mobile tire, battery, lockout, and fuel help across Houston, Humble, and nearby highways.
        </p>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {coreServicePages.map((service) => (
            <a
              key={service.slug}
              href={servicePath(service)}
              className="group flex flex-col overflow-hidden rounded-xl border border-white/10 bg-rs-dark/90 shadow-[0_10px_30px_rgba(0,0,0,0.35)] transition-all hover:-translate-y-1 hover:border-rs-red/60 hover:shadow-[0_14px_36px_rgba(217,27,36,0.35)]"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={service.image}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-rs-dark via-transparent to-transparent" aria-hidden="true" />
                <div className="absolute inset-x-0 bottom-0 h-1 bg-rs-red" aria-hidden="true" />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-2xl">{service.navLabel}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-rs-gray">{service.summary}</p>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-rs-gold group-hover:underline">
                  Service details <ArrowRight size={15} aria-hidden="true" />
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
