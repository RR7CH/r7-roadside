import { dispatchTel } from '../data/brand'
const packages = [
  {
    name: "Emergency Callout",
    price: "$85+",
    subtitle: "fast help now",
    details: "For lockouts, jump starts, fuel delivery, and spare tire changes when you are stuck and need fast dispatch.",
    includes: ["24/7 phone response", "Damage-free lockout help", "Jump starts and fuel runs", "ETA confirmation"],
  },
  {
    name: "Tire & Battery Rescue",
    price: "$160+",
    subtitle: "most requested",
    details: "For drivers who need a new tire installed or a battery delivered and replaced on-site.",
    includes: ["Mobile tire replacement", "Battery delivery/install", "Upfront quote path", "Photo/status updates"],
    featured: true,
  },
  {
    name: "Fleet Priority",
    price: "Custom",
    subtitle: "business support",
    details: "Priority roadside support for small fleets, delivery vehicles, and local operators.",
    includes: ["Priority dispatch", "Service history notes", "Multi-vehicle support", "Monthly billing option"],
  },
]

const monthly = ["Fleet checks", "Priority dispatch", "Review updates", "Service-area campaigns"]

export default function WebsitePackages() {
  return (
    <section id="service-packages" className="relative overflow-hidden bg-gradient-to-b from-rs-black via-[#1f2a33] to-rs-black py-24">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-1.5 bg-[repeating-linear-gradient(90deg,#FACC15_0_48px,transparent_48px_80px)] opacity-70" aria-hidden="true" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="text-film-red text-sm font-semibold uppercase tracking-[0.3em]">Pricing path</span>
          <h2 className="font-heading text-4xl sm:text-6xl mt-3 mb-4 text-film">QUOTE BEFORE DISPATCH</h2>
          <p className="text-film-silver max-w-2xl mx-auto">
            The exact price depends on location, vehicle, and service. R7 confirms the service path before sending help.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {packages.map((plan) => (
            <article
              key={plan.name}
              className={`liquid-glass liquid-glass-hover rounded-2xl p-7 border ${plan.featured ? "border-rs-gold/70 shadow-[0_0_30px_rgba(250,204,21,0.18)]" : "border-white/10"}`}
            >
              {plan.featured && (
                <span className="inline-block mb-5 rounded-full bg-rs-red/20 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-rs-white">
                  Most requested
                </span>
              )}
              <p className="text-rs-white text-xs font-bold uppercase tracking-[0.22em]">{plan.subtitle}</p>
              <h3 className="font-heading text-3xl text-rs-white mt-3">{plan.name}</h3>
              <div className="font-heading text-5xl text-film-red mt-4">{plan.price}</div>
              <p className="text-film-silver text-sm leading-relaxed mt-4">{plan.details}</p>
              <ul className="mt-7 space-y-3">
                {plan.includes.map((item) => (
                  <li key={item} className="flex gap-3 text-sm text-rs-white/85">
                    <span className="text-rs-gold">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="mt-8 rounded-2xl liquid-glass p-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-rs-white text-xs font-bold uppercase tracking-[0.22em]">For repeat customers</p>
            <p className="text-film-silver mt-2">Priority support and service records for families, rideshare drivers, and small fleets.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            {monthly.map((item) => (
              <span key={item} className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-bold text-rs-white">
                {item}
              </span>
            ))}
          </div>
          <a href={dispatchTel} className="call-cta gap-2 px-5 text-xl">
            Call dispatch
          </a>
        </div>
      </div>
    </section>
  )
}
