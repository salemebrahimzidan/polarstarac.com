import { PageHero } from '../../components/PageHero.tsx'
import { Seo } from '../../components/Seo.tsx'
import { pages } from '../../content/paths.ts'
import { photos, warrantyLetters } from '../../content/media.ts'
import { useCopy, useLocalized } from '../../i18n/context.tsx'

export default function CertificatesPage() {
  const copy = useCopy()
  const { partners, warranties } = useLocalized()
  const crumbs = [{ name: copy.nav.home, path: '/' }, { name: copy.certificates.title, path: pages.certificates }]
  return (
    <>
      <Seo title={copy.certificates.seoTitle} description={copy.certificates.seoDescription} path={pages.certificates} crumbs={crumbs} />
      <PageHero title={copy.certificates.title} text={copy.certificates.lead} image={photos.pipes} crumbs={crumbs} />
      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-3xl font-extrabold">{copy.certificates.materials}</h2>
        <p className="mt-3 max-w-3xl leading-8 text-muted">{copy.certificates.materialsText}</p>
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {partners.map((partner) => (
            <article key={partner.mark} className="panel flex flex-col items-center px-5 py-6 text-center">
              <img src={encodeURI(partner.logo)} alt={copy.certificates.logoAlt.replace('{name}', partner.name)} width={180} height={80} className="keep-light h-16 w-auto rounded-lg bg-white object-contain px-2" />
              <p className="mt-4 font-bold">{partner.name}</p>
              <p className="mt-1 text-sm text-muted">{partner.note}</p>
            </article>
          ))}
        </div>
        <article className="mt-10 rounded-3xl bg-ink p-8 text-white">
          <p className="text-sm font-bold ice">{copy.certificates.badge}</p>
          <h2 className="mt-2 text-2xl font-extrabold">{copy.certificates.badgeTitle}</h2>
          <p className="mt-3 leading-8 text-white/80">{copy.certificates.badgeText}</p>
        </article>
        <h2 className="mt-12 text-3xl font-extrabold">{copy.certificates.letterTitle}</h2>
        <p className="mt-3 max-w-3xl leading-8 text-muted">{copy.certificates.letterText}</p>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {warrantyLetters.map((src, index) => (
            <img key={src} src={src} alt={copy.certificates.letterAlt.replace('{page}', String(index + 1))} width={480} height={680} loading="lazy" className="keep-light w-full rounded-2xl bg-white ring-1 ring-black/5" />
          ))}
        </div>
        <h2 className="mt-12 text-3xl font-extrabold">{copy.certificates.warranties}</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {warranties.map((item) => (
            <article key={item.title} className="rounded-3xl bg-white p-6 ring-1 ring-black/5">
              <h3 className="text-xl font-extrabold">{item.title}</h3>
              <p className="mt-1 font-bold text-gold">{item.period}</p>
              <ul className="mt-3 space-y-1 text-sm leading-7 text-muted">{item.items.map((point) => <li key={point}>{point}</li>)}</ul>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}
