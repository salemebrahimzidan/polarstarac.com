import { ArrowLeft, Check, Star } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PartnerStrip } from './PartnerStrip.tsx'
import { SmartImage } from '../../components/SmartImage.tsx'
import { Seo, organizationSchema } from '../../components/Seo.tsx'
import { pages, postHref, serviceHref } from '../../content/paths.ts'
import { posts } from '../../content/posts.ts'
import { serviceAreas, showcase } from '../../content/projects.ts'
import { services } from '../../content/services.ts'
import {
  company,
  copperPoints,
  copperSpecs,
  extraServices,
  homeFaqs,
  qualitySpecs,
  stats,
  telHref,
  warranties,
  whatsappHref,
} from '../../content/site.ts'
import { photos } from '../../content/media.ts'

export default function HomePage() {
  return (
    <>
      <Seo
        title="تكييف مركزي و VRF في جدة ومكة | بولار ستار للتكييف والمقاولات"
        description="شركة بولار ستار للتكييف والمقاولات: تصميم وتنفيذ أنظمة التكييف المركزي وVRF وVRV والدكت في جدة ومكة."
        path="/"
        image={photos.city.jpg}
        jsonLd={organizationSchema()}
      />

      <section className="relative flex items-center overflow-hidden bg-ink text-white md:min-h-[70vh]">
        <SmartImage image={photos.hero} alt="وحدات تكييف مركزية على سطح مبنى" priority className="absolute inset-0 h-full w-full object-cover" width={1579} height={1334} />
        <div className="absolute inset-0 bg-gradient-to-l from-ink via-ink/88 to-ink/45" />
        <div className="shell relative py-16 md:py-24">
          <p className="eyebrow mb-5 ice">جدة ومكة</p>
          <h1 className="max-w-4xl text-3xl font-extrabold leading-snug md:text-5xl md:leading-[1.3]">بولار ستار للتكييف المركزي وأنظمة VRF في جدة ومكة</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-white/85">نحرص على تلبية جميع احتياجاتكم بأعلى معايير الجودة والكفاءة. تشمل خدماتنا تصميم وتنفيذ أنظمة التكييف المركزية والمنزلية، وتقنيات VRF وVRV، والدكت، وغرف التبريد.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={whatsappHref('مرحبًا، أرغب بطلب خدمة من بولار ستار')} className="btn btn-gold">اتصل بنا الان</a>
            <a href={telHref()} className="btn btn-line">0596678717</a>
          </div>
        </div>
      </section>

      <section className="shell py-16">
        <p className="eyebrow">{company.english}</p>
        <h2 className="mt-3 max-w-3xl text-3xl font-extrabold leading-snug text-ink md:text-4xl">وجهتك الاولي في تصميم انظمه التكييف المركزي للمشاريع</h2>
        <p className="mt-4 max-w-3xl leading-8 text-muted">
          نقدم تقنيات مثل VRF وVRV، مع فريق فني متخصص وخدمات شاملة للمشاريع السكنية والتجارية.
        </p>
        <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {['انظمة تكييف متطورة', 'فريق فني متخصص', 'احدث التقنيات', 'خدمات شاملة'].map((item) => (
            <li key={item} className="rounded-2xl bg-white px-4 py-4 text-center font-extrabold text-ink ring-1 ring-black/5">{item}</li>
          ))}
        </ul>
      </section>

      <section id="services" className="bg-white py-16">
        <div className="shell">
          <p className="eyebrow">خدماتنا</p>
          <h2 className="mt-3 text-3xl font-extrabold text-ink">نقدم في جدة حلولًا متكاملة</h2>
          <p className="mt-3 max-w-3xl leading-8 text-muted">خدمات احترافية في أنظمة التكييف المركزي، بجودة عالية وأسعار تنافسية تناسب الجميع.</p>
          <div className="mt-6 flex flex-wrap gap-3 text-sm font-bold">
            {['تنفيذ أنظمة التكييف المركزي', 'صيانة دورية شاملة', 'دعم فني 24/7'].map((item) => (
              <span key={item} className="rounded-full bg-mist px-4 py-2">{item}</span>
            ))}
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {services.map((service, serviceIndex) => (
              <Link key={service.slug} to={serviceHref(service.slug)} className="group panel overflow-hidden transition hover:-translate-y-1 hover:shadow-xl">
                <div className="grid sm:grid-cols-[180px_1fr]">
                  <div className="relative h-40 bg-ink sm:h-full">
                    <SmartImage image={service.image} alt="" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" width={480} height={360} />
                  </div>
                  <div className="p-5">
                    <p className="text-xs font-extrabold tracking-[0.18em] text-gold">{String(serviceIndex + 1).padStart(2, '0')}</p>
                    <h3 className="mt-2 text-lg font-extrabold leading-7 text-ink">{service.title}</h3>
                    <p className="mt-2 text-sm leading-7 text-muted">{service.summary}</p>
                    <span className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-gold-deep">التفاصيل <ArrowLeft className="size-4 transition group-hover:-translate-x-1" /></span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <PartnerStrip />

      <section className="bg-ink py-20 text-white">
        <div className="shell">
          <p className="eyebrow ice">مواصفات التنفيذ</p>
          <h2 className="mt-3 max-w-3xl text-3xl font-extrabold">تضمن أداءً مثاليًا ومتانة فائقة لأنظمة التكييف الخاصة بك</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {qualitySpecs.map((item, itemIndex) => (
              <article key={item.title} className="rounded-2xl border border-white/10 bg-white/[0.05] p-6">
                <p className="text-sm font-extrabold ice">{String(itemIndex + 1).padStart(2, '0')}</p>
                <h3 className="mt-3 text-lg font-extrabold">{item.title}</h3>
                <p className="mt-2 leading-7 text-white/75">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="shell py-20">
        <div className="grid items-start gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="eyebrow">النحاس والتمديدات</p>
            <h2 className="mt-3 text-3xl font-extrabold text-ink">نوعية النحاس المعتمد ومواصفاته</h2>
            <p className="mt-3 leading-8 text-muted">مجموعة متكاملة من المواصفات لضمان الأداء في أنظمة التكييف والتمديدات الكهربائية.</p>
            <ul className="mt-5 space-y-2">
              {copperPoints.map((point) => (
                <li key={point} className="flex items-center gap-2 font-semibold"><Check className="size-4 text-gold" />{point}</li>
              ))}
            </ul>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {copperSpecs.map((item) => (
              <article key={item.name} className="panel p-5">
                <p className="text-xs font-bold text-gold">{item.title}</p>
                <h3 className="mt-1 font-extrabold text-ink">{item.name}</h3>
                <p className="mt-2 text-sm leading-7 text-muted">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink py-14 text-white">
        <div className="shell">
          <div className="text-center">
            <p className="eyebrow ice">الجودة</p>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-white/10 lg:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="bg-ink px-4 py-6 text-center">
                <p className="text-4xl font-extrabold ice">{stat.value}</p>
                <p className="mt-2 text-sm text-white/70">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="shell py-20">
        <p className="eyebrow">الضمانات</p>
        <h2 className="mt-3 text-3xl font-extrabold text-ink">ضمان شامل يمتد لـ 10 سنوات</h2>
        <p className="mt-3 max-w-3xl leading-8 text-muted">نقدم أفضل ضمان في السوق لنؤكد ثقتنا في جودة خدماتنا ونسعى دائمًا لتحقيق رضاكم التام.</p>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {warranties.map((item) => (
            <article key={item.title} className="panel p-6">
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-xl font-extrabold">{item.title}</h3>
                <span className="rounded-full bg-gold px-3 py-1 text-xs font-extrabold text-white">{item.period}</span>
              </div>
              <ul className="mt-4 space-y-2 text-sm leading-7 text-muted">
                {item.items.map((point) => <li key={point}>• {point}</li>)}
              </ul>
            </article>
          ))}
        </div>
        <p className="mt-6 flex items-center gap-2 font-bold text-ink"><Star className="size-5 fill-gold text-gold" /> 4.9 / 5 — 98% من عملائنا يوصون بنا، و5.0 على جوجل من {company.googleReviews} تقييمًا.</p>
      </section>

      <section className="bg-charcoal py-16 text-white">
        <div className="shell grid gap-6 lg:grid-cols-2">
          <article className="rounded-3xl bg-white/5 p-7 ring-1 ring-white/10">
            <p className="text-sm ice">توريد وتركيب غرف التبريد وثلاجات العرض</p>
            <h2 className="mt-2 text-2xl font-extrabold">غرف التبريد والتجميد</h2>
            <p className="mt-3 leading-8 text-white/80">نقدم حلولاً متكاملة لغرف التبريد والتجميد بمواصفات عالمية تناسب الاحتياجات التجارية والصناعية.</p>
            <ul className="mt-4 space-y-2 text-sm">
              {['تصميم حسب الطلب', 'أنظمة موفرة للطاقة', 'عزل حراري عالي', 'ضمان شامل'].map((item) => <li key={item}>• {item}</li>)}
            </ul>
            <Link to={serviceHref('cold-rooms')} className="mt-5 inline-flex font-bold ice">تفاصيل الخدمة</Link>
          </article>
          <article className="rounded-3xl bg-white/5 p-7 ring-1 ring-white/10">
            <h2 className="text-2xl font-extrabold">ثلاجات العرض التجارية</h2>
            <p className="mt-3 leading-8 text-white/80">تشكيلة من ثلاجات وعربات العرض المناسبة للمطاعم والمقاهي والمتاجر.</p>
            <ul className="mt-4 space-y-2 text-sm">
              {['تصاميم عصرية وجذابة', 'زجاج أمان عالي الجودة', 'تبريد متطور وهادئ', 'إضاءة LED موفرة'].map((item) => <li key={item}>• {item}</li>)}
            </ul>
            <Link to={serviceHref('display-refrigerators')} className="mt-5 inline-flex font-bold ice">تفاصيل الخدمة</Link>
          </article>
        </div>
      </section>

      <section className="shell py-16">
        <p className="eyebrow">بصمتنا</p>
        <h2 className="mt-2 text-3xl font-extrabold text-ink">مشاريع نفخر بها في جدة والمملكة</h2>
        <p className="mt-3 max-w-3xl leading-8 text-muted">نقدم خدمات احترافية في تصميم وتنفيذ أنظمة التبريد والتكييف لكافة البيئات التجارية والسكنية.</p>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {showcase.map((item) => (
            <Link key={item.title} to={item.href} className="panel overflow-hidden transition hover:-translate-y-1 hover:shadow-lg">
              <div className="relative h-44 bg-ink">
                <SmartImage image={item.image} alt="" className="h-full w-full object-cover" />
              </div>
              <div className="p-5">
                <p className="text-xs font-bold text-gold">{item.tag}</p>
                <h3 className="mt-2 font-extrabold leading-7">{item.title}</h3>
                <ul className="mt-3 space-y-1 text-sm text-muted">{item.items.map((point) => <li key={point}>• {point}</li>)}</ul>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="shell">
          <p className="eyebrow">المشاريع</p>
          <h2 className="mt-3 text-3xl font-extrabold text-ink">الأماكن والمشاريع التي نفخر بها</h2>
          <p className="mt-3 leading-8 text-muted">نفتخر بخدمة عملائنا في أبرز الأحياء والمشاريع في جدة ومكة المكرمة.</p>
          <div className="mt-8 grid gap-4 lg:grid-cols-2">
            {serviceAreas.map((area) => (
              <article key={area.title} className="panel p-5">
                <h3 className="text-xl font-extrabold">{area.title}</h3>
                <p className="text-sm font-bold text-gold">{area.subtitle}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {area.items.map((item) => (
                    <li key={item} className="rounded-full bg-paper px-3 py-1.5 text-sm font-semibold text-ink">{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <Link to={pages.projects} className="mt-8 inline-flex rounded-full bg-ink px-5 py-3 font-bold text-white">كل المشاريع والمناطق</Link>
        </div>
      </section>

      <section className="bg-mist py-16">
        <div className="shell">
          <p className="eyebrow">خدمات إضافية</p>
          <h2 className="mt-3 text-3xl font-extrabold">نفتخر بثقة عملائنا</h2>
          <p className="mt-3 max-w-3xl leading-8 text-muted">خدمات صيانة دورية وشاملة لضمان استمرارية عمل أنظمة التبريد بكفاءة عالية، إلى جانب توريد وتركيب غرف التبريد وثلاجات العرض.</p>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {extraServices.map((item) => (
              <Link key={item.title} to={item.href} className="panel p-6 transition hover:-translate-y-1">
                <h3 className="text-xl font-extrabold">{item.title}</h3>
                <p className="mt-2 leading-7 text-muted">{item.text}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="shell py-16">
        <p className="eyebrow">مقالات</p>
        <h2 className="mt-3 text-3xl font-extrabold">المدونة</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {posts.slice(0, 3).map((post) => (
            <Link key={post.slug} to={postHref(post.slug)} className="panel overflow-hidden transition hover:-translate-y-1">
              <div className="relative h-40 bg-ink">
                <SmartImage image={post.image} alt="" className="h-full w-full object-cover" />
              </div>
              <div className="p-5">
                <time className="text-xs text-muted" dateTime={post.date}>{post.date}</time>
                <h3 className="mt-2 font-extrabold leading-7">{post.title}</h3>
              </div>
            </Link>
          ))}
        </div>
        <Link to={pages.blog} className="mt-6 inline-flex font-bold text-gold-deep">كل المقالات</Link>
      </section>

      <section className="shell max-w-3xl pb-8">
        <p className="eyebrow">أسئلة شائعة</p>
        <h2 className="mt-3 text-3xl font-extrabold">إجابات على أكثر الأسئلة شيوعًا حول تركيب وصيانة المكيفات في جدة</h2>
        <div className="mt-6 space-y-3">
          {homeFaqs.map((item) => (
            <details key={item.q} className="panel p-4">
              <summary className="cursor-pointer font-extrabold">{item.q}</summary>
              <p className="mt-3 leading-8 text-muted">{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="shell py-16">
        <div className="rounded-[2rem] bg-ink px-6 py-10 text-white md:px-10">
          <h2 className="text-3xl font-extrabold">فريق الدعم الفني لدينا جاهز للإجابة على جميع استفساراتك</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <a href={telHref()} className="rounded-2xl bg-white/10 p-5 hover:bg-white/15">
              <p className="text-sm ice">اتصل بنا ({company.phoneTel})</p>
              <p className="mt-1 text-2xl font-extrabold">{company.phoneDisplay}</p>
            </a>
            <a href={whatsappHref()} className="rounded-2xl bg-white/10 p-5 hover:bg-white/15">
              <p className="text-sm ice">واتساب</p>
              <p className="mt-1 text-2xl font-extrabold">{company.whatsapp}</p>
            </a>
            <a href={`mailto:${company.email}`} className="rounded-2xl bg-white/10 p-5 hover:bg-white/15">
              <p className="text-sm ice">البريد الإلكتروني</p>
              <p className="mt-1 break-all text-lg font-extrabold">{company.email}</p>
            </a>
          </div>
          <p className="mt-6 text-white/75">{company.address} — {company.addressDetail}</p>
          <Link to={pages.contact} className="mt-6 inline-flex rounded-full bg-gold px-5 py-3 font-extrabold text-white">نموذج طلب عرض سعر</Link>
        </div>
      </section>
    </>
  )
}
