import { pages } from '../../content/paths.ts'
import { PageHero } from '../../components/PageHero.tsx'
import { Seo } from '../../components/Seo.tsx'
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
      <section className="mx-auto grid max-w-6xl gap-8 px-4 py-16 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-4 leading-8 text-charcoal">
          <h2 className="text-3xl font-extrabold text-ink">نحن لا نُركّب أنظمة فقط، نصنع راحة تدوم</h2>
          <p>
            بولار ستار للأنظمة المتكاملة شركة هندسية متخصصة في تصميم وتنفيذ أنظمة التكييف والتبريد للقطاعات السكنية والتجارية والصناعية. منذ تأسيسها وحتى اليوم، تستند إلى فلسفة واضحة: الجودة لا تتجزأ، والثقة تُبنى مشروعًا تلو الآخر.
          </p>
          <p>نمتلك فريقًا من المهندسين والفنيين المعتمدين، ونعتمد أحدث التقنيات لضمان أعلى كفاءة وأطول عمر افتراضي. نقدم تقنيات مثل VRF وVRV: أنظمة متطورة، فريق فني متخصص، وخدمات شاملة.</p>
          <p>في بولار ستار نؤمن بأن نجاح كل مشروع يعكس جودة أعمالنا وثقة عملائنا. لذلك نحرص على تقديم حلول متكاملة من التصميم إلى التنفيذ وتسليم المشروع مع كافة الضمانات.</p>
        </div>
        <aside className="rounded-3xl bg-ink p-6 text-white">
          <h2 className="text-xl font-extrabold">رسالتنا</h2>
          <p className="mt-2 leading-8 text-white/80">تقديم حلول تكييف وتبريد متكاملة بأعلى معايير الجودة العالمية، مع الالتزام بالمواعيد وخدمة ما بعد البيع المتميزة.</p>
          <h2 className="mt-6 text-xl font-extrabold">رؤيتنا</h2>
          <p className="mt-2 leading-8 text-white/80">أن نكون الخيار الأول في الشرق الأوسط لحلول التكييف المركزي والتبريد الصناعي عبر الابتكار المستمر والتميز في الأداء.</p>
        </aside>
      </section>
      <section className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-extrabold">مسيرتنا عبر السنوات</h2>
          <p className="mt-2 text-muted">محطات أساسية شكّلت هوية بولار ستار وجعلتها اسمًا موثوقًا في السوق السعودي والمصري.</p>
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {aboutTimeline.map((item) => (
              <article key={item.title} className="rounded-3xl bg-paper p-5">
                <p className="text-2xl font-extrabold text-gold">{item.year}</p>
                <h3 className="mt-2 font-extrabold">{item.title}</h3>
                <p className="mt-2 text-sm leading-7 text-muted">{item.text}</p>
              </article>
            ))}
          </div>
          <div className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="rounded-2xl bg-ink p-4 text-center text-white">
                <p className="text-2xl font-extrabold ice">{stat.value}</p>
                <p className="text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <article key={value.title} className="rounded-2xl ring-1 ring-black/10 p-4">
                <h3 className="font-extrabold">{value.title}</h3>
                <p className="text-sm text-muted">{value.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
