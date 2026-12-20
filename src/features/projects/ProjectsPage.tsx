import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { PageHero } from '../../components/PageHero.tsx'
import { Seo } from '../../components/Seo.tsx'
import { projectCategories, projects, type ProjectCategory } from '../../content/projects.ts'
import { photos } from '../../content/media.ts'

export default function ProjectsPage() {
  const [filter, setFilter] = useState<ProjectCategory | 'all'>('all')
  const visible = useMemo(
    () => projects.filter((project) => filter === 'all' || project.category === filter),
    [filter],
  )

  return (
    <>
      <Seo
        title="المشاريع | شركة بولار ستار للتكييف والمقاولات"
        description="أحياء ومشاريع جدة ومكة والأبراج والفلل والمشاريع الحكومية التي تخدمها بولار ستار."
        path="/projects"
        crumbs={[{ name: 'الرئيسية', path: '/' }, { name: 'المشاريع', path: '/projects' }]}
      />
      <PageHero
        title="المشاريع"
        text="أحياء ومشاريع جدة ومكة والأبراج والفلل والمشاريع الحكومية التي تخدمها بولار ستار."
        image={photos.tower}
        crumbs={[{ name: 'الرئيسية', path: '/' }, { name: 'المشاريع', path: '/projects' }]}
      />
      <section className="bg-paper py-16 md:py-20">
        <div className="shell">
        <div className="flex gap-2 overflow-x-auto pb-2">
          {projectCategories.map((category) => (
            <button
              key={category.id}
              type="button"
              onClick={() => setFilter(category.id)}
              className={`shrink-0 rounded-full px-4 py-2 text-sm font-bold ${filter === category.id ? 'bg-gold text-white' : 'bg-white text-ink ring-1 ring-black/10'}`}
            >
              {category.label}
            </button>
          ))}
        </div>
        <ul className="mt-6 divide-y divide-line overflow-hidden rounded-[1.2rem] bg-white ring-1 ring-black/5">
          {visible.map((project) => {
            const row = (
              <span className="flex items-center justify-between gap-4 px-5 py-4">
                <span className="font-extrabold text-ink">{project.name}</span>
                <span className="flex shrink-0 items-center gap-3">
                  {project.slug ? <span className="text-xs font-bold text-gold-deep">تفاصيل</span> : null}
                  <span className="text-sm font-bold text-gold">{project.area}</span>
                </span>
              </span>
            )
            return project.slug ? (
              <li key={project.name}>
                <Link to={`/projects/${project.slug}`} className="block hover:bg-mist">{row}</Link>
              </li>
            ) : (
              <li key={`${project.category}-${project.name}`}>{row}</li>
            )
          })}
        </ul>
        </div>
      </section>
    </>
  )
}
