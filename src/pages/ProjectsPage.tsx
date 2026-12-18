import { useState } from 'react'
import { Link } from 'react-router-dom'
import { PageIntro } from '../components/PageIntro.tsx'
import { Seo } from '../components/Seo.tsx'
import { pages } from '../content/paths.ts'
import { projectCategories, projects, type ProjectCategory } from '../content/projects.ts'

export default function ProjectsPage() {
  const [category, setCategory] = useState<ProjectCategory | 'all'>('all')
  const visible = category === 'all' ? projects : projects.filter((project) => project.category === category)
  return (
    <>
      <Seo
        title="المشاريع - شركة بولار ستار للتكييف والمقاولات"
        description="مشاريع التكييف المنفذة في جدة ومكة: أحياء، أبراج، فلل، ومشاريع حكومية."
        path={pages.projects}
        crumbs={[{ name: 'الرئيسية', path: '/' }, { name: 'المشاريع', path: pages.projects }]}
      />
      <PageIntro title="المشاريع" text="الأماكن والمشاريع التي نفخر بها في جدة ومكة المكرمة." />
      <section className="shell py-14">
        <div className="flex flex-wrap gap-2">
          {projectCategories.map((item) => (
            <button key={item.id} type="button" onClick={() => setCategory(item.id)} className={`rounded-full px-4 py-2 text-sm font-bold ${category === item.id ? 'bg-ink text-white' : 'bg-white text-ink ring-1 ring-black/10'}`}>
              {item.label}
            </button>
          ))}
        </div>
        <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((project) => (
            <li key={`${project.category}-${project.name}`} className="panel p-5">
              <p className="text-xs font-bold text-gold">{project.area}</p>
              {project.slug ? (
                <Link to={`/projects/${project.slug}`} className="mt-1 block text-lg font-extrabold">{project.name}</Link>
              ) : (
                <h2 className="mt-1 text-lg font-extrabold">{project.name}</h2>
              )}
              {project.summary ? <p className="mt-2 text-sm leading-7 text-muted">{project.summary}</p> : null}
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
