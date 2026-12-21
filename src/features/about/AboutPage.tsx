import { pages } from '../../content/paths.ts'
import { PageHero } from '../../components/PageHero.tsx'
import { Seo, organizationSchema } from '../../components/Seo.tsx'
import { StatFigure } from '../../components/StatFigure.tsx'
import { photos } from '../../content/media.ts'
import { useCopy, useLocalized } from '../../i18n/context.tsx'

export default function AboutPage() {
  const copy = useCopy()
  const { about, aboutTimeline, company, stats, values } = useLocalized()
  const crumbs = [{ name: copy.nav.home, path: '/' }, { name: copy.about.title, path: pages.about }]

  return (
    <>
      <Seo
        title={copy.about.seoTitle}
        description={copy.about.seoDescription}
        path={pages.about}
        image={photos.technician.jpg}
        imageAlt={copy.about.title}
        crumbs={crumbs}
        jsonLd={organizationSchema()}
      />
      <PageHero
        eyebrow={company.english}
        title={copy.about.title}
        text={about.lead}
        image={photos.technician}
        crumbs={crumbs}
      />
      <section className="bg-paper py-16 md:py-24">
        <div className="shell grid items-start gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div className="space-y-4 leading-8 text-charcoal">
            <h2 className="text-3xl font-extrabold leading-snug text-ink md:text-4xl">{about.title}</h2>
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <aside className="grid gap-4">
            <article className="rounded-2xl border border-line bg-paper p-6 border-s-4 border-s-gold">
              <h2 className="text-xl font-extrabold text-ink">{copy.about.mission}</h2>
              <p className="mt-2 leading-8 text-muted">{about.mission}</p>
            </article>
            <article className="rounded-2xl border border-line bg-paper p-6 border-s-4 border-s-gold">
              <h2 className="text-xl font-extrabold text-ink">{copy.about.vision}</h2>
              <p className="mt-2 leading-8 text-muted">{about.vision}</p>
            </article>
          </aside>
        </div>
      </section>
      <section className="bg-paper py-16 md:py-20">
        <div className="shell">
          <h2 className="text-3xl font-extrabold text-ink md:text-4xl">{copy.about.timeline}</h2>
          <p className="mt-3 max-w-3xl leading-8 text-muted">{about.timelineNote}</p>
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
