import { MapPin } from 'lucide-react'
import { pages } from '../../content/paths.ts'
import { PageHero } from '../../components/PageHero.tsx'
import { Seo } from '../../components/Seo.tsx'
import { serviceAreas } from '../../content/projects.ts'
import { company, mailHref, telHref, whatsappHref } from '../../content/site.ts'
import { photos } from '../../content/media.ts'

export default function BranchesPage() {
  return (
    <>
      <Seo
        title="فروعنا | شركة بولار ستار للتكييف والمقاولات بجدة"
        description="المقر الرئيسي لبولار ستار في جدة شارع التحلية حي الأندلس، ونطاق الخدمة في جدة ومكة المكرمة."
        path={pages.branches}
        crumbs={[{ name: 'الرئيسية', path: '/' }, { name: 'فروعنا', path: pages.branches }]}
      />
      <PageHero
        title="فروعنا"
        text="شبكة تغطية لخدمتك في جدة ومكة. أينما كنت ضمن نطاق أعمالنا، تواصل معنا وابدأ مشروعك بثقة."
        image={photos.city}
        crumbs={[{ name: 'الرئيسية', path: '/' }, { name: 'فروعنا', path: pages.branches }]}
      />
      <section className="bg-paper py-16 md:py-20">
        <div className="shell">
        <article className="grid gap-6 rounded-[1.2rem] bg-white p-6 ring-1 ring-black/5 md:grid-cols-[1.2fr_0.8fr] md:p-8">
          <div>
            <p className="eyebrow">المقر الرئيسي</p>
            <h2 className="mt-5 text-3xl font-extrabold text-ink">جدة – شارع التحلية، حي الأندلس</h2>
            <p className="mt-2 text-lg">{company.addressDetail}</p>
            <p className="mt-4 leading-8 text-muted">
              هذا هو العنوان المنشور للشركة. صفحة الفروع في الموقع المرجعي لا تعرض عناوين شوارع إضافية لفروع مستقلة، بينما تغطي الأعمال أحياء ومشاريع جدة ومكة المكرمة.
            </p>
            <ul className="mt-5 space-y-2 font-semibold">
              <li><a href={telHref()}>{company.phoneDisplay} — {company.phoneTel}</a></li>
              <li><a href={whatsappHref()}>واتساب {company.whatsapp}</a></li>
              <li><a href={mailHref()}>{company.email}</a></li>
              <li>{company.hours}</li>
              <li>دعم فني 24/7</li>
            </ul>
          </div>
          <a href={company.maps} target="_blank" rel="noreferrer" className="grid content-center rounded-2xl border border-line bg-paper p-6 border-s-4 border-s-gold">
            <MapPin className="size-8 text-gold" />
            <p className="mt-3 text-xl font-extrabold text-ink">افتح الموقع على الخريطة</p>
            <p className="mt-2 text-sm text-muted">خرائط جوجل — تقييم 5.0 من {company.googleReviews} عميلًا</p>
          </a>
        </article>
        <h2 className="mt-14 text-3xl font-extrabold text-ink">نطاق الخدمة المنشور</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {serviceAreas.map((area) => (
            <article key={area.title} className="rounded-[1.2rem] bg-white p-5 ring-1 ring-black/5">
              <h3 className="text-xl font-extrabold text-ink">{area.title}</h3>
              <p className="text-sm font-bold text-gold">{area.subtitle}</p>
              <p className="mt-3 text-sm leading-7 text-muted">{area.items.join('، ')}</p>
            </article>
          ))}
        </div>
        </div>
      </section>
    </>
  )
}
