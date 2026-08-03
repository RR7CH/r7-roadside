import { Battery, CircleDot, Fuel, Gauge, KeyRound, Phone, Truck, Wrench } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import LeadForm from '../sections/LeadForm'
import { servicePages, servicePath, type ServiceIcon, type ServicePage } from '../data/services'

const iconMap: Record<ServiceIcon, LucideIcon> = {
  air: Gauge,
  battery: Battery,
  fuel: Fuel,
  key: KeyRound,
  tire: CircleDot,
  truck: Truck,
  wrench: Wrench,
}

type ServiceDetailPageProps = {
  slug: string
}

export default function ServiceDetailPage({ slug }: ServiceDetailPageProps) {
  const service = servicePages.find((item) => item.slug === slug) as ServicePage
  const Icon = iconMap[service.icon]
  const related = service.relatedSlugs
    .map((slug) => servicePages.find((item) => item.slug === slug))
    .filter((item): item is ServicePage => Boolean(item))

  return (
    <>
      <section className="relative overflow-hidden pt-36 lg:pt-44">
        <div className="absolute inset-0 bg-gradient-to-b from-black/42 via-transparent to-[#050505]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 pb-20 pt-10 sm:px-6 lg:grid-cols-[1.02fr_0.82fr] lg:px-8">
          <div>
            <nav aria-label="Breadcrumb" className="mb-7 text-sm font-bold uppercase tracking-[0.16em] text-rs-white/58">
              <a href="/" className="hover:text-rs-white">Home</a>
              <span className="mx-3 text-rs-red">/</span>
              <a href="/services" className="hover:text-rs-white">Services</a>
            </nav>

            <div className="mb-6 inline-flex items-center gap-3 rounded-lg border border-rs-red/30 bg-rs-red/14 px-4 py-3 text-sm font-black uppercase tracking-[0.16em] text-rs-white">
              <Icon size={18} className="text-rs-gold" />
              {service.navLabel}
            </div>

            <h1 className="font-heading text-5xl leading-[0.94] text-rs-white sm:text-7xl lg:text-8xl">
              {service.h1}
            </h1>
            <p className="mt-7 max-w-3xl text-xl leading-relaxed text-rs-white/82">{service.summary}</p>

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
          </div>

          <div className="overflow-hidden rounded-xl border border-white/12 bg-[#080808]/82 shadow-[0_28px_90px_rgba(0,0,0,0.48)] backdrop-blur-xl">
            <div className="relative h-72 overflow-hidden sm:h-96">
              <img
                src={service.image}
                alt={service.cardTitle}
                width="400"
                height="300"
                decoding="async"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/28 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 rounded-lg border border-rs-gold/25 bg-black/68 p-5 backdrop-blur-md">
                <p className="text-xs font-black uppercase tracking-[0.18em] text-rs-gold">Typical starting point</p>
                <p className="mt-2 text-2xl font-black text-rs-white">{service.price}</p>
              </div>
            </div>
            <div className="grid gap-3 p-5 sm:grid-cols-3">
              {service.proof.map((item) => (
                <div key={item} className="rounded-lg border border-white/10 bg-white/[0.03] p-4 text-sm font-bold text-rs-white/76">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="relative py-16">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[0.92fr_1.08fr] lg:px-8">
          <div className="liquid-glass rounded-xl p-7">
            <h2 className="font-heading text-4xl text-film">WHEN TO CALL R7</h2>
            <p className="mt-5 text-lg leading-relaxed text-film-silver">{service.intro}</p>
          </div>

          <div className="liquid-glass rounded-xl p-7">
            <h2 className="font-heading text-4xl text-film">WHAT HAPPENS NEXT</h2>
            <ol className="mt-6 grid gap-4">
              {service.steps.map((step, index) => (
                <li key={step} className="flex gap-4 rounded-lg border border-white/10 bg-black/24 p-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-rs-red text-sm font-black text-white">
                    {index + 1}
                  </span>
                  <span className="text-rs-white/78">{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="relative py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-heading text-4xl text-film sm:text-5xl">COMMON QUESTIONS</h2>
              <p className="mt-3 max-w-2xl text-film-silver">Answers specific to this roadside service.</p>
            </div>
            <a href="/faqs" className="text-sm font-black uppercase tracking-[0.16em] text-rs-gold hover:text-rs-white">
              View all FAQ's
            </a>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {service.faqs.map((faq) => (
              <article key={faq.question} className="liquid-glass rounded-xl p-6">
                <h3 className="text-lg font-black text-rs-white">{faq.question}</h3>
                <p className="mt-3 leading-relaxed text-rs-white/70">{faq.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-4xl text-film sm:text-5xl">RELATED ROADSIDE SERVICES</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {related.map((item) => (
              <a key={item.slug} href={servicePath(item)} className="group liquid-glass liquid-glass-hover rounded-xl p-6 transition-transform hover:-translate-y-1">
                <p className="text-xs font-black uppercase tracking-[0.16em] text-rs-gold">{item.price}</p>
                <h3 className="mt-3 font-heading text-2xl text-film">{item.cardTitle}</h3>
                <p className="mt-3 text-sm leading-relaxed text-film-silver">{item.summary}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      <LeadForm />
    </>
  )
}
