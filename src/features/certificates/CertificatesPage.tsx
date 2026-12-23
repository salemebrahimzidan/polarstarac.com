import { PageHero } from '../../components/PageHero.tsx'
import { Seo } from '../../components/Seo.tsx'
import { pages } from '../../content/paths.ts'
import { photos, warrantyLetters } from '../../content/media.ts'
import { SITE_URL } from '../../content/site.ts'
import { useCopy, useLocalized } from '../../i18n/context.tsx'

export default function CertificatesPage() {
  const copy = useCopy()
  const { partners, warranties } = useLocalized()
  const page = copy.certificates
  const crumbs = [{ name: copy.nav.home, path: '/' }, { name: page.title, path: pages.certificates }]

  return (
    <>
      <Seo
        title={page.seoTitle}
        description={page.seoDescription}
        path={pages.certificates}
        image={photos.copper.jpg}
        imageAlt={page.title}
        crumbs={crumbs}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: page.seoTitle,
          url: `${SITE_URL}${pages.certificates}`,
          inLanguage: 'ar-SA',
        }}
      />
      <PageHero
        title={page.title}
        text={page.lead}
        image={photos.copper}
        crumbs={crumbs}
      />
      <section className="bg-paper py-16 md:py-20">
        <div className="shell">
        <h2 className="text-3xl font-extrabold text-ink md:text-4xl">{page.materials}</h2>
        <p className="mt-4 max-w-3xl leading-8 text-muted">{page.materialsText}</p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {partners.map((partner) => (
            <article key={partner.mark} className="panel flex flex-col items-center px-5 py-6 text-center">
              <img src={encodeURI(partner.logo)} alt={page.logoAlt.replace('{name}', partner.name)} width={180} height={80} className="h-16 w-auto object-contain" />
              <p className="mt-4 font-bold">{partner.name}</p>
              <p className="mt-1 text-sm text-muted">{partner.note}</p>
            </article>
          ))}
        </div>
        <article className="mt-10 rounded-2xl border border-line bg-white p-8 border-s-4 border-s-gold">
          <p className="eyebrow">{page.badge}</p>
          <h2 className="mt-5 text-2xl font-extrabold text-ink">{page.badgeTitle}</h2>
          <p className="mt-3 leading-8 text-muted">{page.badgeText}</p>
        </article>
        <h2 className="mt-12 text-3xl font-extrabold text-ink">{page.letterTitle}</h2>
        <p className="mt-4 max-w-3xl leading-8 text-muted">{page.letterText}</p>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {warrantyLetters.map((src, index) => (
            <img key={src} src={src} alt={page.letterAlt.replace('{page}', String(index + 1))} width={480} height={680} loading="lazy" className="w-full rounded-[1.2rem] bg-white ring-1 ring-black/5" />
          ))}
        </div>
        <h2 className="mt-12 text-3xl font-extrabold text-ink">{page.warranties}</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {warranties.map((item) => (
            <article key={item.title} className="rounded-[1.2rem] bg-white p-6 ring-1 ring-black/5">
              <h3 className="text-xl font-extrabold text-ink">{item.title}</h3>
              <p className="mt-1 font-bold text-gold">{item.period}</p>
              <ul className="mt-3 space-y-1 text-sm leading-7 text-muted">{item.items.map((point) => <li key={point}>{point}</li>)}</ul>
            </article>
          ))}
        </div>
        </div>
      </section>
    </>
  )
}
