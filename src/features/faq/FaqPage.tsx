import { pages } from '../../content/paths.ts'
import { PageHero } from '../../components/PageHero.tsx'
import { Seo } from '../../components/Seo.tsx'
import { photos } from '../../content/media.ts'
import { useCopy, useLocalized } from '../../i18n/context.tsx'

export default function FaqPage() {
  const copy = useCopy()
  const { faqPageItems, homeFaqs } = useLocalized()
  const items = [...faqPageItems, ...homeFaqs]
  const crumbs = [{ name: copy.nav.home, path: '/' }, { name: copy.faq.title, path: pages.faq }]

  return (
    <>
      <Seo
        title={copy.faq.seoTitle}
        description={copy.faq.seoDescription}
        path={pages.faq}
        crumbs={crumbs}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: items.map((item) => ({
            '@type': 'Question',
            name: item.q,
            acceptedAnswer: { '@type': 'Answer', text: item.a },
          })),
        }}
      />
      <PageHero title={copy.faq.title} text={copy.faq.lead} image={photos.office} crumbs={crumbs} />
      <section className="bg-paper py-16">
        <div className="shell max-w-3xl space-y-3">
        {items.map((item) => (
          <details key={item.q} className="faq panel p-5">
            <summary className="cursor-pointer font-extrabold">{item.q}</summary>
            <p className="mt-3 leading-8 text-muted">{item.a}</p>
          </details>
        ))}
        </div>
      </section>
    </>
  )
}
