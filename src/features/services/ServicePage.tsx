import { Link, useLocation, useParams } from 'react-router-dom'
import { ArticleBody } from '../../components/ArticleBody.tsx'
import { ContactForm } from '../../components/ContactForm.tsx'
import { PageHero } from '../../components/PageHero.tsx'
import { Seo, faqSchema } from '../../components/Seo.tsx'
import { pages, serviceHref } from '../../content/paths.ts'
import { getService } from '../../content/services.ts'
import { SITE_URL, whatsappHref } from '../../content/site.ts'
import { useCopy, useLocalized, usePreferences } from '../../i18n/context.tsx'

export default function ServicePage() {
  const { slug = '' } = useParams()
  const { pathname } = useLocation()
  const copy = useCopy()
  const { locale } = usePreferences()
  const { company, services } = useLocalized()
  const found = getService(slug || pathname)
  const service = found ? services.find((item) => item.slug === found.slug) : undefined
  if (!service) {
    return (
      <section className="mx-auto max-w-3xl px-4 py-20">
        <h1 className="text-3xl font-extrabold">{copy.actions.serviceMissing}</h1>
        <Link to={pages.services} className="mt-4 inline-flex font-bold text-gold-deep">{copy.actions.backServices}</Link>
      </section>
    )
  }
  const body = [service.lead, ...(service.points ? [`## ${copy.services.highlights}\n${service.points.map((point) => `- ${point}`).join('\n')}`] : []), ...service.blocks.map((block) => {
    const lines = [`## ${block.title}`]
    if (block.text) lines.push(block.text)
    if (block.items) lines.push(block.items.map((item) => `- ${item}`).join('\n'))
    return lines.join('\n\n')
  })].join('\n\n')
  const crumbs = [
    { name: copy.nav.home, path: '/' },
    { name: copy.nav.services, path: pages.services },
    { name: service.title, path: serviceHref(service.slug) },
  ]
  const ask = locale === 'ar' ? `أرغب بالاستفسار عن: ${service.title}` : `I would like to ask about: ${service.title}`

  return (
    <>
      <Seo
        title={`${service.title} | ${company.short}`}
        description={service.description}
        path={serviceHref(service.slug)}
        image={service.image.jpg}
        imageAlt={service.title}
        crumbs={crumbs}
        jsonLd={[
          {
            '@context': 'https://schema.org',
            '@type': 'Service',
            name: service.title,
            description: service.description,
            url: `${SITE_URL}${serviceHref(service.slug)}`,
            image: `${SITE_URL}${service.image.jpg}`,
            provider: { '@type': 'HVACBusiness', '@id': `${SITE_URL}/#business`, name: company.name, telephone: company.phoneTel },
            areaServed: locale === 'ar' ? ['جدة', 'مكة المكرمة', 'المملكة العربية السعودية'] : ['Jeddah', 'Makkah', 'Saudi Arabia'],
            serviceType: service.title,
          },
          ...(service.faqs?.length ? [faqSchema(service.faqs)] : []),
        ]}
      />
      <PageHero
        eyebrow={copy.services.eyebrow}
        title={service.title}
        text={service.summary}
        image={service.image}
        crumbs={[
          { name: copy.nav.home, path: '/' },
          { name: copy.nav.services, path: pages.services },
          { name: service.menu, path: serviceHref(service.slug) },
        ]}
      />
      <section className="bg-paper py-16 md:py-20">
        <div className="shell grid gap-8 lg:grid-cols-[1.3fr_0.7fr]">
        <article className="rounded-[1.2rem] bg-white p-6 ring-1 ring-black/5 md:p-8">
          <ArticleBody text={body} />
          {service.faqs ? (
            <div className="mt-10 space-y-3">
              <h2 className="text-2xl font-extrabold">{copy.services.faqs}</h2>
              {service.faqs.map((item) => (
                <details key={item.q} className="faq rounded-2xl bg-paper p-4">
                  <summary className="cursor-pointer font-bold">{item.q}</summary>
                  <p className="mt-2 leading-8 text-muted">{item.a}</p>
                </details>
              ))}
            </div>
          ) : null}
        </article>
        <aside className="space-y-4">
          <div className="rounded-2xl border border-line bg-white p-6 border-s-4 border-s-gold">
            <p className="text-sm font-bold text-gold">{copy.services.ask}</p>
            <p className="mt-2 text-2xl font-extrabold text-ink">{company.phoneDisplay}</p>
            <a href={whatsappHref(ask)} className="btn btn-gold mt-4">{copy.actions.whatsapp}</a>
          </div>
          <ContactForm presetService={service.title} />
          <div className="rounded-[1.2rem] bg-white p-5 ring-1 ring-black/5">
            <h2 className="font-extrabold">{copy.actions.otherServices}</h2>
            <ul className="mt-3 space-y-2 text-sm">
              {services.filter((item) => item.slug !== service.slug).slice(0, 5).map((item) => (
                <li key={item.slug}><Link to={serviceHref(item.slug)} className="font-semibold hover:text-gold-deep">{item.menu}</Link></li>
              ))}
            </ul>
          </div>
        </aside>
        </div>
      </section>
    </>
  )
}
