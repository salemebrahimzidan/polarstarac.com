import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { PageHero } from '../../components/PageHero.tsx'
import { Seo } from '../../components/Seo.tsx'
import { type ProjectCategory } from '../../content/projects.ts'
import { photos } from '../../content/media.ts'
import { useCopy, useLocalized } from '../../i18n/context.tsx'

export default function ProjectsPage() {
  const copy = useCopy()
  const { projectCategories, projects } = useLocalized()
  const [filter, setFilter] = useState<ProjectCategory | 'all'>('all')
  const visible = useMemo(
    () => projects.filter((project) => filter === 'all' || project.category === filter),
    [filter, projects],
  )
  const crumbs = [{ name: copy.nav.home, path: '/' }, { name: copy.projects.title, path: '/projects' }]

  return (
    <>
      <Seo
        title={copy.projects.seoTitle}
        description={copy.projects.seoDescription}
        path="/projects"
        crumbs={crumbs}
      />
      <PageHero
        title={copy.projects.title}
        text={copy.projects.lead}
        image={photos.tower}
        crumbs={crumbs}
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
                  {project.slug ? <span className="text-xs font-bold text-gold-deep">{copy.actions.details}</span> : null}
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
