import { Link, useParams } from 'react-router-dom'
import { PageHero } from '../../components/PageHero.tsx'
import { Seo } from '../../components/Seo.tsx'
import { getProject } from '../../content/projects.ts'
import { SITE_URL, whatsappHref } from '../../content/site.ts'
import { photos } from '../../content/media.ts'
import { useCopy, useLocalized, usePreferences } from '../../i18n/context.tsx'

export default function ProjectPage() {
  const { slug = '' } = useParams()
  const copy = useCopy()
  const { locale } = usePreferences()
  const { company, projects } = useLocalized()
  const found = getProject(slug)
  const project = found ? projects.find((item) => item.slug === found.slug) : undefined
  if (!project || !project.summary) {
    return (
      <section className="mx-auto max-w-3xl px-4 py-20">
        <h1 className="text-3xl font-extrabold">{copy.actions.projectMissing}</h1>
        <Link to="/projects" className="mt-4 inline-flex font-bold text-gold-deep">{copy.actions.backProjects}</Link>
      </section>
    )
  }
  const crumbs = [
    { name: copy.nav.home, path: '/' },
    { name: copy.nav.projects, path: '/projects' },
    { name: project.name, path: `/projects/${project.slug}` },
  ]
  const ask = locale === 'ar'
    ? `أرغب بالاستفسار عن مشروع مشابه لـ ${project.name}`
    : `I would like to ask about a project similar to ${project.name}`

  return (
    <>
      <Seo
        title={`${project.name} | ${company.short}`}
        description={project.summary}
        path={`/projects/${project.slug}`}
        image={(project.image ?? photos.makkah).jpg}
        imageAlt={project.name}
        crumbs={crumbs}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: project.name,
          description: project.summary,
          inLanguage: 'ar-SA',
          image: `${SITE_URL}${(project.image ?? photos.makkah).jpg}`,
          author: { '@type': 'Organization', name: company.name, url: SITE_URL },
          publisher: { '@type': 'Organization', name: company.name },
          mainEntityOfPage: `${SITE_URL}/projects/${project.slug}`,
        }}
      />
      <PageHero
        title={project.name}
        text={project.summary}
        image={project.image ?? photos.makkah}
        crumbs={crumbs}
      />
      <section className="bg-paper py-16 md:py-20">
        <div className="shell grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
        <dl className="rounded-[1.2rem] bg-white p-6 ring-1 ring-black/5">
          {project.facts?.map((fact) => (
            <div key={fact.label} className="border-b border-line py-3 last:border-0">
              <dt className="text-sm text-muted">{fact.label}</dt>
              <dd className="font-extrabold">{fact.value}</dd>
            </div>
          ))}
        </dl>
        <div className="space-y-6">
          {project.sections?.map((section) => (
            <article key={section.title} className="rounded-[1.2rem] bg-white p-6 ring-1 ring-black/5">
              <h2 className="text-2xl font-extrabold">{section.title}</h2>
              {section.text ? <p className="mt-3 leading-8">{section.text}</p> : null}
              {section.items ? <ol className="mt-3 list-decimal space-y-2 pe-5 leading-8">{section.items.map((item) => <li key={item}>{item}</li>)}</ol> : null}
            </article>
          ))}
          <a href={whatsappHref(ask)} className="btn btn-gold">{copy.projects.ask}</a>
          <p><Link to="/makkah-residential-building-ac" className="font-bold text-gold-deep">{copy.projects.read}</Link></p>
        </div>
        </div>
      </section>
    </>
  )
}
