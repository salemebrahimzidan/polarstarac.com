import { pages } from '../../content/paths.ts'
import { PageHero } from '../../components/PageHero.tsx'
import { Seo } from '../../components/Seo.tsx'
import { faqPageItems, homeFaqs } from '../../content/site.ts'
import { photos } from '../../content/media.ts'

const items = [...faqPageItems, ...homeFaqs]

export default function FaqPage() {
  return (
    <>
      <Seo
        title="أسئلة شائعة عن التكييف في جدة | بولار ستار"
        description="أسئلة شائعة عن توريد VRF وصيانة التكييف المركزي وخدمات مقاولات التكييف لدى بولار ستار."
        path={pages.faq}
        crumbs={[{ name: 'الرئيسية', path: '/' }, { name: 'الأسئلة الشائعة', path: pages.faq }]}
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
      <PageHero title="الأسئلة الشائعة" text="إجابات منشورة حول خدمات التكييف المركزي وVRF في جدة ومكة." image={photos.office} crumbs={[{ name: 'الرئيسية', path: '/' }, { name: 'الأسئلة الشائعة', path: pages.faq }]} />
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
