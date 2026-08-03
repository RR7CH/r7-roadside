import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'

const outputDir = process.argv[2] ?? 'dist'
const siteOrigin = 'https://www.r7roadside.com'
const failures = []

function fail(message) {
  failures.push(message)
}

function readRequired(path) {
  if (!existsSync(path)) {
    fail(`Missing file: ${path}`)
    return ''
  }

  return readFileSync(path, 'utf8')
}

function matches(html, pattern) {
  return [...html.matchAll(pattern)].map((match) => match[1]?.trim() ?? '')
}

function routeFile(routePath) {
  if (routePath === '/') return join(outputDir, 'index.html')
  return join(outputDir, `${routePath.replace(/^\//, '')}.html`)
}

function normalizePath(pathname) {
  const clean = pathname.replace(/\/+$/, '')
  return clean || '/'
}

const sitemap = readRequired(join(outputDir, 'sitemap.xml'))
const robots = readRequired(join(outputDir, 'robots.txt'))
const urls = matches(sitemap, /<loc>([^<]+)<\/loc>/g)

if (!robots.includes(`Sitemap: ${siteOrigin}/sitemap.xml`)) {
  fail('robots.txt does not advertise the canonical sitemap URL')
}

if (urls.length === 0) fail('sitemap.xml contains no URLs')
if (new Set(urls).size !== urls.length) fail('sitemap.xml contains duplicate URLs')

const titles = new Map()
const descriptions = new Map()
const inbound = new Map(urls.map((url) => [normalizePath(new URL(url).pathname), 0]))
const generatedNoindexPaths = new Set(['/thank-you'])

for (const url of urls) {
  const parsed = new URL(url)
  const routePath = normalizePath(parsed.pathname)
  const file = routeFile(routePath)
  const html = readRequired(file)

  if (!html) continue

  const titleTags = matches(html, /<title>([^<]*)<\/title>/gi)
  const descriptionTags = matches(html, /<meta\s+name=["']description["']\s+content=["']([^"']*)["'][^>]*>/gi)
  const canonicalTags = matches(html, /<link\s+rel=["']canonical["']\s+href=["']([^"']*)["'][^>]*>/gi)
  const h1Tags = matches(html, /<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)

  if (titleTags.length !== 1) fail(`${routePath}: expected one title tag, found ${titleTags.length}`)
  if (descriptionTags.length !== 1) fail(`${routePath}: expected one meta description, found ${descriptionTags.length}`)
  if (canonicalTags.length !== 1) fail(`${routePath}: expected one canonical, found ${canonicalTags.length}`)
  if (h1Tags.length !== 1) fail(`${routePath}: expected one H1, found ${h1Tags.length}`)
  if (!/<main\b/i.test(html)) fail(`${routePath}: missing main landmark`)

  const title = titleTags[0] ?? ''
  const description = descriptionTags[0] ?? ''
  const expectedCanonical = `${siteOrigin}${routePath === '/' ? '' : routePath}`

  if (title.length < 50 || title.length > 60) {
    fail(`${routePath}: title length ${title.length}, expected 50-60 characters`)
  }

  if (description.length < 120 || description.length > 156) {
    fail(`${routePath}: description length ${description.length}, expected 120-156 characters`)
  }

  if (canonicalTags[0] !== expectedCanonical) {
    fail(`${routePath}: canonical ${canonicalTags[0] ?? '(missing)'} does not match ${expectedCanonical}`)
  }

  if (titles.has(title)) fail(`${routePath}: duplicate title also used by ${titles.get(title)}`)
  if (descriptions.has(description)) fail(`${routePath}: duplicate description also used by ${descriptions.get(description)}`)
  titles.set(title, routePath)
  descriptions.set(description, routePath)

  const requiredSocialTags = [
    /<meta\s+property=["']og:title["']\s+content=["'][^"']+["'][^>]*>/i,
    /<meta\s+property=["']og:description["']\s+content=["'][^"']+["'][^>]*>/i,
    /<meta\s+property=["']og:type["']\s+content=["'][^"']+["'][^>]*>/i,
    /<meta\s+property=["']og:image["']\s+content=["'][^"']+["'][^>]*>/i,
    /<meta\s+property=["']og:url["']\s+content=["'][^"']+["'][^>]*>/i,
    /<meta\s+name=["']twitter:card["']\s+content=["'][^"']+["'][^>]*>/i,
    /<meta\s+name=["']twitter:title["']\s+content=["'][^"']+["'][^>]*>/i,
    /<meta\s+name=["']twitter:description["']\s+content=["'][^"']+["'][^>]*>/i,
    /<meta\s+name=["']twitter:image["']\s+content=["'][^"']+["'][^>]*>/i,
    /<meta\s+name=["']twitter:url["']\s+content=["'][^"']+["'][^>]*>/i,
  ]

  for (const pattern of requiredSocialTags) {
    if (!pattern.test(html)) fail(`${routePath}: missing required Open Graph or Twitter metadata`)
  }

  const body = html.match(/<body\b[^>]*>([\s\S]*?)<\/body>/i)?.[1] ?? ''
  const plainText = body
    .replace(/<script\b[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style\b[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&[a-z0-9#]+;/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim()
  const wordCount = plainText ? plainText.split(' ').length : 0
  if (wordCount < 100) fail(`${routePath}: only ${wordCount} crawler-visible words`)

  const hrefs = matches(html, /<a\b[^>]*\shref=["']([^"']+)["'][^>]*>/gi)
  const internalPaths = new Set()

  for (const href of hrefs) {
    let target
    try {
      target = new URL(href, siteOrigin)
    } catch {
      continue
    }

    if (target.origin !== siteOrigin) continue
    const targetPath = normalizePath(target.pathname)
    if (!inbound.has(targetPath) && !generatedNoindexPaths.has(targetPath)) {
      fail(`${routePath}: internal link points to a route outside the generated site: ${targetPath}`)
      continue
    }
    internalPaths.add(targetPath)
    if (targetPath !== routePath && inbound.has(targetPath)) {
      inbound.set(targetPath, (inbound.get(targetPath) ?? 0) + 1)
    }
  }

  if (internalPaths.size < 2) fail(`${routePath}: dead end page with fewer than two internal destinations`)
}

for (const [routePath, count] of inbound) {
  if (routePath !== '/' && count === 0) fail(`${routePath}: orphaned page with no incoming internal link`)
}

const notFoundHtml = readRequired(join(outputDir, '404.html'))
if (notFoundHtml && !/<meta\s+name=["']robots["']\s+content=["']noindex,\s*follow["']/i.test(notFoundHtml)) {
  fail('404.html must include robots noindex, follow')
}

const assetDir = join(outputDir, 'assets')
if (existsSync(assetDir)) {
  for (const name of readdirSync(assetDir)) {
    if (!name.endsWith('.js')) continue
    const bytes = statSync(join(assetDir, name)).size
    if (bytes > 300_000) fail(`JavaScript chunk ${name} is ${bytes} bytes; expected at most 300000`)
  }
}

if (failures.length > 0) {
  console.error(`SEO verification failed with ${failures.length} issue(s):`)
  for (const failure of failures) console.error(`- ${failure}`)
  process.exit(1)
}

console.log(`SEO verification passed for ${urls.length} sitemap routes.`)
