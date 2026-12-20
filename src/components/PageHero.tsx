import { Link } from 'react-router-dom'
import { SmartImage } from './SmartImage.tsx'
import type { PictureSource } from '../content/media.ts'
import { useCopy } from '../i18n/context.tsx'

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
  const copy = useCopy()
  return (
    <section className="bg-paper px-3 pt-2 md:px-6">
      <div className="relative mx-auto min-h-[18rem] max-w-[1240px] overflow-hidden rounded-[1.75rem] bg-ink text-white md:min-h-[22rem]">
        <SmartImage image={image} alt="" priority className="absolute inset-0 h-full w-full object-cover" width={1600} height={700} />
        <div className="hero-shade-page absolute inset-0" />
        <div className="relative px-5 py-12 md:px-10 md:py-16">
          <div className="max-w-3xl border-s-2 border-gold ps-5 md:ps-7">
            <nav aria-label={copy.crumbs} className="mb-5 flex flex-wrap items-center gap-2 text-sm text-white/75">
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
            {eyebrow ? <p className="eyebrow ice">{eyebrow}</p> : null}
            <h1 className={`max-w-4xl text-3xl font-extrabold leading-snug break-words md:text-5xl md:leading-[1.2] ${eyebrow ? 'mt-5' : ''}`}>{title}</h1>
            {text ? <p className="mt-5 max-w-3xl text-base leading-8 text-white/85 md:text-lg">{text}</p> : null}
          </div>
        </div>
      </div>
    </section>
  )
}
