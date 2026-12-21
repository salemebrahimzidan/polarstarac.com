import { MapPin } from 'lucide-react'
import { pages } from '../../content/paths.ts'
import { PageHero } from '../../components/PageHero.tsx'
import { Seo, organizationSchema } from '../../components/Seo.tsx'
import { ServiceAreaCards } from '../../components/ServiceAreaCards.tsx'
import { SITE_URL, mailHref, telHref, whatsappHref } from '../../content/site.ts'
import { photos } from '../../content/media.ts'
import { useCopy, useLocalized } from '../../i18n/context.tsx'

export default function BranchesPage() {
  const copy = useCopy()
  const { company } = useLocalized()
  const page = copy.branches
  const crumbs = [{ name: copy.nav.home, path: '/' }, { name: page.title, path: pages.branches }]

  return (
    <>
      <Seo
        title={page.seoTitle}
        description={page.seoDescription}
        path={pages.branches}
        image={photos.city.jpg}
        imageAlt={page.title}
        crumbs={crumbs}
        jsonLd={[
          organizationSchema(),
          {
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            name: page.seoTitle,
            url: `${SITE_URL}${pages.branches}`,
            inLanguage: 'ar-SA',
            about: { '@id': `${SITE_URL}/#business` },
          },
        ]}
      />
      <PageHero
        title={page.title}
        text={page.lead}
        image={photos.city}
        crumbs={crumbs}
      />
      <section className="bg-paper py-16 md:py-20">
        <div className="shell">
        <article className="grid gap-6 rounded-[1.2rem] bg-white p-6 ring-1 ring-black/5 md:grid-cols-[1.2fr_0.8fr] md:p-8">
          <div>
            <p className="eyebrow">{page.hq}</p>
            <h2 className="mt-5 text-3xl font-extrabold text-ink">{company.address}</h2>
            <p className="mt-2 text-lg">{company.addressDetail}</p>
            <p className="mt-4 leading-8 text-muted">
              {page.body}
            </p>
            <ul className="mt-5 space-y-2 font-semibold">
              <li><a href={telHref()}>{company.phoneDisplay} — {company.phoneTel}</a></li>
              <li><a href={whatsappHref()}>{copy.actions.whatsapp} {company.whatsapp}</a></li>
              <li><a href={mailHref()}>{company.email}</a></li>
              <li>{company.hours}</li>
              <li>{page.support}</li>
            </ul>
          </div>
          <a href={company.maps} target="_blank" rel="noreferrer" className="grid content-center rounded-2xl border border-line bg-paper p-6 border-s-4 border-s-gold">
            <MapPin className="size-8 text-gold" />
            <p className="mt-3 text-xl font-extrabold text-ink">{page.openMap}</p>
            <p className="mt-2 text-sm text-muted">{page.rating.replace('{reviews}', String(company.googleReviews))}</p>
          </a>
        </article>
        <h2 className="mt-14 text-3xl font-extrabold text-ink">{page.coverage}</h2>
        <div className="mt-6">
          <ServiceAreaCards />
        </div>
        </div>
      </section>
    </>
  )
}
