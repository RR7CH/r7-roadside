import { Phone } from 'lucide-react'
import { dispatchNumber, dispatchTel } from '../data/brand'
import { coreServicePages, servicePath, specialtyServicePages } from '../data/services'
import LeadForm from '../sections/LeadForm'

export default function ServicesHubPage() {
  return (
    <>
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <nav aria-label="Breadcrumb" className="mb-7 text-sm text-rs-gray">
          <a href="/" className="hover:underline">Home</a> / Services
        </nav>
        <h1 className="text-5xl uppercase leading-none sm:text-7xl">24/7 Mobile Roadside Services</h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-rs-gray">
          Get roadside help at your location in Houston or Humble. Dispatch confirms the quote before sending a technician.
        </p>

        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          {coreServicePages.map((service) => (
            <article key={service.slug} className="liquid-glass flex flex-col rounded-lg border-t-2 border-t-rs-red p-6">
              <h2 className="text-3xl"><a href={servicePath(service)} className="hover:underline">{service.navLabel}</a></h2>
              <p className="mt-3 leading-relaxed text-rs-gray">{service.summary}</p>
              <ul className="mt-4 list-disc space-y-1 pl-5 text-sm text-rs-gray">
                {service.proof.map((point) => <li key={point}>{point}</li>)}
              </ul>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-rs-gray">
                <span className="font-semibold text-rs-white">When to call. </span>{service.intro}
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-4">
                <a href={dispatchTel} className="call-cta gap-2 px-4 text-xl">
                  <Phone size={17} aria-hidden="true" /> Call {dispatchNumber} for a Quote
                </a>
                <a href={servicePath(service)} className="text-sm font-semibold underline underline-offset-4">Service details</a>
              </div>
            </article>
          ))}
        </div>

        <section aria-labelledby="specialty-services" className="mt-12 border-t border-rs-red/45 pt-8">
          <h2 id="specialty-services" className="text-3xl">Specialty Roadside Services</h2>
          <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
            {specialtyServicePages.map((service) => (
              <li key={service.slug}><a href={servicePath(service)} className="text-rs-gray underline underline-offset-4 hover:text-rs-white">{service.navLabel}</a></li>
            ))}
          </ul>
        </section>
      </section>
      <LeadForm />
    </>
  )
}
