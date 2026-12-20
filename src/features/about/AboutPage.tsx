import { pages } from '../../content/paths.ts'
import { PageHero } from '../../components/PageHero.tsx'
import { Seo } from '../../components/Seo.tsx'
import { RatingStars } from '../../components/RatingStars.tsx'
import { StatFigure } from '../../components/StatFigure.tsx'
import { aboutTimeline, company, stats, values } from '../../content/site.ts'
import { photos } from '../../content/media.ts'

export default function AboutPage() {
  return (
    <>
      <Seo
        title="من نحن - شركة بولار ستار للتكييف والمقاولات"
        description="بولار ستار شركة هندسية متخصصة في تصميم وتنفيذ أنظمة التكييف والتبريد للقطاعات السكنية والتجارية والصناعية."
        path={pages.about}
        crumbs={[{ name: 'الرئيسية', path: '/' }, { name: 'من نحن', path: pages.about }]}
      />
      <PageHero
        eyebrow={company.english}
        title="من نحن"
        text="بولار ستار: وجهتك الاولي في تنفيذ مشاريع التكييف والمقاولات. رحلة تأسست على الخبرة والاحتراف."
        image={photos.engineering}
        crumbs={[{ name: 'الرئيسية', path: '/' }, { name: 'من نحن', path: pages.about }]}
      />
      <section className="bg-paper py-16 md:py-24">
        <div className="shell grid items-start gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div className="space-y-4 leading-8 text-charcoal">
            <h2 className="text-3xl font-extrabold leading-snug text-ink md:text-4xl">نحن لا نُركّب أنظمة فقط، نصنع راحة تدوم</h2>
            <p>
              بولار ستار للأنظمة المتكاملة شركة هندسية متخصصة في تصميم وتنفيذ أنظمة التكييف والتبريد للقطاعات السكنية والتجارية والصناعية. منذ تأسيسها وحتى اليوم، تستند إلى فلسفة واضحة: الجودة لا تتجزأ، والثقة تُبنى مشروعًا تلو الآخر.
            </p>
            <p>نمتلك فريقًا من المهندسين والفنيين المعتمدين، ونعتمد أحدث التقنيات لضمان أعلى كفاءة وأطول عمر افتراضي. نقدم تقنيات مثل VRF وVRV: أنظمة متطورة، فريق فني متخصص، وخدمات شاملة.</p>
            <p>في بولار ستار نؤمن بأن نجاح كل مشروع يعكس جودة أعمالنا وثقة عملائنا. لذلك نحرص على تقديم حلول متكاملة من التصميم إلى التنفيذ وتسليم المشروع مع كافة الضمانات.</p>
          </div>
          <aside className="grid gap-4">
            <article className="rounded-2xl border border-line bg-paper p-6 border-s-4 border-s-gold">
              <h2 className="text-xl font-extrabold text-ink">رسالتنا</h2>
              <p className="mt-2 leading-8 text-muted">تقديم حلول تكييف وتبريد متكاملة بأعلى معايير الجودة العالمية، مع الالتزام بالمواعيد وخدمة ما بعد البيع المتميزة.</p>
            </article>
            <article className="rounded-2xl border border-line bg-paper p-6 border-s-4 border-s-gold">
              <h2 className="text-xl font-extrabold text-ink">رؤيتنا</h2>
              <p className="mt-2 leading-8 text-muted">أن نكون الخيار الأول في الشرق الأوسط لحلول التكييف المركزي والتبريد الصناعي عبر الابتكار المستمر والتميز في الأداء.</p>
            </article>
          </aside>
        </div>
      </section>
      <section className="bg-paper py-16 md:py-20">
        <div className="shell">
          <h2 className="text-3xl font-extrabold text-ink md:text-4xl">مسيرتنا عبر السنوات</h2>
          <p className="mt-3 max-w-3xl leading-8 text-muted">محطات أساسية شكّلت هوية بولار ستار وجعلتها اسمًا موثوقًا في السوق السعودي والمصري.</p>
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {aboutTimeline.map((item) => (
              <article key={item.title} className="rounded-[1.2rem] bg-white p-5">
                <p className="text-2xl font-extrabold text-gold">{item.year}</p>
                <h3 className="mt-2 font-extrabold">{item.title}</h3>
                <p className="mt-2 text-sm leading-7 text-muted">{item.text}</p>
              </article>
            ))}
          </div>
          <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {stats.map((stat, index) => (
              <StatFigure key={stat.label} value={stat.value} label={stat.label} delay={index * 90} />
            ))}
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-4 rounded-2xl bg-white px-5 py-4 shadow-sm ring-1 ring-black/5">
            <p dir="ltr" className="text-4xl font-extrabold text-gold">{company.rating}</p>
            <div>
              <RatingStars value={company.rating} label={company.rating} />
              <p className="mt-1 text-sm leading-6 text-muted">4.9 / 5 — 98% من عملائنا يوصون بنا، و5.0 على جوجل من {company.googleReviews} تقييمًا.</p>
            </div>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <article key={value.title} className="rounded-[1.2rem] bg-white p-5 ring-1 ring-black/5">
                <h3 className="font-extrabold text-ink">{value.title}</h3>
                <p className="mt-1 text-sm leading-7 text-muted">{value.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
