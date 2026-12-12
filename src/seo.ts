import { brandName } from './data/brand'
import { getInfoPageBySlug, infoPages } from './data/infoPages'
import { getServiceBySlug, servicePages, servicePath, type ServicePage } from './data/services'

export const siteUrl = 'https://www.r7roadside.com'
const socialImage = `${siteUrl}/r7-social.jpg`

type SeoFields = {
  title: string
  description: string
  canonicalPath: string
  indexable?: boolean
}

type SeoRoute =
  | ({ kind: 'home' } & SeoFields)
  | ({ kind: 'book' } & SeoFields)
  | ({ kind: 'services' } & SeoFields)
  | ({ kind: 'service'; service: ServicePage } & SeoFields)
  | ({ kind: 'info'; page: NonNullable<ReturnType<typeof getInfoPageBySlug>> } & SeoFields)
  | ({ kind: 'not-found' } & SeoFields)

function cleanPath(pathname: string) {
  const withoutTrailingSlash = pathname.replace(/\/+$/, '')
  return withoutTrailingSlash || '/'
}

function resolveSeoRoute(pathname: string): SeoRoute {
  const path = cleanPath(pathname)
  const slug = path === '/faq' ? 'faqs' : path.replace(/^\//, '')

  if (path === '/') {
    return {
      kind: 'home',
      title: `Houston & Humble Roadside Help | ${brandName}`,
      description:
        'R7 Roadside Assistance provides 24/7 mobile tire, battery, lockout, and fuel help in Houston and Humble. Call for an upfront quote.',
      canonicalPath: '/',
    }
  }

  if (path === '/services') {
    return {
      kind: 'services',
      title: `24/7 Houston Roadside Services | ${brandName}`,
      description:
        'View R7 Roadside Assistance services in Houston, including tire changes, mobile tire replacement, jump starts, lockouts, fuel delivery, and battery service.',
      canonicalPath: '/services',
    }
  }

  if (path === '/book') {
    return {
      kind: 'book',
      title: `Book 24/7 Houston Roadside Help | ${brandName}`,
      description:
        'Contact R7 Roadside Assistance online for towing, jump starts, lockouts, tire changes, fuel delivery, winch outs, and other Houston roadside help.',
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
      indexable: infoPage.sitemap !== false,
    }
  }

  return {
    kind: 'not-found',
    title: 'Page Not Found | R7 Roadside Assistance',
    description: 'The requested R7 Roadside Assistance page could not be found.',
    canonicalPath: path,
    indexable: false,
  }
}

function buildStructuredData(route: SeoRoute) {
  const canonicalUrl = `${siteUrl}${route.canonicalPath === '/' ? '' : route.canonicalPath}`
  const graph: Record<string, unknown>[] = []

  if (route.kind !== 'book') {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
        ...(route.kind === 'service'
          ? [
              { '@type': 'ListItem', position: 2, name: 'Services', item: `${siteUrl}/services` },
              { '@type': 'ListItem', position: 3, name: route.service.navLabel, item: canonicalUrl },
            ]
          : route.kind === 'services'
            ? [{ '@type': 'ListItem', position: 2, name: 'Services', item: canonicalUrl }]
            : route.kind === 'info'
              ? [{ '@type': 'ListItem', position: 2, name: route.page.navLabel, item: canonicalUrl }]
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
      areaServed: ['Houston, TX', 'Humble, TX'],
      serviceType: route.service.navLabel,
      offers: {
        '@type': 'Offer',
        priceCurrency: 'USD',
        description: route.service.price,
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
        acceptedAnswer: { '@type': 'Answer', text: faq.answer },
      })),
    })
  }

  if (graph.length === 0) return null
  return { '@context': 'https://schema.org', '@graph': graph }
}

export function getSeoData(pathname: string) {
  const route = resolveSeoRoute(pathname)
  const canonicalUrl = `${siteUrl}${route.canonicalPath === '/' ? '' : route.canonicalPath}`

  return {
    title: route.title,
    description: route.description,
    canonicalUrl,
    indexable: route.indexable !== false,
    openGraphType: 'website',
    socialImage,
    structuredData: buildStructuredData(route),
  }
}

export function getSitemapPaths() {
  return [
    '/',
    '/services',
    '/book',
    ...servicePages.map((service) => servicePath(service)),
    ...infoPages.filter((page) => page.sitemap !== false).map((page) => `/${page.slug}`),
  ]
}

export function getPrerenderPaths() {
  return [...getSitemapPaths(), ...infoPages.filter((page) => page.sitemap === false).map((page) => `/${page.slug}`)]
}
