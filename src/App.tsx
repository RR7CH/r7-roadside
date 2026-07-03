import { useEffect } from 'react'
import Navbar from './sections/Navbar'
import Hero from './sections/Hero'
import WhyUs from './sections/WhyUs'
import Services from './sections/Services'
import WorldCupTraffic from './sections/WorldCupTraffic'
import LeadForm from './sections/LeadForm'
import Reviews from './sections/Reviews'
import ServiceArea from './sections/ServiceArea'
import WebsitePackages from './sections/WebsitePackages'
import Footer from './sections/Footer'
import Chatbot from './components/Chatbot'
import StickyCallBar from './components/StickyCallBar'
import ServicesHubPage from './pages/ServicesHubPage'
import ServiceDetailPage from './pages/ServiceDetailPage'
import InfoPage from './pages/InfoPage'
import NotFoundPage from './pages/NotFoundPage'
import BookingPage from './pages/BookingPage'
import { getInfoPageBySlug } from './data/infoPages'
import { getServiceBySlug, servicePath, type ServicePage } from './data/services'
import { setupPhoneClickTracking } from './utils/analytics'

const siteUrl = 'https://www.r7roadside.com'

type Route =
  | { kind: 'home'; title: string; description: string; canonicalPath: string }
  | { kind: 'book'; title: string; description: string; canonicalPath: string }
  | { kind: 'services'; title: string; description: string; canonicalPath: string }
  | { kind: 'service'; service: ServicePage; title: string; description: string; canonicalPath: string }
  | { kind: 'info'; page: NonNullable<ReturnType<typeof getInfoPageBySlug>>; title: string; description: string; canonicalPath: string }
  | { kind: 'not-found'; title: string; description: string; canonicalPath: string }

function cleanPath(pathname: string) {
  const withoutTrailingSlash = pathname.replace(/\/+$/, '')
  return withoutTrailingSlash || '/'
}

function resolveRoute(pathname: string): Route {
  const path = cleanPath(pathname)
  const slug = path.replace(/^\//, '')

  if (path === '/') {
    return {
      kind: 'home',
      title: 'R7 Roadside | 24/7 Emergency Roadside Assistance Houston',
      description:
        'R7 Roadside provides 24/7 emergency roadside assistance in Houston for tire changes, jump starts, lockouts, fuel delivery, and battery help.',
      canonicalPath: '/',
    }
  }

  if (path === '/services') {
    return {
      kind: 'services',
      title: 'Roadside Assistance Services Houston | R7 Roadside',
      description:
        'View R7 Roadside Assistance services in Houston, including tire changes, mobile tire replacement, jump starts, lockouts, fuel delivery, and battery service.',
      canonicalPath: '/services',
    }
  }

  if (path === '/book') {
    return {
      kind: 'book',
      title: 'Book R7 Roadside Service | 24/7 Houston Roadside Assistance',
      description:
        'Book R7 Roadside Service online for towing, jump starts, lockouts, tire changes, fuel delivery, winch outs, and other Houston roadside help.',
      canonicalPath: '/book',
    }
  }

  const service = getServiceBySlug(slug)
  if (service) {
    return {
      kind: 'service',
      service,
      title: service.metaTitle,
      description: service.metaDescription,
      canonicalPath: servicePath(service),
    }
  }

  const infoPage = getInfoPageBySlug(slug)
  if (infoPage) {
    return {
      kind: 'info',
      page: infoPage,
      title: infoPage.metaTitle,
      description: infoPage.metaDescription,
      canonicalPath: `/${infoPage.slug}`,
    }
  }

  return {
    kind: 'not-found',
    title: 'Page Not Found | R7 Roadside Assistance',
    description: 'The requested R7 Roadside Assistance page could not be found.',
    canonicalPath: path,
  }
}

function upsertMeta(selector: string, create: () => HTMLMetaElement | HTMLLinkElement, content: string) {
  const existing = document.head.querySelector<HTMLMetaElement | HTMLLinkElement>(selector)
  const element = existing ?? create()

  if (!existing) document.head.appendChild(element)

  if (element instanceof HTMLMetaElement) {
    element.content = content
  } else {
    element.href = content
  }
}

function buildStructuredData(route: Route) {
  const canonicalUrl = `${siteUrl}${route.canonicalPath === '/' ? '' : route.canonicalPath}`
  const graph: Record<string, unknown>[] = []

  if (route.kind !== 'book') {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: siteUrl,
        },
        ...(route.kind === 'service'
          ? [
              {
                '@type': 'ListItem',
                position: 2,
                name: 'Services',
                item: `${siteUrl}/services`,
              },
              {
                '@type': 'ListItem',
                position: 3,
                name: route.service.navLabel,
                item: canonicalUrl,
              },
            ]
          : route.kind === 'services'
            ? [
                {
                  '@type': 'ListItem',
                  position: 2,
                  name: 'Services',
                  item: canonicalUrl,
                },
              ]
            : route.kind === 'info'
              ? [
                  {
                    '@type': 'ListItem',
                    position: 2,
                    name: route.page.navLabel,
                    item: canonicalUrl,
                  },
                ]
              : []),
      ],
    })
  }

  if (route.kind === 'service') {
    graph.push({
      '@type': 'Service',
      '@id': `${canonicalUrl}#service`,
      name: route.service.navLabel,
      description: route.service.metaDescription,
      provider: { '@id': `${siteUrl}/#business` },
      areaServed: 'Houston, TX',
      serviceType: route.service.navLabel,
      offers: {
        '@type': 'Offer',
        priceSpecification: route.service.price,
        availability: 'https://schema.org/InStock',
        url: canonicalUrl,
      },
    })
  }

  if (route.kind === 'service' || (route.kind === 'info' && route.page.faqs)) {
    const faqs = route.kind === 'service' ? route.service.faqs : route.page.faqs ?? []
    graph.push({
      '@type': 'FAQPage',
      mainEntity: faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    })
  }

  if (graph.length === 0) return null

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  }
}

