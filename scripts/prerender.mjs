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

function splitHoisted(html) {
  let links = ''
  const body = html.replace(/^(?:<link\b[^>]*>)+/, (match) => {
    links = match
    return ''
  })
  return { body, links }
}

for (const pathname of publicPaths) {
  const rendered = render(pathname)
  const { body, links } = splitHoisted(rendered.html)
  const head = rendered.head
  const title = escapeHtml(head?.title || 'بولار ستار')
  const description = escapeHtml(head?.description || '')
  const canonical = absolute(head?.path || pathname)
  const image = head?.image || `${SITE_URL}/logo.png`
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
  const headTags = [
    links,
    ...(pathname === '/'
      ? ['<link rel="preload" as="image" href="/images/DIV-18-960.opt.webp" imagesrcset="/images/DIV-18-640.opt.webp 640w, /images/DIV-18-960.opt.webp 960w, /images/DIV-18-1280.opt.webp 1280w, /images/DIV-18.opt.webp 1579w" imagesizes="100vw" fetchpriority="high" />']
      : []),
    `<link rel="canonical" href="${canonical}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:url" content="${canonical}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:locale" content="ar_SA" />`,
    `<meta property="og:type" content="${head?.type || 'website'}" />`,
    ...schemas.map((schema) => `<script type="application/ld+json">${JSON.stringify(schema)}</script>`),
  ].join('\n    ')
  let page = template
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${title}</title>`)
    .replace(/<meta name="description"[^>]*>/, `<meta name="description" content="${description}" />`)
    .replace('</head>', `    ${headTags}\n  </head>`)
    .replace('<div id="root"></div>', `<div id="root">${body}</div>`)
  const folder = pathname === '/' ? dist : path.join(dist, decodeURIComponent(pathname.replace(/^\//, '')))
  fs.mkdirSync(folder, { recursive: true })
  fs.writeFileSync(path.join(folder, 'index.html'), page)
  console.log('prerendered', pathname)
}

const urls = publicPaths.map((pathname) => `  <url><loc>${absolute(pathname)}</loc></url>`).join('\n')
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
fs.writeFileSync(path.join(dist, 'sitemap.xml'), sitemap)
fs.writeFileSync(path.resolve('public/sitemap.xml'), sitemap)
console.log('sitemap', publicPaths.length)

const missing = render('/this-page-does-not-exist')
const missingTitle = escapeHtml(missing.head?.title || 'الصفحة غير موجودة')
const missingDescription = escapeHtml(missing.head?.description || '')
const missingParts = splitHoisted(missing.html)
const missingHead = [
  missingParts.links,
  `<link rel="canonical" href="${absolute('/404')}" />`,
  `<meta property="og:title" content="${missingTitle}" />`,
  `<meta property="og:description" content="${missingDescription}" />`,
  `<meta property="og:url" content="${absolute('/404')}" />`,
  `<meta property="og:locale" content="ar_SA" />`,
  `<meta property="og:type" content="website" />`,
].join('\n    ')
const notFound = template
  .replace(/<title>[\s\S]*?<\/title>/, `<title>${missingTitle}</title>`)
  .replace(/<meta name="description"[^>]*>/, `<meta name="description" content="${missingDescription}" />`)
  .replace('</head>', `    ${missingHead}\n  </head>`)
  .replace('<div id="root"></div>', `<div id="root">${missingParts.body}</div>`)
fs.writeFileSync(path.join(dist, '404.html'), notFound)
console.log('prerendered 404')
