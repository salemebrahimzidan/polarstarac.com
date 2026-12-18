import { Link, useLocation, useParams } from 'react-router-dom'
import { ArticleBody } from '../../components/ArticleBody.tsx'
import { PageHero } from '../../components/PageHero.tsx'
import { Seo } from '../../components/Seo.tsx'
import { pages, serviceHref } from '../../content/paths.ts'
import { getService } from '../../content/services.ts'
import { mailHref, telHref, whatsappHref } from '../../content/site.ts'
import { useCopy, useLocalized } from '../../i18n/context.tsx'

export default function ServicePage() {
  const { slug = '' } = useParams()
  const { pathname } = useLocation()
  const copy = useCopy()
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
    { name: service.menu, path: serviceHref(service.slug) },
  ]

  return (
    <>
      <Seo
        title={`${service.title} - ${company.short}`}
        description={service.description}
        path={serviceHref(service.slug)}
        image={service.image.jpg}
        crumbs={crumbs}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: service.title,
          description: service.description,
          provider: { '@type': 'HVACBusiness', name: company.name, telephone: company.phoneTel },
          areaServed: 'Jeddah and Makkah',
        }}
      />
      <PageHero eyebrow={copy.services.eyebrow} title={service.title} text={service.summary} image={service.image} crumbs={crumbs} />
      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-16 lg:grid-cols-[1.3fr_0.7fr]">
        <article className="rounded-3xl bg-white p-6 ring-1 ring-black/5 md:p-8">
          <ArticleBody text={body} />
          {service.faqs ? (
            <div className="mt-10 space-y-3">
              <h2 className="text-2xl font-extrabold">{copy.services.faqs}</h2>
              {service.faqs.map((item) => (
                <details key={item.q} className="rounded-2xl bg-paper p-4">
                  <summary className="cursor-pointer font-bold">{item.q}</summary>
                  <p className="mt-2 leading-8 text-muted">{item.a}</p>
                </details>
              ))}
            </div>
          ) : null}
        </article>
        <aside className="space-y-4">
          <div className="rounded-3xl bg-white p-6 ring-1 ring-black/5">
            <h2 className="text-xl font-extrabold">{copy.nav.contact}</h2>
            <ul className="mt-4 space-y-3 text-sm leading-7">
              <li>
                <a href={company.maps} target="_blank" rel="noreferrer" className="font-extrabold hover:text-gold-deep">{company.address}</a>
                <p className="text-muted">{company.addressDetail}</p>
              </li>
              <li>
                <a href={telHref()} className="font-extrabold hover:text-gold-deep">{company.phoneDisplay} {copy.contact.call.replace('{phone}', company.phoneTel)}</a>
              </li>
              <li>
                <a href={whatsappHref()} className="font-extrabold hover:text-gold-deep">{copy.actions.whatsapp} {company.whatsapp}</a>
              </li>
              <li className="text-muted">{company.hours}</li>
              <li>
                <a href={mailHref()} className="font-extrabold hover:text-gold-deep">{company.email}</a>
              </li>
              <li className="font-bold text-gold-deep">{company.reply}</li>
            </ul>
          </div>
          <div className="rounded-3xl bg-white p-5 ring-1 ring-black/5">
            <h2 className="font-extrabold">{copy.actions.otherServices}</h2>
            <ul className="mt-3 space-y-2 text-sm">
              {services.filter((item) => item.slug !== service.slug).slice(0, 5).map((item) => (
                <li key={item.slug}><Link to={serviceHref(item.slug)} className="font-semibold hover:text-gold-deep">{item.menu}</Link></li>
              ))}
            </ul>
          </div>
        </aside>
      </section>
    </>
  )
}
