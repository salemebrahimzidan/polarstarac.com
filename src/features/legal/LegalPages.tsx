import { PageHero } from '../../components/PageHero.tsx'
import { pages } from '../../content/paths.ts'
import { Seo } from '../../components/Seo.tsx'
import { photos } from '../../content/media.ts'
import { useCopy, useLocalized } from '../../i18n/context.tsx'

export function PrivacyPage() {
  const copy = useCopy()
  const { company, privacySections } = useLocalized()
  const crumbs = [{ name: copy.nav.home, path: '/' }, { name: copy.legal.privacyTitle, path: pages.privacy }]

  return (
    <>
      <Seo title={`${copy.legal.privacyTitle} | ${company.short}`} description={copy.legal.privacyDescription} path={pages.privacy} image={photos.warehouse.jpg} imageAlt={copy.legal.privacyTitle} crumbs={crumbs} />
      <PageHero title={copy.legal.privacyTitle} text={copy.legal.privacyLead} image={photos.warehouse} crumbs={crumbs} />
      <article className="prose-page">
        <p>{copy.legal.privacyIntro}</p>
        {privacySections.map((section) => (
          <section key={section.title}>
            <h2>{section.title}</h2>
            <p>{section.text}</p>
          </section>
        ))}
        <h2>{copy.legal.contactTitle}</h2>
        <p>{company.phoneTel} — {company.email} — {company.address}. {company.hours}.</p>
      </article>
    </>
  )
}

export function TermsPage() {
  const copy = useCopy()
  const { company, termsSections } = useLocalized()
  const crumbs = [{ name: copy.nav.home, path: '/' }, { name: copy.legal.termsTitle, path: pages.terms }]

  return (
    <>
      <Seo title={`${copy.legal.termsTitle} | ${company.short}`} description={copy.legal.termsDescription} path={pages.terms} image={photos.pipes.jpg} imageAlt={copy.legal.termsTitle} crumbs={crumbs} />
      <PageHero title={copy.legal.termsTitle} text={copy.legal.termsLead} image={photos.pipes} crumbs={crumbs} />
      <article className="prose-page">
        {termsSections.map((section) => (
          <section key={section.title}>
            <h2>{section.title}</h2>
            <p>{section.text}</p>
          </section>
        ))}
        <p>{company.english}</p>
      </article>
    </>
  )
}
