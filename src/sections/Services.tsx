import { ArrowRight, BatteryCharging, Car, Cog, Disc, Fuel, Lock, Wrench, Zap, type LucideIcon } from 'lucide-react'
import { coreServicePages, servicePath } from '../data/services'

// Same icon set as R7's printed service card, so the site and the card match.
const serviceIcons: Record<string, LucideIcon> = {
  'jump-start': Zap,
  'mobile-battery': BatteryCharging,
  'tire-change': Disc,
  'tire-repair': Wrench,
  'mobile-tire-replacement': Car,
  'stripped-lug-nut-removal': Cog,
  'lockout-services': Lock,
  'fuel-delivery': Fuel,
}

export default function Services() {
  return (
    <section id="services" className="py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl uppercase sm:text-6xl">24/7 Roadside Services</h2>
        <p className="mt-3 max-w-2xl leading-relaxed text-rs-gray">
          Mobile tire, battery, lockout, and fuel help across Houston, Humble, and nearby highways.
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {coreServicePages.map((service) => {
            const Icon = serviceIcons[service.slug] ?? Wrench
            return (
            <a key={service.slug} href={servicePath(service)} className="liquid-glass liquid-glass-hover group flex flex-col rounded-lg border-t-2 border-t-rs-red p-5">
              <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-full border-2 border-rs-red bg-rs-black text-rs-white shadow-[0_0_18px_rgba(217,27,36,0.35)]">
                <Icon size={22} aria-hidden="true" />
              </span>
              <h3 className="text-2xl text-rs-gold">{service.navLabel}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-rs-gray">{service.summary}</p>
              <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold group-hover:underline">
                Service details <ArrowRight size={15} aria-hidden="true" />
              </span>
            </a>
            )
          })}
        </div>
      </div>
    </section>
  )
}