function useSeo(route: Route) {
  useEffect(() => {
    const canonicalUrl = `${siteUrl}${route.canonicalPath === '/' ? '' : route.canonicalPath}`
    document.title = route.title

    upsertMeta('meta[name="description"]', () => {
      const meta = document.createElement('meta')
      meta.name = 'description'
      return meta
    }, route.description)

    upsertMeta('meta[property="og:title"]', () => {
      const meta = document.createElement('meta')
      meta.setAttribute('property', 'og:title')
      return meta
    }, route.title)

    upsertMeta('meta[property="og:description"]', () => {
      const meta = document.createElement('meta')
      meta.setAttribute('property', 'og:description')
      return meta
    }, route.description)

    upsertMeta('meta[property="og:url"]', () => {
      const meta = document.createElement('meta')
      meta.setAttribute('property', 'og:url')
      return meta
    }, canonicalUrl)

    upsertMeta('meta[name="twitter:title"]', () => {
      const meta = document.createElement('meta')
      meta.name = 'twitter:title'
      return meta
    }, route.title)

    upsertMeta('meta[name="twitter:description"]', () => {
      const meta = document.createElement('meta')
      meta.name = 'twitter:description'
      return meta
    }, route.description)

    upsertMeta('link[rel="canonical"]', () => {
      const link = document.createElement('link')
      link.rel = 'canonical'
      return link
    }, canonicalUrl)

    const oldJsonLd = document.getElementById('r7-json-ld')
    oldJsonLd?.remove()

    const structuredData = buildStructuredData(route)

    if (structuredData) {
      const jsonLd = document.createElement('script')
      jsonLd.id = 'r7-json-ld'
      jsonLd.type = 'application/ld+json'
      jsonLd.textContent = JSON.stringify(structuredData)
      document.head.appendChild(jsonLd)
    }
  }, [route])
}

function HomePage() {
  return (
    <>
      <Hero />
      <WhyUs />
      <Services />
      <WorldCupTraffic />
      <WebsitePackages />
      <Reviews />
      <LeadForm />
      <ServiceArea />
    </>
  )
}

function RouteContent({ route }: { route: Route }) {
  if (route.kind === 'home') return <HomePage />
  if (route.kind === 'book') return <BookingPage />
  if (route.kind === 'services') return <ServicesHubPage />
  if (route.kind === 'service') return <ServiceDetailPage service={route.service} />
  if (route.kind === 'info') return <InfoPage page={route.page} />
  return <NotFoundPage />
}

function App() {
  const route = resolveRoute(window.location.pathname)
  useSeo(route)

  useEffect(() => setupPhoneClickTracking(), [])

  useEffect(() => {
    if (route.kind === 'home' && window.location.hash) {
      const timeout = window.setTimeout(() => {
        document.querySelector(window.location.hash)?.scrollIntoView({ block: 'start' })
      }, 150)

      return () => window.clearTimeout(timeout)
    }

    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [route])

  return (
    <div className="min-h-screen text-rs-white overflow-x-hidden relative">
      {/* Single persistent city background for entire page */}
      <div className="fixed inset-0 z-0">
        {/* Base dark */}
        <div className="absolute inset-0 bg-[#050505]" />
        {/* City skyline — persistent */}
        <div
          className="absolute inset-0 bg-[url('/hero-houston.png')] bg-cover bg-bottom"
          style={{ opacity: 0.46, filter: 'saturate(1.08) contrast(1.12) brightness(1.18)' }}
        />
        {/* Animated gradient sweep for visual depth */}
        <div
          className="absolute inset-0 animate-gradient-sweep"
          style={{
            background: 'radial-gradient(ellipse 80% 50% at 50% 120%, rgba(196,30,30,0.15) 0%, transparent 70%)',
          }}
        />
        <style>{`
          @keyframes gradient-sweep {
            0%, 100% { opacity: 0.6; transform: scale(1); }
            50% { opacity: 1; transform: scale(1.05); }
          }
          .animate-gradient-sweep {
            animation: gradient-sweep 8s ease-in-out infinite;
          }
        `}</style>
      </div>

      {/* Content layers over city */}
      <div className="relative z-10" id="main-content" role="main">
        <Navbar />
        <RouteContent route={route} />
        <Footer />
      </div>

      <Chatbot />
      <StickyCallBar />
      <style>{`
        @media (prefers-reduced-motion: reduce) {
          *, *::before, *::after {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>
    </div>
  )
}

export default App
