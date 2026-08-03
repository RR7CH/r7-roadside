import { lazy, Suspense, useEffect } from 'react'
import Chatbot from './components/Chatbot'
import StickyCallBar from './components/StickyCallBar'
import { infoLinks, serviceLinks } from './data/siteLinks'
import Footer from './sections/Footer'
import Navbar from './sections/Navbar'
import { setupPhoneClickTracking } from './utils/analytics'

const BookingPage = lazy(() => import('./pages/BookingPage'))
const HomePage = lazy(() => import('./pages/HomePage'))
const InfoPage = lazy(() => import('./pages/InfoPage'))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'))
const ServiceDetailPage = lazy(() => import('./pages/ServiceDetailPage'))
const ServicesHubPage = lazy(() => import('./pages/ServicesHubPage'))

type Route =
  | { kind: 'home' }
  | { kind: 'book' }
  | { kind: 'services' }
  | { kind: 'service'; slug: string }
  | { kind: 'info'; slug: string }
  | { kind: 'not-found' }

const serviceSlugByPath = new Map(
  serviceLinks.flatMap((service) => [
    [service.slug, service.slug] as const,
    ...service.aliases.map((alias) => [alias, service.slug] as const),
  ]),
)
const infoSlugs = new Set(infoLinks.map((page) => page.slug))

function cleanPath(pathname: string) {
  const withoutTrailingSlash = pathname.replace(/\/+$/, '')
  return withoutTrailingSlash || '/'
}

function resolveRoute(pathname: string): Route {
  const path = cleanPath(pathname)
  const slug = path.replace(/^\//, '')

  if (path === '/') return { kind: 'home' }
  if (path === '/book') return { kind: 'book' }
  if (path === '/services') return { kind: 'services' }

  const serviceSlug = serviceSlugByPath.get(slug)
  if (serviceSlug) return { kind: 'service', slug: serviceSlug }
  if (infoSlugs.has(slug as (typeof infoLinks)[number]['slug'])) return { kind: 'info', slug }
  return { kind: 'not-found' }
}

function RouteContent({ route }: { route: Route }) {
  return (
    <Suspense fallback={<p className="sr-only" role="status">Loading page content</p>}>
      {route.kind === 'home' ? <HomePage /> : null}
      {route.kind === 'book' ? <BookingPage /> : null}
      {route.kind === 'services' ? <ServicesHubPage /> : null}
      {route.kind === 'service' ? <ServiceDetailPage slug={route.slug} /> : null}
      {route.kind === 'info' ? <InfoPage slug={route.slug} /> : null}
      {route.kind === 'not-found' ? <NotFoundPage /> : null}
    </Suspense>
  )
}

type AppProps = {
  initialPathname?: string
}

function App({ initialPathname }: AppProps) {
  const pathname = initialPathname ?? (typeof window === 'undefined' ? '/' : window.location.pathname)
  const route = resolveRoute(pathname)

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
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-[#050505]" />
        <div
          className="absolute inset-0 bg-[url('/hero-houston.webp')] bg-cover bg-bottom"
          style={{ opacity: 0.46, filter: 'saturate(1.08) contrast(1.12) brightness(1.18)' }}
        />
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

      <main className="relative z-10" id="main-content">
        <Navbar />
        <RouteContent route={route} />
        <Footer />
      </main>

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
