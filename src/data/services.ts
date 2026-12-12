import { coreServiceLinks } from './siteLinks'

export type ServiceIcon = 'air' | 'battery' | 'fuel' | 'key' | 'tire' | 'truck' | 'wrench'

export type ServicePage = {
  slug: string
  aliases?: string[]
  navLabel: string
  cardTitle: string
  sitelinkText: string
  sitelinkDescription1: string
  sitelinkDescription2: string
  metaTitle: string
  metaDescription: string
  h1: string
  summary: string
  intro: string
  price: string
  image: string
  icon: ServiceIcon
  proof: string[]
  steps: string[]
  faqs: { question: string; answer: string }[]
  relatedSlugs: string[]
}

export const servicePages: ServicePage[] = [
  {
    slug: 'mobile-tire-replacement',
    navLabel: 'Mobile Tire Replacement',
    cardTitle: 'MOBILE TIRE REPLACEMENT',
    sitelinkText: 'Mobile Tire',
    sitelinkDescription1: 'New or used tire delivered',
    sitelinkDescription2: 'Roadside installation 24/7',
    metaTitle: 'Mobile Tire Replacement Houston | R7 Roadside Assistance',
    metaDescription:
      'Mobile tire replacement in Houston. R7 can source a new or used tire and install it at your roadside, home, or work location.',
    h1: 'Mobile Tire Replacement in Houston',
    summary:
      "No spare tire? R7 can help source a new or used tire and install it where you are, whether you are roadside, at home, or at work.",
    intro:
      'Mobile tire replacement is for drivers who have a blowout, damaged tire, or no usable spare. Call with your tire size and location so dispatch can confirm availability, price, and timing before sending help.',
    price: 'Starting at $160 plus tire cost',
    image: '/service-tire-replacement.webp',
    icon: 'tire',
    proof: ['New and used tire options', 'Home, office, and roadside service', 'Quote confirmed before dispatch'],
    steps: ['Call or send your tire size', 'Dispatch confirms availability and quote', 'A technician installs the replacement tire', 'You get back on the road with receipt details'],
    faqs: [
      {
        question: 'Do I need to know my tire size?',
        answer:
          'It helps. The tire size is printed on the tire sidewall. If you cannot read it safely, call and dispatch can help you find it.',
      },
      {
        question: 'Do you install tires at my house?',
        answer: 'Yes. R7 can serve home, office, and roadside locations in Houston and nearby service areas.',
      },
    ],
    relatedSlugs: ['tire-change', 'tire-repair', 'stripped-lug-nut-removal'],
  },
  {
    slug: 'mobile-battery',
    aliases: ['battery-change'],
    navLabel: 'Mobile Battery Replacement',
    cardTitle: 'MOBILE BATTERY REPLACEMENT',
    sitelinkText: 'Mobile Battery',
    sitelinkDescription1: 'Battery delivered to you',
    sitelinkDescription2: 'Install at home or roadside',
    metaTitle: 'Houston Mobile Battery Service | R7 Roadside Assistance',
    metaDescription:
      'Mobile battery delivery and installation in Houston. R7 brings battery help to your home, office, or roadside location with 24/7 dispatch.',
    h1: 'Mobile Battery Replacement in Houston',
    summary:
      'If your car will not start and a jump is not enough, R7 can deliver and install a replacement battery at your location.',
    intro:
      'Battery problems can stop your day fast. R7 helps confirm whether you need a jump start, battery installation, or replacement battery before sending the right roadside help.',
    price: 'Starting at $189.99',
    image: '/service-battery.webp',
    icon: 'battery',
    proof: ['Battery options by vehicle need', 'Installation at your location', 'Available day or night'],
    steps: ['Share your vehicle year, make, and model', 'Dispatch checks battery options', 'A technician installs the battery', 'The old battery and starting system are checked before departure'],
    faqs: [
      {
        question: 'Can you install a battery I already bought?',
        answer: 'Yes. If you already have the battery, R7 can quote the removal and installation service.',
      },
      {
        question: 'How do I know if I need a jump or a battery?',
        answer:
          'If the vehicle starts after a jump but will not hold charge, replacement may be needed. Dispatch can help choose the right service.',
      },
    ],
    relatedSlugs: ['car-battery-replacement', 'jump-start', 'heavy-duty-jumpstart'],
  },
  {
    slug: 'car-battery-replacement',
    navLabel: 'Car Battery Replacement',
    cardTitle: 'CAR BATTERY REPLACEMENT',
    sitelinkText: 'Car Battery',
    sitelinkDescription1: 'Replace dead car batteries',
    sitelinkDescription2: 'Delivered and installed',
    metaTitle: 'Car Battery Replacement Houston | R7 Roadside Assistance',
    metaDescription:
      'Car battery replacement service in Houston. R7 helps with dead batteries, battery delivery, and installation at your location.',
    h1: 'Car Battery Replacement Service',
    summary:
      'When a dead battery needs more than a jump start, R7 can help replace it without making you tow the car to a shop.',
    intro:
      'This page is for drivers searching specifically for car battery replacement. R7 can bring battery service to roadside, home, and office locations and confirm your quote before dispatch.',
    price: 'Battery cost plus installation',
    image: '/service-battery.webp',
    icon: 'battery',
    proof: ['Vehicle-specific battery guidance', 'Roadside and driveway service', 'Install-only options available'],
    steps: ['Confirm your vehicle information', 'Choose battery or install-only service', 'Technician completes removal and installation', 'Start test is completed before the job is closed'],
    faqs: [
      {
        question: 'Is this different from mobile battery service?',
        answer:
          'It is the same core help with a different search intent. This page is focused on replacement after the battery has failed.',
      },
      {
        question: 'Can you replace batteries after hours?',
        answer: 'R7 operates 24/7, though final availability depends on battery access and dispatch coverage.',
      },
    ],
    relatedSlugs: ['mobile-battery', 'jump-start', 'fuel-delivery'],
  },
  {
    slug: 'lockout-services',
    aliases: ['lockout-sevices', 'car-unlocking-services'],
    navLabel: 'Lockout Services',
    cardTitle: 'LOCKOUT SERVICES',
    sitelinkText: 'Car Lockout',
    sitelinkDescription1: 'Locked keys in your car',
    sitelinkDescription2: 'Damage-free roadside help',
    metaTitle: 'Houston Vehicle Lockout Services | R7 Roadside Assistance',
    metaDescription:
      'Car lockout service in Houston from R7 provides fast, damage-conscious vehicle unlocking day or night. Call 24/7 for roadside dispatch.',
    h1: 'Lockout Services in Houston',
    summary:
      'Keys locked inside the vehicle? R7 provides vehicle unlocking service with damage-conscious procedures and fast local dispatch.',
    intro:
      'Lockout calls need speed and care. R7 helps drivers regain access without forcing the door or creating unnecessary damage.',
    price: '$75 to $150',
    image: '/service-unlock.jpg',
    icon: 'key',
    proof: ['Damage-conscious unlock methods', 'Fast quote before dispatch', 'Service for most passenger vehicles'],
    steps: ['Call with your vehicle and location', 'Confirm access and price range', 'Technician arrives with unlock tools', 'You inspect the vehicle before closing the service'],
    faqs: [
      {
        question: 'Will unlocking damage my car?',
        answer:
          'R7 uses roadside unlock tools and careful procedures. If a vehicle has unusual locks or access issues, dispatch will discuss options first.',
      },
      {
        question: 'Can you unlock cars at night?',
        answer: 'Yes. Vehicle lockout service is available 24/7 when dispatch coverage is available.',
      },
    ],
    relatedSlugs: ['fuel-delivery', 'jump-start', 'tire-change'],
  },
  {
    slug: 'tire-change',
    aliases: ['flat-tire-change'],
    navLabel: 'Tire Change',
    cardTitle: 'TIRE CHANGE',
    sitelinkText: 'Tire Change',
    sitelinkDescription1: 'Spare tire installed fast',
    sitelinkDescription2: 'Flat tire roadside service',
    metaTitle: 'Houston Flat Tire Change Service | R7 Roadside Assistance',
    metaDescription:
      'Flat tire change service in Houston. R7 installs your spare tire and helps get you moving again when you have a usable spare.',
    h1: 'Tire Change in Houston',
    summary:
      'If you have a usable spare tire, R7 can come to your location and install it so you do not have to handle the roadside risk yourself.',
    intro:
      'A spare-tire change is the right call when the vehicle has a good spare, the wheel can be removed, and the lug nuts are not stripped or locked without a key.',
    price: '$75 to $100',
    image: '/service-tire-changes.jpg',
    icon: 'tire',
    proof: ['Spare tire installation', 'Roadside safety support', 'Fast dispatch for flat tires'],
    steps: ['Confirm you have a spare', 'Share your location and vehicle type', 'Technician removes the flat and installs the spare', 'You get speed and distance guidance for the spare'],
    faqs: [
      {
        question: 'How fast can I drive on a spare tire?',
        answer:
          'Most temporary spares are limited to about 50 mph. Check the tire sidewall or vehicle manual and drive cautiously.',
      },
      {
        question: 'What if I do not have a spare?',
        answer:
          'Use the mobile tire replacement service instead. R7 can help source and install a tire when available.',
      },
    ],
    relatedSlugs: ['mobile-tire-replacement', 'tire-repair', 'stripped-lug-nut-removal'],
  },
  {
    slug: 'tire-repair',
    aliases: ['flat-tire-repair'],
    navLabel: 'Tire Repair',
    cardTitle: 'TIRE REPAIR',
    sitelinkText: 'Tire Repair',
    sitelinkDescription1: 'Nail and plug repair help',
    sitelinkDescription2: 'Roadside tire assistance',
    metaTitle: 'Houston Roadside Tire Repair | R7 Roadside Assistance',
    metaDescription:
      'Roadside tire repair in Houston for eligible punctures. R7 can help with plug service, spare install, or replacement options.',
    h1: 'Roadside Tire Repair in Houston',
    summary:
      'Got a nail or slow leak? R7 can help with eligible tire repair and guide you to a safer option when replacement is the better call.',
    intro:
      'Not every tire can be repaired safely. R7 can inspect the issue on site and help with plug service, spare installation, or mobile replacement when needed.',
    price: '$100 to $125',
    image: '/service-tire-change.jpg',
    icon: 'tire',
    proof: ['Eligible puncture repair', 'Spare or replacement backup options', 'Clear recommendation before work'],
    steps: ['Describe the tire problem', 'Technician inspects the puncture location', 'Repair, spare install, or replacement is recommended', 'You receive next-step safety guidance'],
    faqs: [
      {
        question: 'Can every flat tire be repaired?',
        answer:
          'No. Sidewall damage, shredded tires, and some large punctures should not be plugged. In those cases, replacement is safer.',
      },
      {
        question: 'Can you repair a tire at my house?',
        answer: 'Yes, if the puncture is repairable and service is available in your area.',
      },
    ],
    relatedSlugs: ['tire-change', 'mobile-tire-replacement', 'air-delivery-services'],
  },
  {
    slug: 'jump-start',
    aliases: ['jumpstarts', 'jump-start-service'],
    navLabel: 'Jump Start Service',
    cardTitle: 'JUMP START SERVICE',
    sitelinkText: 'Jump Start',
    sitelinkDescription1: 'Dead battery jump service',
    sitelinkDescription2: '12V roadside battery help',
    metaTitle: '24/7 Jump Start Service Houston | R7 Roadside Assistance',
    metaDescription:
      'Dead battery in Houston? R7 provides jump start service for cars and light-duty vehicles, with 24/7 dispatch availability.',
    h1: 'Jump Start Service in Houston',
    summary:
      'Dead battery? R7 can come to your location for a jump start and help you decide if the battery needs replacement.',
    intro:
      'Jump start service is for vehicles that need battery assistance but may not need a full replacement yet. R7 handles common 12V jump start calls and can route heavy-duty requests separately.',
    price: '$75 to $135',
    image: '/service-jumpstart.jpg',
    icon: 'battery',
    proof: ['12V jump start support', 'Battery replacement backup', 'Fast dispatch for stranded drivers'],
    steps: ['Call with your vehicle and location', 'Technician checks access to battery points', 'Jump start is performed safely', 'You get guidance if the battery fails again'],
    faqs: [
      {
        question: 'What if my car will not stay running?',
        answer:
          'A battery, alternator, or starter issue may be present. R7 can help with replacement options or recommend next steps.',
      },
      {
        question: 'Do you jump start trucks?',
        answer:
          'For larger vehicles or 24V systems, use the heavy-duty jumpstart page or call dispatch so the right equipment is sent.',
      },
    ],
    relatedSlugs: ['heavy-duty-jumpstart', 'mobile-battery', 'car-battery-replacement'],
  },
  {
    slug: 'heavy-duty-jumpstart',
    aliases: ['heavy-duty-jump', 'heavy-duty-jump-start'],
    navLabel: 'Heavy Duty Jumpstart',
    cardTitle: 'HEAVY DUTY JUMPSTART',
    sitelinkText: 'Heavy Jump',
    sitelinkDescription1: 'Truck and fleet jump help',
    sitelinkDescription2: '12V and 24V support',
    metaTitle: 'Heavy Duty Jumpstart Houston | R7 Roadside Assistance',
    metaDescription:
      'Heavy-duty jumpstart service in Houston for work trucks, fleet vehicles, and 12V or 24V systems when equipment is available.',
    h1: 'Heavy Duty Jumpstart Service',
    summary:
      'R7 can help with larger jump start calls for work trucks, fleet vehicles, and 12V or 24V systems when the right equipment is available.',
    intro:
      'Heavy-duty jumpstart calls need accurate vehicle details so dispatch can send the right technician and equipment. Call before booking so R7 can confirm the fit.',
    price: '$95 to $175',
    image: '/service-jumpstart.jpg',
    icon: 'truck',
    proof: ['Work truck and fleet support', '12V and 24V system awareness', 'Dispatch confirmation before arrival'],
    steps: ['Share vehicle type and battery system', 'Dispatch confirms equipment availability', 'Technician performs the jumpstart', 'Next steps are given if the vehicle will not hold power'],
    faqs: [
      {
        question: 'Do you handle 24V systems?',
        answer:
          'R7 can support some 24V jumpstart calls when the correct equipment is available. Call dispatch with vehicle details first.',
      },
      {
        question: 'Is this for commercial vehicles?',
        answer:
          'Yes, this page is intended for work trucks, fleet vehicles, and larger vehicles that need more than a standard jump.',
      },
    ],
    relatedSlugs: ['jump-start', 'mobile-battery', 'car-battery-replacement'],
  },
  {
    slug: 'fuel-delivery',
    aliases: ['gas-delivery'],
    navLabel: 'Fuel Delivery',
    cardTitle: 'FUEL DELIVERY',
    sitelinkText: 'Fuel Delivery',
    sitelinkDescription1: 'Ran out of gas nearby',
    sitelinkDescription2: 'Fuel delivered 24/7',
    metaTitle: 'Houston Emergency Fuel Delivery | R7 Roadside Assistance',
    metaDescription:
      'Fuel delivery in Houston from R7 brings enough gas to help you reach the nearest station. Call our 24/7 roadside dispatch day or night.',
    h1: 'Fuel Delivery Service in Houston',
    summary:
      'Ran out of gas? R7 can bring enough fuel to help you get to the closest gas station without leaving your vehicle stranded.',
    intro:
      'Fuel delivery is built for quick roadside recovery. Share your exact location, vehicle type, and fuel type so dispatch can confirm the job before arrival.',
    price: '$75 plus fuel when applicable',
    image: '/service-fuel.jpg',
    icon: 'fuel',
    proof: ['Roadside fuel delivery', 'Home, office, or freeway help', 'Quote confirmed before dispatch'],
    steps: ['Confirm your location and fuel type', 'Dispatch quotes the service', 'Technician delivers fuel to your vehicle', 'You drive to the nearest station to fill up'],
    faqs: [
      {
        question: 'How much fuel do you bring?',
        answer:
          'R7 typically brings enough fuel to get you to the nearest gas station. Dispatch will confirm the details for your call.',
      },
      {
        question: 'Can you bring diesel?',
        answer:
          'Call dispatch with your vehicle and fuel type. Availability depends on the technician and current service coverage.',
      },
    ],
    relatedSlugs: ['lockout-services', 'jump-start', 'tire-change'],
  },
  {
    slug: 'air-delivery-services',
    aliases: ['air-delivery'],
    navLabel: 'Air Delivery Services',
    cardTitle: 'AIR DELIVERY SERVICES',
    sitelinkText: 'Air Delivery',
    sitelinkDescription1: 'Low tire air support',
    sitelinkDescription2: 'Roadside tire help',
    metaTitle: 'Tire Air Delivery in Houston | R7 Roadside Assistance',
    metaDescription:
      'Air delivery service for low tires in Houston. R7 can help with tire air, flat tire service, repair, or replacement options.',
    h1: 'Air Delivery Services for Tires',
    summary:
      'If your tire is low but not destroyed, R7 can help with air delivery and recommend repair or replacement when the tire is unsafe.',
    intro:
      'Air delivery is useful for slow leaks, low tire pressure, and some flat tire situations. If the tire has sidewall damage or cannot hold air, R7 can guide you to repair or replacement.',
    price: 'Call for quote',
    image: '/service-tire-change.jpg',
    icon: 'air',
    proof: ['Low tire pressure support', 'Repair or replacement backup', 'Useful for home, office, or roadside locations'],
    steps: ['Tell dispatch what happened to the tire', 'Technician checks tire condition', 'Air is added when safe', 'Repair or replacement is recommended if needed'],
    faqs: [
      {
        question: 'Can air fix every flat tire?',
        answer:
          'No. Air only helps if the tire can hold pressure. Damage, punctures, or sidewall failure may need repair or replacement.',
      },
      {
        question: 'Should I drive on a flat tire?',
        answer:
          'Avoid driving on a flat tire when possible. Driving flat can damage the tire and wheel, making replacement more likely.',
      },
    ],
    relatedSlugs: ['tire-repair', 'tire-change', 'mobile-tire-replacement'],
  },
  {
    slug: 'stripped-lug-nut-removal',
    aliases: ['lug-nut-removal'],
    navLabel: 'Lug Nut Removal',
    cardTitle: 'LUG NUT REMOVAL',
    sitelinkText: 'Lug Nut Help',
    sitelinkDescription1: 'Stripped lug nut removal',
    sitelinkDescription2: 'Specialty roadside tools',
    metaTitle: 'Lug Nut Removal in Houston | R7 Roadside Assistance',
    metaDescription:
      'Stripped lug nut removal in Houston. R7 helps when a flat tire cannot be changed because a lug nut is stripped or damaged.',
    h1: 'Lug Nut Removal in Houston',
    summary:
      'When a flat tire cannot be removed because a lug nut is stripped, swollen, or damaged, R7 can send specialty removal help.',
    intro:
      'This service is for drivers stuck because standard tire tools will not remove the wheel. It pairs naturally with flat tire change, tire repair, and mobile tire replacement calls.',
    price: 'Starting at $85',
    image: '/service-lugnut.jpg',
    icon: 'wrench',
    proof: ['Specialty extraction tools', 'Useful during flat tire calls', 'Quote confirmed before dispatch'],
    steps: ['Describe the lug nut issue', 'Dispatch confirms tools and quote', 'Technician removes the damaged nut when possible', 'Tire change or replacement can continue'],
    faqs: [
      {
        question: 'Can you remove wheel locks?',
        answer:
          'R7 may be able to help with some locking lug nut issues. Call with details so dispatch can confirm the best option.',
      },
      {
        question: 'Can this be combined with a tire change?',
        answer:
          'Yes. If the lug nut issue is blocking a tire change, R7 can handle both when equipment and coverage are available.',
      },
    ],
    relatedSlugs: ['tire-change', 'tire-repair', 'mobile-tire-replacement'],
  },
]

export const serviceAliases = new Map(
  servicePages.flatMap((service) => [
    [service.slug, service.slug] as const,
    ...(service.aliases ?? []).map((alias) => [alias, service.slug] as const),
  ]),
)

export function normalizeSlug(pathname: string) {
  return pathname.replace(/^\/+|\/+$/g, '').toLowerCase()
}

export function getServiceBySlug(slug: string) {
  const canonicalSlug = serviceAliases.get(normalizeSlug(slug))
  return canonicalSlug ? servicePages.find((service) => service.slug === canonicalSlug) : undefined
}

export function servicePath(service: ServicePage) {
  return `/${service.slug}`
}

export const coreServicePages = coreServiceLinks.map(({ slug }) => servicePages.find((service) => service.slug === slug)!)
export const specialtyServicePages = servicePages.filter(({ slug }) => !coreServiceLinks.some((service) => service.slug === slug))
