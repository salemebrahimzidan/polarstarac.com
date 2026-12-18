import { pages } from '../../content/paths.ts'
import { PageHero } from '../../components/PageHero.tsx'
import { Seo } from '../../components/Seo.tsx'
import { photos } from '../../content/media.ts'
import { useCopy, useLocalized } from '../../i18n/context.tsx'

export default function AboutPage() {
  const copy = useCopy()
  const { company, about, aboutTimeline, stats, values } = useLocalized()
  const crumbs = [{ name: copy.nav.home, path: '/' }, { name: copy.about.title, path: pages.about }]
  return (
    <>
      <Seo title={copy.about.seoTitle} description={copy.about.seoDescription} path={pages.about} crumbs={crumbs} />
      <PageHero eyebrow={company.english} title={copy.about.title} text={about.lead} image={photos.engineering} crumbs={crumbs} />
      <section className="mx-auto grid max-w-6xl gap-8 px-4 py-16 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-4 leading-8 text-charcoal">
          <h2 className="text-3xl font-extrabold text-ink">{about.title}</h2>
          {about.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
        <aside className="rounded-3xl bg-ink p-6 text-white">
          <h2 className="text-xl font-extrabold">{copy.about.mission}</h2>
          <p className="mt-2 leading-8 text-white/80">{about.mission}</p>
          <h2 className="mt-6 text-xl font-extrabold">{copy.about.vision}</h2>
          <p className="mt-2 leading-8 text-white/80">{about.vision}</p>
        </aside>
      </section>
      <section className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-extrabold">{copy.about.timeline}</h2>
          <p className="mt-2 text-muted">{about.timelineNote}</p>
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
