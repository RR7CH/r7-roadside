import { dispatchNumber, dispatchSms, dispatchTel } from '../data/brand'
import { Phone } from 'lucide-react'
import { getInfoPageBySlug } from '../data/infoPages'
import LeadForm from '../sections/LeadForm'

type InfoPageProps = {
  slug: string
}

export default function InfoPage({ slug }: InfoPageProps) {
  const page = getInfoPageBySlug(slug)!
  return (
    <>
      <section className="relative overflow-hidden pt-2 lg:pt-6">
        <div className="absolute inset-0 bg-gradient-to-b from-black/44 via-transparent to-rs-black" />
        <div className="relative mx-auto max-w-7xl px-4 pb-12 pt-10 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-7 text-sm font-bold uppercase tracking-[0.16em] text-rs-white/58">
            <a href="/" className="hover:text-rs-white">Home</a>
            <span className="mx-3 text-rs-white">/</span>
            <span>{page.navLabel}</span>
          </nav>

          <div className="grid gap-10 lg:grid-cols-[1fr_0.72fr] lg:items-end">
            <div>
              <h1 className="font-heading text-5xl leading-[0.94] text-rs-white sm:text-7xl lg:text-8xl">
                {page.h1}
              </h1>
              <p className="mt-7 max-w-3xl text-xl leading-relaxed text-rs-white/82">{page.summary}</p>
            </div>
            <div className="liquid-glass rounded-xl p-6">
              <p className="text-xs font-black uppercase tracking-[0.18em] text-rs-white">Need roadside help now?</p>
              <p className="mt-3 text-2xl font-black text-rs-white">{slug === 'service-areas' ? 'Call with your cross streets or nearest exit for an ETA and quote.' : 'Call dispatch for the fastest response.'}</p>
              <a
                href={dispatchTel}
                className="call-cta gap-2 px-5 text-xl"
              >
                <Phone size={20} />
                Call {dispatchNumber}
              </a>
              {slug === 'contact' && (
                <a href={dispatchSms} className="secondary-cta ml-3 px-4 text-sm">Text Dispatch</a>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="relative py-16">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          {page.sections.map((section) => (
            <article key={section.title} className="liquid-glass rounded-xl p-7">
              <h2 className="font-heading text-4xl text-film">{section.title}</h2>
              <p className="mt-5 text-lg leading-relaxed text-film-silver">{section.body}</p>
              {section.bullets && (
                <ul className="mt-6 grid gap-3">
                  {section.bullets.map((bullet) => (
                    <li key={bullet} className="rounded-lg border border-white/10 bg-black/24 px-4 py-3 text-rs-white/78">
                      {bullet}
                    </li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>
      </section>

      {page.faqs && (
        <section className="relative py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-heading text-4xl text-film sm:text-5xl">Answers</h2>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              {page.faqs.map((faq) => (
                <details key={faq.question} className="liquid-glass rounded-xl p-6">
                  <summary className="cursor-pointer text-lg font-bold text-rs-white">{faq.question}</summary>
                  <p className="mt-3 leading-relaxed text-rs-white/70">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}

      {page.includeLeadForm && <LeadForm />}
    </>
  )
}
