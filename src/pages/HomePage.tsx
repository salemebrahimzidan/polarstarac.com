import { MessageCircle } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Seo, organizationSchema } from '../components/Seo.tsx'
import { pages, postHref, serviceHref } from '../content/paths.ts'
import { photos } from '../content/media.ts'
import { posts } from '../content/posts.ts'
import { serviceAreas, showcase } from '../content/projects.ts'
import { services } from '../content/services.ts'
import { company, copperPoints, copperSpecs, extraServices, homeFaqs, qualitySpecs, stats, warranties, whatsappHref } from '../content/site.ts'
import { SmartImage } from '../components/SmartImage.tsx'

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
      <section className="relative flex min-h-[72vh] items-center overflow-hidden rounded-bl-[90px] bg-[#1d3f73] text-white md:rounded-bl-[140px]">
        <SmartImage image={photos.hero} alt="" priority className="absolute inset-0 h-full w-full object-cover" width={1579} height={1334} />
        <div className="absolute inset-0 bg-[#1a3d78]/75" />
        <div className="shell relative py-20 text-center">
          <p className="inline-flex items-center justify-center gap-2 text-sm text-white/90 md:text-base"><span className="size-1.5 rounded-full bg-white" />{company.name}</p>
          <h1 className="mx-auto mt-4 max-w-5xl text-4xl font-extrabold leading-tight md:text-6xl md:leading-[1.25]">بولار ستار للتكييف المركزي وأنظمة VRF في جدة ومكة</h1>
          <p className="mx-auto mt-6 max-w-3xl text-lg leading-9 text-white/95">نحرص على تلبية جميع احتياجاتكم بأعلى معايير الجودة والكفاءة. تشمل خدماتنا تصميم وتنفيذ أنظمة التكييف المركزية والمنزلية</p>
        </div>
        <a href={whatsappHref('مرحبًا، أرغب بطلب خدمة من بولار ستار')} className="absolute bottom-8 left-6 z-10 inline-flex items-center gap-3 rounded-full border border-white/70 bg-white/10 py-1 pe-4 ps-1 text-sm font-bold text-white backdrop-blur-sm">
          <span className="grid size-12 place-items-center rounded-full bg-[#25D366]"><MessageCircle className="size-6" /></span>
          اتصل بنا الان
        </a>
      </section>

      <section className="shell py-14">
        <h2 className="text-3xl font-extrabold text-ink">الخدمات</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {services.map((service) => (
            <Link key={service.slug} to={serviceHref(service.slug)} className="panel overflow-hidden">
              <div className="grid sm:grid-cols-[160px_1fr]">
                <SmartImage image={service.image} alt="" className="h-36 w-full object-cover sm:h-full" width={480} height={360} />
                <div className="p-5">
                  <h3 className="font-extrabold text-ink">{service.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-muted">{service.summary}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-white py-14">
        <div className="shell grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <article key={stat.label} className="rounded-2xl bg-ink p-5 text-center text-white">
              <p className="text-3xl font-extrabold">{stat.value}</p>
              <p className="mt-1 text-sm text-white/70">{stat.label}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="shell py-14">
        <h2 className="text-3xl font-extrabold text-ink">مواصفات التنفيذ</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {qualitySpecs.map((item) => (
            <article key={item.title} className="panel p-5">
              <h3 className="font-extrabold">{item.title}</h3>
              <p className="mt-2 leading-7 text-muted">{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-white py-14">
        <div className="shell grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <h2 className="text-3xl font-extrabold text-ink">النحاس والتمديدات</h2>
            <ul className="mt-4 space-y-2 font-semibold">
              {copperPoints.map((point) => <li key={point}>{point}</li>)}
            </ul>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {copperSpecs.map((item) => (
              <article key={item.name} className="panel p-5">
                <p className="text-xs font-bold text-gold">{item.title}</p>
                <h3 className="mt-1 font-extrabold">{item.name}</h3>
                <p className="mt-2 text-sm leading-7 text-muted">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="shell py-14">
        <h2 className="text-3xl font-extrabold text-ink">الضمانات</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {warranties.map((item) => (
            <article key={item.title} className="panel p-5">
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-xl font-extrabold">{item.title}</h3>
                <span className="text-sm font-bold text-gold">{item.period}</span>
              </div>
              <ul className="mt-3 space-y-1 text-sm leading-7 text-muted">{item.items.map((point) => <li key={point}>{point}</li>)}</ul>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-white py-14">
        <div className="shell">
          <h2 className="text-3xl font-extrabold">مشاريع</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {showcase.map((item) => (
              <Link key={item.title} to={item.href} className="panel overflow-hidden">
                <SmartImage image={item.image} alt="" className="h-44 w-full object-cover" />
                <div className="p-5">
                  <p className="text-xs font-bold text-gold">{item.tag}</p>
                  <h3 className="mt-2 font-extrabold">{item.title}</h3>
                  <ul className="mt-2 text-sm text-muted">{item.items.map((point) => <li key={point}>{point}</li>)}</ul>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="shell py-14">
        <h2 className="text-3xl font-extrabold">نطاق الخدمة</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {serviceAreas.map((area) => (
            <article key={area.title} className="panel p-5">
              <h3 className="text-xl font-extrabold">{area.title}</h3>
              <p className="text-sm font-bold text-gold">{area.subtitle}</p>
              <p className="mt-3 text-sm leading-7 text-muted">{area.items.join('، ')}</p>
            </article>
          ))}
        </div>
        <Link to={pages.projects} className="btn btn-ink mt-6">كل المشاريع</Link>
      </section>

      <section className="bg-mist py-14">
        <div className="shell grid gap-4 md:grid-cols-3">
          {extraServices.map((item) => (
            <Link key={item.title} to={item.href} className="panel p-6">
              <h3 className="text-xl font-extrabold">{item.title}</h3>
              <p className="mt-2 leading-7 text-muted">{item.text}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="shell py-14">
        <h2 className="text-3xl font-extrabold">المدونة</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {posts.slice(0, 3).map((post) => (
            <Link key={post.slug} to={postHref(post.slug)} className="panel overflow-hidden">
              <SmartImage image={post.image} alt="" className="h-40 w-full object-cover" />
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
        <h2 className="text-3xl font-extrabold">أسئلة شائعة</h2>
        <div className="mt-6 space-y-3">
          {homeFaqs.map((item) => (
            <details key={item.q} className="panel p-4">
              <summary className="cursor-pointer font-extrabold">{item.q}</summary>
              <p className="mt-3 leading-8 text-muted">{item.a}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  )
}
