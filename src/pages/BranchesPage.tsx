import { PageIntro } from '../components/PageIntro.tsx'
import { Seo } from '../components/Seo.tsx'
import { pages } from '../content/paths.ts'
import { serviceAreas } from '../content/projects.ts'
import { company, mailHref, telHref, whatsappHref } from '../content/site.ts'

export default function BranchesPage() {
  return (
    <>
      <Seo
        title="فروعنا | شركة بولار ستار للتكييف والمقاولات بجدة"
        description="المقر الرئيسي لبولار ستار في جدة شارع التحلية حي الأندلس، ونطاق الخدمة في جدة ومكة المكرمة."
        path={pages.branches}
        crumbs={[{ name: 'الرئيسية', path: '/' }, { name: 'فروعنا', path: pages.branches }]}
      />
      <PageIntro title="فروعنا" text="المقر المنشور للشركة ونطاق الخدمة في جدة ومكة المكرمة." />
      <section className="shell py-14">
        <article className="panel p-6 md:p-8">
          <p className="text-sm font-bold text-gold">المقر الرئيسي</p>
          <h2 className="mt-2 text-3xl font-extrabold">{company.address}</h2>
          <p className="mt-2 text-lg">{company.addressDetail}</p>
          <ul className="mt-5 space-y-2 font-semibold">
            <li><a href={telHref()}>{company.phoneDisplay}</a></li>
            <li><a href={whatsappHref()}>واتساب {company.whatsapp}</a></li>
            <li><a href={mailHref()}>{company.email}</a></li>
            <li>{company.hours}</li>
            <li><a href={company.maps} target="_blank" rel="noreferrer">الخريطة — {company.googleRating} من {company.googleReviews} تقييمًا</a></li>
          </ul>
        </article>
        <h2 className="mt-12 text-2xl font-extrabold">نطاق الخدمة</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {serviceAreas.map((area) => (
            <article key={area.title} className="panel p-5">
              <h3 className="text-xl font-extrabold">{area.title}</h3>
              <p className="text-sm text-gold">{area.subtitle}</p>
              <p className="mt-3 text-sm leading-7 text-muted">{area.items.join('، ')}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}
