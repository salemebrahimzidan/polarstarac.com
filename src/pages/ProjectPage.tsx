import { Link, useParams } from 'react-router-dom'
import { PageIntro } from '../components/PageIntro.tsx'
import { Seo } from '../components/Seo.tsx'
import { pages } from '../content/paths.ts'
import { getProject } from '../content/projects.ts'
import { company, whatsappHref } from '../content/site.ts'

export default function ProjectPage() {
  const { slug = '' } = useParams()
  const project = getProject(slug)
  if (!project?.summary || !project.slug) {
    return (
      <section className="shell py-20">
        <h1 className="text-3xl font-extrabold">لا تتوفر تفاصيل منشورة لهذا المشروع</h1>
        <Link to={pages.projects} className="mt-4 inline-flex font-bold text-gold">العودة إلى المشاريع</Link>
      </section>
    )
  }
  return (
    <>
      <Seo
        title={`${project.name} | ${company.short}`}
        description={project.summary}
        path={`/projects/${project.slug}`}
        crumbs={[{ name: 'الرئيسية', path: '/' }, { name: 'المشاريع', path: pages.projects }, { name: project.name, path: `/projects/${project.slug}` }]}
      />
      <PageIntro title={project.name} text={project.summary} />
      <section className="shell grid gap-8 py-14 lg:grid-cols-[0.8fr_1.2fr]">
        <dl className="panel p-6">
          {project.facts?.map((fact) => (
            <div key={fact.label} className="border-b border-line py-3 last:border-0">
              <dt className="text-sm text-muted">{fact.label}</dt>
              <dd className="font-extrabold">{fact.value}</dd>
            </div>
          ))}
        </dl>
        <div className="space-y-6">
          {project.sections?.map((section) => (
            <article key={section.title}>
              <h2 className="text-2xl font-extrabold">{section.title}</h2>
              {section.text ? <p className="mt-2 leading-8 text-muted">{section.text}</p> : null}
              {section.items ? <ul className="mt-3 list-disc space-y-1 pe-5 text-muted">{section.items.map((item) => <li key={item}>{item}</li>)}</ul> : null}
            </article>
          ))}
          <a href={whatsappHref(`مرحبًا، أرغب بالاستفسار عن مشروع ${project.name}`)} className="btn btn-gold">استفسر عن مشروع مشابه</a>
        </div>
      </section>
    </>
  )
}
