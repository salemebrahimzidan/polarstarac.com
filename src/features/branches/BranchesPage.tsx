import { MapPin } from 'lucide-react'
import { pages } from '../../content/paths.ts'
import { PageHero } from '../../components/PageHero.tsx'
import { Seo } from '../../components/Seo.tsx'
import { mailHref, telHref, whatsappHref } from '../../content/site.ts'
import { photos } from '../../content/media.ts'
import { useCopy, useLocalized, usePreferences } from '../../i18n/context.tsx'

export default function BranchesPage() {
  const copy = useCopy()
  const { locale } = usePreferences()
  const { company, serviceAreas } = useLocalized()
  const crumbs = [{ name: copy.nav.home, path: '/' }, { name: copy.branches.title, path: pages.branches }]
  const join = locale === 'ar' ? '، ' : ', '
  return (
    <>
      <Seo title={copy.branches.seoTitle} description={copy.branches.seoDescription} path={pages.branches} crumbs={crumbs} />
      <PageHero title={copy.branches.title} text={copy.branches.lead} image={photos.city} crumbs={crumbs} />
      <section className="mx-auto max-w-6xl px-4 py-16">
        <article className="grid gap-6 rounded-3xl bg-white p-6 ring-1 ring-black/5 md:grid-cols-[1.2fr_0.8fr] md:p-8">
          <div>
            <p className="text-sm font-bold text-gold">{copy.branches.hq}</p>
            <h2 className="mt-2 text-3xl font-extrabold">{company.address}</h2>
            <p className="mt-2 text-lg">{company.addressDetail}</p>
            <p className="mt-4 leading-8 text-muted">{copy.branches.body}</p>
            <ul className="mt-5 space-y-2 font-semibold">
              <li><a href={telHref()}>{company.phoneDisplay} — {company.phoneTel}</a></li>
              <li><a href={whatsappHref()}>{copy.actions.whatsapp} {company.whatsapp}</a></li>
              <li><a href={mailHref()}>{company.email}</a></li>
              <li>{company.hours}</li>
              <li>{copy.branches.support}</li>
            </ul>
          </div>
          <a href={company.maps} target="_blank" rel="noreferrer" className="grid content-center rounded-3xl bg-ink p-6 text-white">
            <MapPin className="size-8 ice" />
            <p className="mt-3 text-xl font-extrabold">{copy.branches.openMap}</p>
            <p className="mt-2 text-sm text-white/75">{copy.branches.rating.replace('{reviews}', String(company.googleReviews))}</p>
          </a>
        </article>
        <h2 className="mt-14 text-2xl font-extrabold">{copy.branches.coverage}</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {serviceAreas.map((area) => (
            <article key={area.title} className="rounded-3xl bg-white p-5 ring-1 ring-black/5">
              <h3 className="text-xl font-extrabold">{area.title}</h3>
              <p className="text-sm text-gold">{area.subtitle}</p>
              <p className="mt-3 text-sm leading-7 text-muted">{area.items.join(join)}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}
