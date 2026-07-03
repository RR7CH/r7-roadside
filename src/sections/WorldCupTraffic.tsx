import { Clock, MapPin, Navigation, Phone, ShieldCheck } from 'lucide-react'

const zones = ['NRG Stadium', 'Downtown', 'IAH Airport', 'Hobby Airport', 'Galleria', 'Midtown', 'I-10', '610 Loop']

const steps = [
  { title: 'Call or send your location', detail: 'Tell us where you are and what happened.' },
  { title: 'Get the quote before dispatch', detail: 'We confirm service, ETA, and price path first.' },
  { title: 'Tech comes to your vehicle', detail: 'Tire, battery, lockout, fuel, and light roadside help.' },
]

export default function WorldCupTraffic() {
  return (
    <section id="world-cup" className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-stretch">
          <div className="rounded-xl border border-rs-red/24 bg-[#080808]/78 p-7 backdrop-blur-xl sm:p-9">
            <p className="text-xs font-black uppercase tracking-[0.24em] text-rs-red">Houston traffic plan</p>
            <h2 className="mt-4 font-heading text-4xl leading-none text-rs-white sm:text-6xl">
              WORLD CUP TRAFFIC IS COMING.
              <span className="block text-film-warm">SAVE R7 NOW.</span>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-rs-white/72">
              Houston will be packed with visitors, rideshare demand, stadium traffic, airport pickups, and late-night drives.
              R7 should be saved in your phone before the flat, lockout, or dead battery happens.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a href="tel:+13464467304" className="inline-flex min-h-[54px] items-center justify-center gap-3 rounded-lg bg-rs-red px-6 font-black text-white">
                <Phone size={20} />
                Call R7
              </a>
              <a href="#service-packages" className="inline-flex min-h-[54px] items-center justify-center rounded-lg border border-white/16 bg-white/[0.04] px-6 font-black text-white">
                See Pricing
              </a>
            </div>
          </div>

          <div className="rounded-xl border border-white/10 bg-black/54 p-6 backdrop-blur-md sm:p-8">
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-lg border border-white/10 bg-white/[0.04] p-5">
                <Clock className="mb-4 text-rs-gold" size={24} />
                <p className="font-heading text-2xl text-rs-white">24/7</p>
                <p className="mt-1 text-sm text-rs-white/62">late-night roadside help</p>
              </div>
              <div className="rounded-lg border border-white/10 bg-white/[0.04] p-5">
                <Navigation className="mb-4 text-rs-gold" size={24} />
                <p className="font-heading text-2xl text-rs-white">Local</p>
                <p className="mt-1 text-sm text-rs-white/62">Houston dispatch flow</p>
              </div>
              <div className="rounded-lg border border-white/10 bg-white/[0.04] p-5">
                <ShieldCheck className="mb-4 text-rs-gold" size={24} />
                <p className="font-heading text-2xl text-rs-white">Quote</p>
                <p className="mt-1 text-sm text-rs-white/62">confirm before service</p>
              </div>
            </div>

            <div className="mt-7">
              <div className="mb-4 flex items-center gap-2 text-sm font-black uppercase tracking-[0.18em] text-rs-white/64">
                <MapPin size={17} className="text-rs-red" />
                High-traffic Houston zones
              </div>
              <div className="flex flex-wrap gap-2">
                {zones.map((zone) => (
                  <span key={zone} className="rounded-lg border border-rs-gold/18 bg-rs-gold/10 px-3 py-2 text-sm font-bold text-rs-white/84">
                    {zone}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8 grid gap-3">
              {steps.map((step, index) => (
                <div key={step.title} className="flex gap-4 rounded-lg border border-white/10 bg-black/28 p-4">
                  <div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-rs-red text-sm font-black text-white">{index + 1}</div>
                  <div>
                    <h3 className="font-black text-rs-white">{step.title}</h3>
                    <p className="mt-1 text-sm text-rs-white/62">{step.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
