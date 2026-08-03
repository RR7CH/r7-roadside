import { Battery, CircleDot, Fuel, Gauge, KeyRound, Phone, Truck, Wrench } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import LeadForm from '../sections/LeadForm'
import { servicePages, servicePath, type ServiceIcon } from '../data/services'

const iconMap: Record<ServiceIcon, LucideIcon> = {
  air: Gauge,
  battery: Battery,
  fuel: Fuel,
  key: KeyRound,
  tire: CircleDot,
  truck: Truck,
  wrench: Wrench,
}

export default function ServicesHubPage() {
  return (
    <>
      <section className="relative overflow-hidden pt-36 lg:pt-44">
        <div className="absolute inset-0 bg-gradient-to-b from-black/44 via-transparent to-[#050505]" />
        <div className="relative mx-auto max-w-7xl px-4 pb-12 pt-10 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-7 text-sm font-bold uppercase tracking-[0.16em] text-rs-white/58">
            <a href="/" className="hover:text-rs-white">Home</a>
            <span className="mx-3 text-rs-red">/</span>
            <span>Services</span>
          </nav>

          <div className="grid gap-10 lg:grid-cols-[0.98fr_0.82fr] lg:items-end">
            <div>
              <h1 className="font-heading text-5xl leading-[0.94] text-rs-white sm:text-7xl lg:text-8xl">
                Roadside Assistance Services
              </h1>
              <p className="mt-7 max-w-3xl text-xl leading-relaxed text-rs-white/82">
                Choose the roadside problem you need help with. R7 serves Houston drivers with tire, battery, lockout,
                fuel, and specialty roadside support day or night.
              </p>
            </div>
            <div className="liquid-glass rounded-xl p-6">
              <p className="text-xs font-black uppercase tracking-[0.18em] text-rs-gold">Fastest help</p>
              <p className="mt-3 text-2xl font-black text-rs-white">Call dispatch if you are stranded now.</p>
              <a
                href="tel:+13464467304"
                className="mt-5 inline-flex min-h-[54px] w-full items-center justify-center gap-3 rounded-lg bg-rs-red px-6 text-base font-black text-white transition-transform hover:-translate-y-0.5"
              >
                <Phone size={20} />
                Call (346) 446-7304
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="relative py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {servicePages.map((service) => {
              const Icon = iconMap[service.icon]
              return (
                <a
                  key={service.slug}
                  href={servicePath(service)}
                  className="group relative overflow-hidden rounded-xl transition-all duration-300 hover:-translate-y-1 liquid-glass liquid-glass-hover"
                >
                  <div className="relative h-44 overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.cardTitle}
                      width="400"
                      height="300"
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/50 to-transparent" />
                    <div className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 backdrop-blur-md">
                      <Icon className="text-rs-red" size={20} />
                    </div>
                  </div>
                  <div className="p-6">
                    <p className="text-xs font-black uppercase tracking-[0.16em] text-rs-gold">{service.price}</p>
                    <h2 className="mt-3 font-heading text-2xl text-film">{service.cardTitle}</h2>
                    <p className="mt-3 text-sm leading-relaxed text-film-silver">{service.summary}</p>
                  </div>
                </a>
              )
            })}
          </div>
        </div>
      </section>

      <LeadForm />
    </>
  )
}
