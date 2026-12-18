import { PageIntro } from '../components/PageIntro.tsx'
import { Seo } from '../components/Seo.tsx'
import { pages } from '../content/paths.ts'
import { about, aboutTimeline, company, stats, values } from '../content/site.ts'

export default function AboutPage() {
  return (
    <>
      <Seo
        title="من نحن - شركة بولار ستار للتكييف والمقاولات"
        description="بولار ستار شركة هندسية متخصصة في تصميم وتنفيذ أنظمة التكييف والتبريد للقطاعات السكنية والتجارية والصناعية."
        path={pages.about}
        crumbs={[{ name: 'الرئيسية', path: '/' }, { name: 'من نحن', path: pages.about }]}
      />
      <PageIntro title="من نحن" text={about.lead} />
      <section className="shell grid gap-8 py-14 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-4 leading-8">
          <h2 className="text-3xl font-extrabold text-ink">{about.title}</h2>
          {about.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
        <aside className="rounded-3xl bg-ink p-6 text-white">
          <h2 className="text-xl font-extrabold">رسالتنا</h2>
          <p className="mt-2 leading-8 text-white/80">{about.mission}</p>
          <h2 className="mt-6 text-xl font-extrabold">رؤيتنا</h2>
          <p className="mt-2 leading-8 text-white/80">{about.vision}</p>
          <p className="mt-6 text-sm text-white/60">{company.english}</p>
        </aside>
      </section>
      <section className="bg-white py-14">
        <div className="shell">
          <h2 className="text-3xl font-extrabold">مسيرتنا</h2>
          <p className="mt-2 text-muted">{about.timelineNote}</p>
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {aboutTimeline.map((item) => (
              <article key={item.title} className="rounded-2xl bg-paper p-5">
                <p className="text-2xl font-extrabold text-gold">{item.year}</p>
                <h3 className="mt-2 font-extrabold">{item.title}</h3>
                <p className="mt-2 text-sm leading-7 text-muted">{item.text}</p>
              </article>
            ))}
          </div>
          <div className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="rounded-2xl bg-ink p-4 text-center text-white">
                <p className="text-2xl font-extrabold">{stat.value}</p>
                <p className="text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <article key={value.title} className="rounded-2xl p-4 ring-1 ring-black/10">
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
