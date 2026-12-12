export const serviceLinks = [
  { slug: 'mobile-tire-replacement', label: 'Mobile Tire Replacement', aliases: [] },
  { slug: 'mobile-battery', label: 'Mobile Battery Replacement', aliases: ['battery-change'] },
  { slug: 'car-battery-replacement', label: 'Car Battery Replacement', aliases: [] },
  { slug: 'lockout-services', label: 'Lockout Services', aliases: ['lockout-sevices', 'car-unlocking-services'] },
  { slug: 'tire-change', label: 'Tire Change', aliases: ['flat-tire-change'] },
  { slug: 'tire-repair', label: 'Tire Repair', aliases: ['flat-tire-repair'] },
  { slug: 'jump-start', label: 'Jump Start Service', aliases: ['jumpstarts', 'jump-start-service'] },
  { slug: 'heavy-duty-jumpstart', label: 'Heavy Duty Jumpstart', aliases: ['heavy-duty-jump', 'heavy-duty-jump-start'] },
  { slug: 'fuel-delivery', label: 'Fuel Delivery', aliases: ['gas-delivery'] },
  { slug: 'air-delivery-services', label: 'Air Delivery Services', aliases: ['air-delivery'] },
  { slug: 'stripped-lug-nut-removal', label: 'Lug Nut Removal', aliases: ['lug-nut-removal'] },
] as const

const coreSlugs = ['jump-start', 'mobile-battery', 'tire-change', 'tire-repair', 'mobile-tire-replacement', 'stripped-lug-nut-removal', 'lockout-services', 'fuel-delivery'] as const

export const coreServiceLinks = coreSlugs.map((slug) => serviceLinks.find((service) => service.slug === slug)!)

export const infoLinks = [
  { slug: 'about-us', indexable: true },
  { slug: 'faqs', indexable: true },
  { slug: 'service-areas', indexable: true },
  { slug: 'contact', indexable: true },
  { slug: 'plans-pricing', indexable: true },
  { slug: 'jobs', indexable: true },
  { slug: 'insurance-roadside-assistance', indexable: true },
  { slug: 'privacy-policy', indexable: true },
  { slug: 'thank-you', indexable: false },
] as const
