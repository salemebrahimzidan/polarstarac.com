import { Link } from 'react-router-dom'
import { SmartImage } from './SmartImage.tsx'
import type { PictureSource } from '../content/media.ts'

type Crumb = { name: string; path: string }

export function PageHero({
  title,
  eyebrow,
  text,
  image,
  crumbs,
}: {
  title: string
  eyebrow?: string
  text?: string
  image: PictureSource
  crumbs: Crumb[]
}) {
  return (
    <section className="relative overflow-hidden bg-ink text-white">
      <SmartImage image={image} alt="" className="absolute inset-0 h-full w-full object-cover" width={1600} height={700} />
      <div className="absolute inset-0 bg-gradient-to-l from-ink/95 via-ink/80 to-ink/50" />
      <div className="shell relative py-16 md:py-20">
        <nav aria-label="مسار التنقل" className="mb-6 flex flex-wrap items-center gap-2 text-sm text-white/75">
          {crumbs.map((crumb, index) => (
            <span key={crumb.path} className="flex items-center gap-2">
              {index > 0 ? <span aria-hidden="true">/</span> : null}
              {index === crumbs.length - 1 ? (
                <span className="ice">{crumb.name}</span>
              ) : (
                <Link to={crumb.path} className="hover:text-white">{crumb.name}</Link>
              )}
            </span>
          ))}
        </nav>
        {eyebrow ? <p className="eyebrow mb-4 ice">{eyebrow}</p> : null}
        <h1 className="max-w-4xl text-3xl font-extrabold leading-snug break-words md:text-4xl">{title}</h1>
        {text ? <p className="mt-5 max-w-3xl text-base leading-8 text-white/85 md:text-lg">{text}</p> : null}
      </div>
    </section>
  )
}
