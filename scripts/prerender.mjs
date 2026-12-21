import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const dist = path.resolve('dist')
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')
if (!template.includes('<div id="root"></div>')) {
  throw new Error('dist/index.html is already prerendered. Run vite build before prerender.')
}
const serverUrl = pathToFileURL(path.resolve('dist-ssr/entry-server.js')).href
const { render, publicPaths, SITE_URL } = await import(serverUrl)
const lastmod = new Date().toISOString().slice(0, 10)

function escapeHtml(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
}

function absolute(pathname) {
  return `${SITE_URL}${pathname === '/' ? '/' : pathname}`
}

function sitemapLoc(pathname) {
  return new URL(absolute(pathname)).href
}

function splitHoisted(html) {
  let links = ''
  const body = html.replace(/^(?:<link\b[^>]*>)+/, (match) => {
    links = match
    return ''
  })
  return { body, links }
}

function stripSeo(html) {
  return html
    .replace(/\s*<meta name="description"[^>]*>/g, '')
    .replace(/\s*<meta name="robots"[^>]*>/g, '')
    .replace(/\s*<meta name="googlebot"[^>]*>/g, '')
    .replace(/\s*<meta name="author"[^>]*>/g, '')
    .replace(/\s*<meta name="geo\.[^"]+"[^>]*>/g, '')
    .replace(/\s*<meta name="language"[^>]*>/g, '')
    .replace(/\s*<meta property="og:[^"]+"[^>]*>/g, '')
    .replace(/\s*<meta name="twitter:[^"]+"[^>]*>/g, '')
    .replace(/\s*<link rel="canonical"[^>]*>/g, '')
    .replace(/\s*<link rel="alternate"[^>]*>/g, '')
    .replace(/\s*<script type="application\/ld\+json">[\s\S]*?<\/script>/g, '')
}

function seoTags({ title, description, canonical, image, imageAlt, type, noindex, schemas, links, extra = [] }) {
  const robots = noindex
    ? 'noindex, nofollow'
    : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
  return [
    links,
    ...extra,
    `<meta name="description" content="${description}" />`,
    `<meta name="robots" content="${robots}" />`,
    `<meta name="googlebot" content="${noindex ? 'noindex, nofollow' : 'index, follow'}" />`,
    `<meta name="author" content="شركة بولار ستار للتكييف والمقاولات" />`,
    `<meta name="geo.region" content="SA-02" />`,
    `<meta name="geo.placename" content="Jeddah" />`,
    `<meta name="language" content="Arabic" />`,
    ...(noindex
      ? []
      : [
          `<link rel="canonical" href="${canonical}" />`,
          `<link rel="alternate" hreflang="ar-SA" href="${canonical}" />`,
          `<link rel="alternate" hreflang="x-default" href="${canonical}" />`,
        ]),
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:type" content="${type}" />`,
    `<meta property="og:url" content="${canonical}" />`,
    `<meta property="og:locale" content="ar_SA" />`,
    `<meta property="og:site_name" content="شركة بولار ستار للتكييف والمقاولات" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:alt" content="${imageAlt}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${title}" />`,
    `<meta name="twitter:description" content="${description}" />`,
    `<meta name="twitter:image" content="${image}" />`,
    `<meta name="twitter:image:alt" content="${imageAlt}" />`,
    ...schemas.map((schema) => `<script type="application/ld+json" data-seo="page">${JSON.stringify(schema)}</script>`),
  ].join('\n    ')
}

const cleanTemplate = stripSeo(template)

for (const pathname of publicPaths) {
  const rendered = render(pathname)
  const { body, links } = splitHoisted(rendered.html)
  const head = rendered.head
  const title = escapeHtml(head?.title || 'بولار ستار')
  const description = escapeHtml(head?.description || '')
  const canonical = absolute(head?.path || pathname)
  const image = head?.image || `${SITE_URL}/logo.png`
  const imageAlt = escapeHtml(head?.imageAlt || head?.title || 'بولار ستار')
  const schemas = []
  if (head?.crumbs?.length) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: head.crumbs.map((crumb, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: crumb.name,
        item: absolute(crumb.path),
      })),
    })
  }
  if (head?.jsonLd) schemas.push(...(Array.isArray(head.jsonLd) ? head.jsonLd : [head.jsonLd]))
  const extra = pathname === '/'
    ? ['<link rel="preload" as="image" href="/images/DIV-18-960.opt.webp" imagesrcset="/images/DIV-18-640.opt.webp 640w, /images/DIV-18-960.opt.webp 960w, /images/DIV-18-1280.opt.webp 1280w, /images/DIV-18.opt.webp 1579w" imagesizes="100vw" fetchpriority="high" />']
    : []
  const headTags = seoTags({
    title,
    description,
    canonical,
    image,
    imageAlt,
    type: head?.type || 'website',
    noindex: Boolean(head?.noindex),
    schemas,
    links,
    extra,
  })
  const page = cleanTemplate
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${title}</title>`)
    .replace('</head>', `    ${headTags}\n  </head>`)
    .replace('<div id="root"></div>', `<div id="root">${body}</div>`)
  const folder = pathname === '/' ? dist : path.join(dist, decodeURIComponent(pathname.replace(/^\//, '')))
  fs.mkdirSync(folder, { recursive: true })
  fs.writeFileSync(path.join(folder, 'index.html'), page)
  console.log('prerendered', pathname)
}

const urls = publicPaths
  .map((pathname) => `  <url>\n    <loc>${sitemapLoc(pathname)}</loc>\n    <lastmod>${lastmod}</lastmod>\n  </url>`)
  .join('\n')
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
fs.writeFileSync(path.join(dist, 'sitemap.xml'), sitemap)
fs.writeFileSync(path.resolve('public/sitemap.xml'), sitemap)
console.log('sitemap', publicPaths.length)

const missing = render('/this-page-does-not-exist')
const missingTitle = escapeHtml(missing.head?.title || 'الصفحة غير موجودة')
const missingDescription = escapeHtml(missing.head?.description || '')
const missingParts = splitHoisted(missing.html)
const missingHead = seoTags({
  title: missingTitle,
  description: missingDescription,
  canonical: absolute('/404'),
  image: `${SITE_URL}/logo.png`,
  imageAlt: missingTitle,
  type: 'website',
  noindex: true,
  schemas: [],
  links: missingParts.links,
})
const notFound = cleanTemplate
  .replace(/<title>[\s\S]*?<\/title>/, `<title>${missingTitle}</title>`)
  .replace('</head>', `    ${missingHead}\n  </head>`)
  .replace('<div id="root"></div>', `<div id="root">${missingParts.body}</div>`)
fs.writeFileSync(path.join(dist, '404.html'), notFound)
console.log('prerendered 404')
