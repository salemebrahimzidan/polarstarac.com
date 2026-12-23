import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { PageHero } from '../../components/PageHero.tsx'
import { Seo } from '../../components/Seo.tsx'
import { type ProjectCategory } from '../../content/projects.ts'
import { photos } from '../../content/media.ts'
import { SITE_URL } from '../../content/site.ts'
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
        image={photos.villa.jpg}
        imageAlt={copy.projects.title}
        crumbs={crumbs}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: copy.projects.seoTitle,
          url: `${SITE_URL}/projects`,
          inLanguage: 'ar-SA',
        }}
      />
      <PageHero
        title={copy.projects.title}
        text={copy.projects.lead}
        image={photos.villa}
        crumbs={crumbs}
      />
      <section className="bg-paper py-10 md:py-20">
        <div className="shell">
        <div className="flex flex-wrap gap-2">
          {projectCategories.map((category) => (
            <button
              key={category.id}
              type="button"
              onClick={() => setFilter(category.id)}
              className={`rounded-full px-4 py-2 text-sm font-bold ${filter === category.id ? 'bg-gold text-white' : 'bg-white text-ink ring-1 ring-black/10'}`}
            >
              {category.label}
            </button>
          ))}
        </div>
        <ul className="mt-4 grid grid-cols-2 gap-2.5 md:mt-6 md:gap-3 lg:grid-cols-3">
          {visible.map((project) => {
            const card = (
              <span className="flex h-full flex-col justify-between gap-2 p-3 md:gap-3 md:p-5">
                <span className="text-sm font-extrabold leading-6 text-ink md:text-base md:leading-7">{project.name}</span>
                <span className="flex flex-wrap items-center justify-between gap-1.5">
                  <span className="text-xs font-bold text-gold md:text-sm">{project.area}</span>
                  {project.slug ? <span className="text-[11px] font-bold text-gold-deep md:text-xs">{copy.actions.details}</span> : null}
                </span>
              </span>
            )
            return project.slug ? (
              <li key={`${project.category}-${project.name}`}>
                <Link to={`/projects/${project.slug}`} className="panel block h-full hover:bg-mist">{card}</Link>
              </li>
            ) : (
              <li key={`${project.category}-${project.name}`} className="panel">{card}</li>
            )
          })}
        </ul>
        </div>
      </section>
    </>
  )
}
