import { PageIntro } from '../components/PageIntro.tsx'
import { Seo } from '../components/Seo.tsx'
import { pages } from '../content/paths.ts'
import { faqPageItems, homeFaqs } from '../content/site.ts'

const items = [...faqPageItems, ...homeFaqs]

export default function FaqPage() {
  return (
    <>
      <Seo
        title="الأسئلة الشائعة - شركة بولار ستار للتكييف والمقاولات"
        description="إجابات عن توريد وتركيب وصيانة أنظمة التكييف المركزي وVRF في جدة ومكة."
        path={pages.faq}
        crumbs={[{ name: 'الرئيسية', path: '/' }, { name: 'الأسئلة الشائعة', path: pages.faq }]}
      />
      <PageIntro title="الأسئلة الشائعة" text="إجابات من بيانات الموقع عن التكييف المركزي والصيانة وأنظمة VRF." />
      <section className="shell max-w-3xl space-y-3 py-14">
        {items.map((item) => (
          <details key={item.q} className="panel p-4">
            <summary className="cursor-pointer font-extrabold">{item.q}</summary>
            <p className="mt-3 leading-8 text-muted">{item.a}</p>
          </details>
        ))}
      </section>
    </>
  )
}
