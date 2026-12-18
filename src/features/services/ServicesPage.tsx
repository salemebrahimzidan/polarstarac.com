import { Link } from 'react-router-dom'
import { PageHero } from '../../components/PageHero.tsx'
import { Seo } from '../../components/Seo.tsx'
import { pages, serviceHref } from '../../content/paths.ts'
import { photos } from '../../content/media.ts'
import { useCopy, useLocalized } from '../../i18n/context.tsx'

export default function ServicesPage() {
  const copy = useCopy()
  const { services, workSteps } = useLocalized()
  const crumbs = [{ name: copy.nav.home, path: '/' }, { name: copy.services.title, path: pages.services }]
  return (
    <>
      <Seo title={copy.services.seoTitle} description={copy.services.seoDescription} path={pages.services} crumbs={crumbs} />
      <PageHero title={copy.services.title} text={copy.services.lead} image={photos.industrial} crumbs={crumbs} />
      <section className="shell py-16">
        <div className="grid gap-4 md:grid-cols-2">
          {services.map((service, index) => (
            <Link key={service.slug} to={serviceHref(service.slug)} className="panel p-6 transition hover:-translate-y-1 hover:shadow-xl">
              <p className="text-sm font-extrabold text-gold">{String(index + 1).padStart(2, '0')}</p>
              <h2 className="mt-2 text-xl font-extrabold">{service.title}</h2>
              <p className="mt-2 leading-7 text-muted">{service.summary}</p>
            </Link>
          ))}
        </div>
        <h2 className="mt-14 text-2xl font-extrabold">{copy.services.how}</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {workSteps.map((step, index) => (
            <article key={step.title} className="rounded-3xl bg-ink p-6 text-white">
              <p className="ice">{index + 1}</p>
              <h3 className="mt-2 text-xl font-extrabold">{step.title}</h3>
              <p className="mt-2 leading-7 text-white/75">{step.text}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}
