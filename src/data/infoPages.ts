export type InfoPage = {
  slug: string
  navLabel: string
  metaTitle: string
  metaDescription: string
  h1: string
  summary: string
  sections: { title: string; body: string; bullets?: string[] }[]
  faqs?: { question: string; answer: string }[]
  includeLeadForm?: boolean
  sitemap?: boolean
}

export const infoPages: InfoPage[] = [
  {
    slug: 'about-us',
    navLabel: 'About Us',
    metaTitle: 'About Our Houston Roadside Team | R7 Roadside Assistance',
    metaDescription:
      'Learn about R7 Roadside Assistance, a Houston roadside response team helping with tire changes, jump starts, lockouts, fuel delivery, and battery service.',
    h1: 'About R7 Roadside Assistance',
    summary:
      'R7 Roadside Assistance helps Houston drivers get moving again with local roadside service, clear quotes, and 24/7 dispatch coverage.',
    sections: [
      {
        title: 'Local roadside help when time matters',
        body:
          'When you are stuck, the goal is simple: answer the call, confirm the quote, send the right help, and get the vehicle moving safely. R7 serves drivers across Houston and nearby communities with light-duty roadside assistance.',
        bullets: ['Flat tire and spare installation', 'Jump starts and battery help', 'Vehicle lockouts', 'Fuel delivery', 'Mobile tire and battery replacement'],
      },
      {
        title: 'Built around practical roadside calls',
        body:
          'The service menu is organized around the calls Houston drivers actually make: dead batteries, locked keys, flat tires, no spare, low fuel, and damaged lug nuts.',
      },
    ],
  },
  {
    slug: 'faqs',
    navLabel: 'FAQ',
    metaTitle: 'Houston Roadside Assistance FAQ | R7 Roadside Assistance',
    metaDescription:
      'Answers to common R7 Roadside Assistance questions about pricing, wait times, mobile tires, battery replacement, payments, and insurance reimbursement.',
    h1: 'Frequently Asked Questions',
    summary: 'Straight answers for common roadside assistance questions before you call for service.',
    sections: [
      {
        title: 'Quick answers before dispatch',
        body:
          'Pricing, timing, and availability depend on service type, location, vehicle access, and time of day. Call dispatch for the fastest confirmed quote.',
      },
    ],
    faqs: [
      {
        question: 'Do I need a membership?',
        answer: 'No. R7 Roadside Assistance is pay-per-service, and dispatch confirms your quote before sending help.',
      },
      {
        question: 'Which payment methods do you accept?',
        answer: 'Ask dispatch to confirm the current payment options when you call for your quote.',
      },
      {
        question: 'How much do minor roadside services cost?',
        answer:
          'Common services like jump starts, lockouts, spare tire assistance, and fuel delivery usually start around $75 to $85 before service-specific variables.',
      },
      {
        question: 'How much is mobile tire replacement?',
        answer:
          'Mobile tire replacement depends on tire size, tire availability, location, and time of day. Passenger vehicle calls often cost more than a simple spare install because the tire must be sourced and installed.',
      },
      {
        question: 'How fast can R7 arrive?',
        answer:
          'Wait times vary by traffic, technician location, and service type. Dispatch will give the best available estimate when you call.',
      },
      {
        question: 'Do you sell and install batteries?',
        answer:
          'Yes. R7 can help with battery delivery and installation when the correct battery is available for your vehicle.',
      },
      {
        question: 'Can I use insurance reimbursement?',
        answer:
          'Many customers pay R7 directly, then submit the receipt to their roadside assistance provider or insurance company for reimbursement when eligible.',
      },
      {
        question: 'Do you repair rims?',
        answer:
          'R7 does not position rim repair as a core service. If the wheel is damaged, dispatch can help decide whether a spare, tire replacement, or another provider is the safer path.',
      },
      {
        question: 'Can I pay over the phone?',
        answer:
          'Payment options can vary by dispatch process. Call for the current payment options and any identity or card verification requirements.',
      },
      {
        question: 'Do you offer refunds?',
        answer:
          'Roadside service is generally final once dispatched or performed. If there is a service issue, contact R7 so it can be reviewed directly.',
      },
    ],
  },
  {
    slug: 'service-areas',
    navLabel: 'Service Areas',
    metaTitle: 'Houston & Humble Service Areas | R7 Roadside Assistance',
    metaDescription: 'Check 24/7 roadside coverage from R7 Roadside Assistance across Houston, Humble, nearby communities and major highways. Call for current availability.',
    h1: 'Houston & Surrounding Coverage Areas',
    summary: 'Mobile roadside dispatch across Houston, Humble, and major Greater Houston corridors, 24 hours a day.',
    sections: [
      {
        title: 'Humble & Northeast Houston',
        body: 'Tell dispatch your cross streets, nearest exit, or a landmark near your vehicle.',
        bullets: ['George Bush Intercontinental Airport area', 'US-59 / I-69, FM 1960, and Beltway 8', 'Kingwood, Atascocita, and nearby neighborhoods'],
      },
      {
        title: 'Greater Houston',
        body: 'Coverage and arrival times depend on technician availability and your exact location.',
        bullets: ['Spring, Aldine, and Greenspoint', 'Northshore and Downtown Houston', 'I-45 and surrounding highway corridors'],
      },
    ],
  },
  {
    slug: 'contact',
    navLabel: 'Contact',
    metaTitle: 'Contact Houston Dispatch 24/7 | R7 Roadside Assistance',
    metaDescription:
      'Call or request R7 Roadside Assistance in Houston for tire changes, jump starts, lockouts, fuel delivery, mobile tires, and battery help.',
    h1: 'Contact R7 Roadside Assistance',
    summary:
      'For the fastest roadside response, call dispatch. You can also send your location through the site form for a quote.',
    sections: [
      {
        title: 'Call 24/7 dispatch',
        body:
          'Use the tap-to-call number at the top of this page for immediate help. Dispatch will confirm availability, the estimated arrival time, and your quote.',
        bullets: ['Open 24/7', 'Houston and surrounding areas', 'Quote confirmed before dispatch'],
      },
      {
        title: 'What to have ready',
        body:
          'Have your location, vehicle type, service needed, and any safety details ready. For tire or battery calls, tire size or vehicle year, make, and model can speed up the quote.',
      },
    ],
    includeLeadForm: true,
  },
  {
    slug: 'plans-pricing',
    navLabel: 'Plans & Pricing',
    metaTitle: 'Houston Roadside Service Pricing | R7 Roadside Assistance',
    metaDescription:
      'Roadside assistance pricing in Houston for tire changes, jump starts, lockouts, fuel delivery, battery service, and mobile tire replacement.',
    h1: 'Roadside Assistance Plans and Pricing',
    summary:
      'Final pricing is confirmed by dispatch before a technician is sent, but these common ranges help customers know what to expect.',
    sections: [
      {
        title: 'Common service ranges',
        body:
          'Roadside pricing changes by location, vehicle type, time of day, parts, and difficulty. These ranges help customers understand the starting point before calling.',
        bullets: [
          'Fuel delivery: commonly starts around $75',
          'Jump starts: commonly $75 to $135',
          'Lockout service: commonly $75 to $150',
          'Spare tire change: commonly $75 to $100',
          'Tire repair: commonly $100 to $125',
          'Mobile tire replacement: service fee plus tire cost',
          'Mobile battery replacement: battery cost plus installation',
        ],
      },
      {
        title: 'Why quotes are confirmed first',
        body:
          'Roadside jobs are not all equal. A small car in a driveway, a work truck on a freeway shoulder, and a stripped lug nut call all require different time, risk, and equipment. R7 confirms the quote before dispatch so the customer knows what to expect.',
      },
    ],
  },
  {
    slug: 'jobs',
    navLabel: 'Jobs',
    metaTitle: 'Roadside Technician Jobs Houston | R7 Roadside Assistance',
    metaDescription:
      'Interested in roadside assistance work in Houston? Contact R7 Roadside about technician and roadside service opportunities.',
    h1: 'Roadside Assistance Jobs',
    summary:
      'R7 can use this page as a recruiting destination for technicians, dispatch support, and future roadside service partners.',
    sections: [
      {
        title: 'Who this is for',
        body:
          'This page is for people interested in roadside assistance work, mobile tire help, battery service, lockout calls, and related support roles.',
        bullets: ['Roadside technicians', 'Mobile tire service helpers', 'Battery and jump start support', 'Dispatch and customer support'],
      },
      {
        title: 'How to reach out',
        body:
          'Call R7 and explain that you are interested in roadside work. Include your experience, service area, vehicle, tools, availability, and the type of calls you can support.',
      },
    ],
  },
  {
    slug: 'insurance-roadside-assistance',
    navLabel: 'Insurance Help',
    metaTitle: 'Houston Insurance Reimbursement | R7 Roadside Assistance',
    metaDescription:
      'Need help now but plan to request insurance reimbursement? R7 provides roadside service receipts customers can submit when eligible.',
    h1: 'Have Insurance and Need Roadside Assistance?',
    summary:
      'If your roadside assistance provider is delayed or unavailable, R7 may be able to help now and provide a receipt for eligible reimbursement.',
    sections: [
      {
        title: 'Pay now, submit later',
        body:
          'Many drivers with insurance or roadside assistance plans still choose direct service when they need help immediately. R7 collects payment for the service and can provide receipt details that customers may submit to their provider.',
      },
      {
        title: 'Important limitation',
        body:
          'R7 cannot guarantee reimbursement from any insurance company, motor club, or roadside assistance plan. Your provider decides eligibility under your policy.',
      },
    ],
  },
  {
    slug: 'privacy-policy',
    navLabel: 'Privacy Policy',
    metaTitle: 'Houston Website Privacy Policy | R7 Roadside Assistance',
    metaDescription:
      'R7 Roadside Assistance privacy policy explains how Houston website visitor and roadside service request information is collected, used, and protected.',
    h1: 'Privacy Policy',
    summary:
      'This page explains how basic contact and service request information is handled when customers use the R7 website.',
    sections: [
      {
        title: 'Information collected',
        body:
          'When you submit a roadside request, the site may collect your name, phone number, location details, requested service, message, and submission timestamp so R7 can respond to the service request.',
      },
      {
        title: 'How information is used',
        body:
          'Information is used to contact you, quote the service, dispatch help, follow up on the job, and maintain basic business records.',
      },
      {
        title: 'Contact',
        body:
          'For privacy questions or service record requests, contact R7 Roadside Assistance through the phone number or email listed on the contact page.',
      },
    ],
  },
  {
    slug: 'thank-you',
    navLabel: 'Thank You',
    metaTitle: 'Thank You | R7 Roadside Assistance',
    metaDescription: 'Thank you page for R7 Roadside Assistance website requests.',
    h1: 'Request Received',
    summary:
      'Your request was submitted. For urgent roadside help, call R7 now so dispatch can confirm your location and service details.',
    sections: [
      {
        title: 'Fastest next step',
        body: 'Tap to call dispatch if you are stranded now. Phone dispatch is the fastest path for active roadside emergencies.',
      },
    ],
    sitemap: false,
  },
]

export function getInfoPageBySlug(slug: string) {
  return infoPages.find((page) => page.slug === slug.replace(/^\/+|\/+$/g, '').toLowerCase())
}
