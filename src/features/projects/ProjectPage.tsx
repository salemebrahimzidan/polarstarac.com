import { Link, useParams } from 'react-router-dom'
import { PageHero } from '../../components/PageHero.tsx'
import { Seo } from '../../components/Seo.tsx'
import { getProject } from '../../content/projects.ts'
import { company, whatsappHref } from '../../content/site.ts'
import { photos } from '../../content/media.ts'

export default function ProjectPage() {
  const { slug = '' } = useParams()
  const project = getProject(slug)
  if (!project || !project.summary) {
    return (
      <section className="mx-auto max-w-3xl px-4 py-20">
        <h1 className="text-3xl font-extrabold">لا تتوفر تفاصيل منشورة لهذا المشروع</h1>
        <Link to="/projects" className="mt-4 inline-flex font-bold text-gold-deep">العودة إلى المشاريع</Link>
      </section>
    )
  }
  return (
    <>
      <Seo
        title={`${project.name} | ${company.short}`}
        description={project.summary}
        path={`/projects/${project.slug}`}
        crumbs={[
          { name: 'الرئيسية', path: '/' },
          { name: 'المشاريع', path: '/projects' },
          { name: project.name, path: `/projects/${project.slug}` },
        ]}
      />
      <PageHero
        title={project.name}
        text={project.summary}
        image={project.image ?? photos.makkah}
        crumbs={[{ name: 'الرئيسية', path: '/' }, { name: 'المشاريع', path: '/projects' }, { name: project.name, path: `/projects/${project.slug}` }]}
      />
      <section className="mx-auto grid max-w-6xl gap-8 px-4 py-16 lg:grid-cols-[0.8fr_1.2fr]">
        <dl className="rounded-3xl bg-white p-6 ring-1 ring-black/5">
          {project.facts?.map((fact) => (
            <div key={fact.label} className="border-b border-line py-3 last:border-0">
              <dt className="text-sm text-muted">{fact.label}</dt>
              <dd className="font-extrabold">{fact.value}</dd>
            </div>
          ))}
        </dl>
        <div className="space-y-6">
          {project.sections?.map((section) => (
            <article key={section.title} className="rounded-3xl bg-white p-6 ring-1 ring-black/5">
              <h2 className="text-2xl font-extrabold">{section.title}</h2>
              {section.text ? <p className="mt-3 leading-8">{section.text}</p> : null}
              {section.items ? <ol className="mt-3 list-decimal space-y-2 pe-5 leading-8">{section.items.map((item) => <li key={item}>{item}</li>)}</ol> : null}
            </article>
          ))}
          <a href={whatsappHref(`أرغب بالاستفسار عن مشروع مشابه لـ ${project.name}`)} className="inline-flex rounded-full bg-gold px-5 py-3 font-extrabold text-white">اطلب معاينة عبر واتساب</a>
          <p><Link to="/makkah-residential-building-ac" className="font-bold text-gold-deep">اقرأ المقال الكامل للمشروع</Link></p>
        </div>
      </section>
    </>
  )
}
