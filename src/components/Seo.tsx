import { useEffect } from 'react'
import { SITE_URL, company } from '../content/site.ts'
import { usePreferences } from '../i18n/context.tsx'

type Crumb = { name: string; path: string }

type Props = {
  title: string
  description: string
  path: string
  image?: string
  type?: 'website' | 'article'
  crumbs?: Crumb[]
  jsonLd?: Record<string, unknown> | Record<string, unknown>[]
}

export type HeadSnapshot = {
  title: string
  description: string
  path: string
  image?: string
  type: 'website' | 'article'
  crumbs?: Crumb[]
  jsonLd?: Props['jsonLd']
}

export let headSnapshot: HeadSnapshot | null = null

export function resetHead() {
  headSnapshot = null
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

export function Seo({ title, description, path, image, type = 'website', crumbs, jsonLd }: Props) {
  const { locale } = usePreferences()
  const absoluteImage = image ? (image.startsWith('http') ? image : `${SITE_URL}${image}`) : undefined
  if (typeof document === 'undefined') {
    headSnapshot = { title, description, path, image: absoluteImage, type, crumbs, jsonLd }
  }
  useEffect(() => {
    const url = `${SITE_URL}${path}`
    document.title = title
    document.documentElement.lang = locale
    document.documentElement.dir = locale === 'ar' ? 'rtl' : 'ltr'
    upsertMeta('name', 'description', description)
    upsertMeta('property', 'og:title', title)
    upsertMeta('property', 'og:description', description)
    upsertMeta('property', 'og:type', type)
    upsertMeta('property', 'og:url', url)
    upsertMeta('property', 'og:locale', locale === 'ar' ? 'ar_SA' : 'en_US')
    upsertMeta('property', 'og:site_name', company.name)
    upsertMeta('name', 'twitter:card', 'summary_large_image')
    upsertMeta('name', 'twitter:title', title)
    upsertMeta('name', 'twitter:description', description)
    if (absoluteImage) {
      upsertMeta('property', 'og:image', absoluteImage)
      upsertMeta('name', 'twitter:image', absoluteImage)
    }

    let canonical = document.head.querySelector('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.setAttribute('rel', 'canonical')
      document.head.appendChild(canonical)
    }
    canonical.setAttribute('href', url)

    const schemas: Record<string, unknown>[] = []
    if (crumbs && crumbs.length > 0) {
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: crumbs.map((crumb, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: crumb.name,
          item: `${SITE_URL}${crumb.path}`,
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
  }, [title, description, path, image, type, crumbs, jsonLd, locale])

  return null
}

export function organizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'HVACBusiness',
    name: company.name,
    url: SITE_URL,
    telephone: company.phoneTel,
    email: company.email,
    image: `${SITE_URL}/logo.png`,
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${company.address}، ${company.addressDetail}`,
      addressLocality: 'جدة',
      addressCountry: 'SA',
    },
    openingHours: 'Sa-Th 07:00-22:00',
    areaServed: ['جدة', 'مكة المكرمة'],
    sameAs: [
      'https://www.facebook.com/Polarstarhvac',
      'https://www.instagram.com/polar_star_hvac',
      'https://www.tiktok.com/@polarstarhvac',
      'https://www.linkedin.com/company/146744192/',
      'https://www.youtube.com/@polarstar_hvac',
      'https://x.com/PolarStarHvac',
    ],
  }
}
