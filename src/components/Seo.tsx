import { useEffect } from 'react'
import { SITE_URL, company, socials } from '../content/site.ts'
import { usePreferences } from '../i18n/context.tsx'

type Crumb = { name: string; path: string }

type Props = {
  title: string
  description: string
  path: string
  image?: string
  imageAlt?: string
  type?: 'website' | 'article'
  crumbs?: Crumb[]
  jsonLd?: Record<string, unknown> | Record<string, unknown>[]
  noindex?: boolean
}

export type HeadSnapshot = {
  title: string
  description: string
  path: string
  image?: string
  imageAlt?: string
  type: 'website' | 'article'
  crumbs?: Crumb[]
  jsonLd?: Props['jsonLd']
  noindex?: boolean
}

export let headSnapshot: HeadSnapshot | null = null

export function resetHead() {
  headSnapshot = null
}

export function canonicalUrl(path: string) {
  return path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}`
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function upsertLink(rel: string, href: string, extra?: Record<string, string>) {
  const selector = extra?.hreflang
    ? `link[rel="${rel}"][hreflang="${extra.hreflang}"]`
    : `link[rel="${rel}"]`
  let el = document.head.querySelector(selector)
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', rel)
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
  if (extra) {
    for (const [key, value] of Object.entries(extra)) el.setAttribute(key, value)
  }
}

export function Seo({ title, description, path, image, imageAlt, type = 'website', crumbs, jsonLd, noindex = false }: Props) {
  const { locale } = usePreferences()
  const absoluteImage = image ? (image.startsWith('http') ? image : `${SITE_URL}${image}`) : `${SITE_URL}/logo.png`
  if (typeof document === 'undefined') {
    headSnapshot = { title, description, path, image: absoluteImage, imageAlt, type, crumbs, jsonLd, noindex }
  }
  useEffect(() => {
    const url = canonicalUrl(path)
    document.title = title
    document.documentElement.lang = locale
    document.documentElement.dir = locale === 'ar' ? 'rtl' : 'ltr'
    upsertMeta('name', 'description', description)
    upsertMeta('name', 'robots', noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1')
    upsertMeta('name', 'googlebot', noindex ? 'noindex, nofollow' : 'index, follow')
    upsertMeta('name', 'author', company.name)
    upsertMeta('name', 'geo.region', 'SA-02')
    upsertMeta('name', 'geo.placename', 'Jeddah')
    upsertMeta('name', 'language', locale === 'ar' ? 'Arabic' : 'English')
    upsertMeta('property', 'og:title', title)
    upsertMeta('property', 'og:description', description)
    upsertMeta('property', 'og:type', type)
    upsertMeta('property', 'og:url', url)
    upsertMeta('property', 'og:locale', locale === 'ar' ? 'ar_SA' : 'en_US')
    upsertMeta('property', 'og:site_name', company.name)
    upsertMeta('property', 'og:image', absoluteImage)
    upsertMeta('property', 'og:image:alt', imageAlt || title)
    upsertMeta('name', 'twitter:card', 'summary_large_image')
    upsertMeta('name', 'twitter:title', title)
    upsertMeta('name', 'twitter:description', description)
    upsertMeta('name', 'twitter:image', absoluteImage)
    upsertMeta('name', 'twitter:image:alt', imageAlt || title)

    if (noindex) {
      document.head.querySelector('link[rel="canonical"]')?.remove()
    } else {
      upsertLink('canonical', url)
      upsertLink('alternate', url, { hreflang: 'ar-SA' })
      upsertLink('alternate', url, { hreflang: 'x-default' })
    }

    const schemas: Record<string, unknown>[] = []
    if (crumbs && crumbs.length > 0) {
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: crumbs.map((crumb, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: crumb.name,
          item: canonicalUrl(crumb.path),
        })),
      })
    }
    if (jsonLd) schemas.push(...(Array.isArray(jsonLd) ? jsonLd : [jsonLd]))

    const script = document.createElement('script')
    script.type = 'application/ld+json'
    script.dataset.seo = 'page'
    script.text = JSON.stringify(schemas.length === 1 ? schemas[0] : schemas)
    document.head.querySelectorAll('script[data-seo="page"]').forEach((node) => node.remove())
    if (schemas.length > 0) document.head.appendChild(script)

    return () => {
      script.remove()
    }
  }, [title, description, path, image, imageAlt, type, crumbs, jsonLd, locale, noindex, absoluteImage])

  return null
}

export function organizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': ['HVACBusiness', 'LocalBusiness'],
    '@id': `${SITE_URL}/#business`,
    name: company.name,
    alternateName: ['Polar Star', 'بولار ستار', company.english],
    url: SITE_URL,
    logo: `${SITE_URL}/logo.png`,
    image: [`${SITE_URL}/logo.png`, `${SITE_URL}/images/DIV-18.opt.webp`],
    telephone: company.phoneTel,
    email: company.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${company.address}، ${company.addressDetail}`,
      addressLocality: 'جدة',
      addressRegion: 'مكة المكرمة',
      addressCountry: 'SA',
    },
    hasMap: company.maps,
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Saturday', 'Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday'],
      opens: '07:00',
      closes: '22:00',
    },
    areaServed: [
      { '@type': 'City', name: 'جدة' },
      { '@type': 'City', name: 'مكة المكرمة' },
      { '@type': 'Country', name: 'المملكة العربية السعودية' },
    ],
    currenciesAccepted: 'SAR',
    knowsLanguage: ['ar', 'en'],
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: company.googleRating,
      reviewCount: company.googleReviews,
      bestRating: '5',
      worstRating: '1',
    },
    sameAs: socials.map((item) => item.href),
  }
}

export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    name: company.name,
    url: SITE_URL,
    inLanguage: 'ar-SA',
    publisher: { '@id': `${SITE_URL}/#business` },
  }
}

export function faqSchema(items: readonly { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  }
}
