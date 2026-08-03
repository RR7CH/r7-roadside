import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const outputDir = resolve(process.env.R7_OUTPUT_DIR ?? 'dist')
const serverDir = resolve(process.env.R7_SSR_DIR ?? '.prerender')
const serverEntry = pathToFileURL(resolve(serverDir, 'entry-server.js')).href
const { getPrerenderPaths, getSeoData, getSitemapPaths, render } = await import(serverEntry)
const template = readFileSync(resolve(outputDir, 'index.html'), 'utf8')

function escapeAttribute(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
}

function escapeText(value) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
}

function upsertHeadTag(html, pattern, tag) {
  if (pattern.test(html)) return html.replace(pattern, tag)
  return html.replace('</head>', `    ${tag}\n  </head>`)
}

function applySeo(html, seo) {
  const title = `<title>${escapeText(seo.title)}</title>`
  const description = `<meta name="description" content="${escapeAttribute(seo.description)}" />`
  const canonical = `<link rel="canonical" href="${escapeAttribute(seo.canonicalUrl)}" />`
  const robots = `<meta name="robots" content="${seo.indexable ? 'index, follow' : 'noindex, follow'}" />`
  const tags = [
    [/<meta\s+property=["']og:title["'][^>]*>/i, `<meta property="og:title" content="${escapeAttribute(seo.title)}" />`],
    [/<meta\s+property=["']og:description["'][^>]*>/i, `<meta property="og:description" content="${escapeAttribute(seo.description)}" />`],
    [/<meta\s+property=["']og:type["'][^>]*>/i, `<meta property="og:type" content="${escapeAttribute(seo.openGraphType)}" />`],
    [/<meta\s+property=["']og:url["'][^>]*>/i, `<meta property="og:url" content="${escapeAttribute(seo.canonicalUrl)}" />`],
    [/<meta\s+property=["']og:image["'][^>]*>/i, `<meta property="og:image" content="${escapeAttribute(seo.socialImage)}" />`],
    [/<meta\s+name=["']twitter:card["'][^>]*>/i, '<meta name="twitter:card" content="summary_large_image" />'],
    [/<meta\s+name=["']twitter:title["'][^>]*>/i, `<meta name="twitter:title" content="${escapeAttribute(seo.title)}" />`],
    [/<meta\s+name=["']twitter:description["'][^>]*>/i, `<meta name="twitter:description" content="${escapeAttribute(seo.description)}" />`],
    [/<meta\s+name=["']twitter:image["'][^>]*>/i, `<meta name="twitter:image" content="${escapeAttribute(seo.socialImage)}" />`],
    [/<meta\s+name=["']twitter:url["'][^>]*>/i, `<meta name="twitter:url" content="${escapeAttribute(seo.canonicalUrl)}" />`],
  ]

  html = upsertHeadTag(html, /<title>[\s\S]*?<\/title>/i, title)
  html = upsertHeadTag(html, /<meta\s+name=["']description["'][^>]*>/i, description)
  html = upsertHeadTag(html, /<link\s+rel=["']canonical["'][^>]*>/i, canonical)
  html = upsertHeadTag(html, /<meta\s+name=["']robots["'][^>]*>/i, robots)

  for (const [pattern, tag] of tags) html = upsertHeadTag(html, pattern, tag)

  if (seo.structuredData) {
    const json = JSON.stringify(seo.structuredData).replaceAll('<', '\\u003c')
    html = html.replace(
      '</head>',
      `    <script id="r7-json-ld" type="application/ld+json">${json}</script>\n  </head>`,
    )
  }

  return html
}

async function renderDocument(pathname) {
  const appHtml = await render(pathname)
  const seo = getSeoData(pathname)
  let html = template.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`)
  html = applySeo(html, seo)
  return html
}

const routes = getPrerenderPaths()
if (new Set(routes).size !== routes.length) throw new Error('Duplicate prerender paths detected')

for (const pathname of routes) {
  const html = await renderDocument(pathname)
  const file = pathname === '/' ? 'index.html' : `${pathname.replace(/^\//, '')}.html`
  writeFileSync(resolve(outputDir, file), html)
}

writeFileSync(resolve(outputDir, '404.html'), await renderDocument('/404'))

const sitemapUrls = getSitemapPaths()
  .map((pathname) => `  <url><loc>https://www.r7roadside.com${pathname === '/' ? '/' : pathname}</loc></url>`)
  .join('\n')
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapUrls}
</urlset>
`

mkdirSync(outputDir, { recursive: true })
writeFileSync(resolve(outputDir, 'sitemap.xml'), sitemap)
console.log(`Prerendered ${routes.length} routes plus 404.html.`)
