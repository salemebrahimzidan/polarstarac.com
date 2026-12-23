import { ArrowLeft, Building2, Home, Landmark, MapPin, Star, Warehouse } from 'lucide-react'
import { useState, type KeyboardEvent } from 'react'
import { Link } from 'react-router-dom'
import { photos } from '../content/media.ts'
import { useCopy, useLocalized, usePreferences } from '../i18n/context.tsx'
import { SmartImage } from './SmartImage.tsx'

const categories = [
  { icon: MapPin, image: photos.hero },
  { icon: Building2, image: photos.tower },
  { icon: Landmark, image: photos.repair },
  { icon: Home, image: photos.villa },
  { icon: Warehouse, image: photos.ceiling },
  { icon: Star, image: photos.floor },
] as const

export function ServiceAreaCards({ showImages = true }: { showImages?: boolean }) {
  const copy = useCopy()
  const { locale } = usePreferences()
  const { projects, serviceAreas } = useLocalized()
  const projectLinks = new Map(
    projects.filter((project) => project.slug).map((project) => [project.name, `/projects/${project.slug}`]),
  )
  const [active, setActive] = useState(0)
  const area = serviceAreas[active]
  const meta = categories[active] ?? categories[0]
  const Icon = meta.icon
  const sitesLabel = copy.footer.sites.replace('{count}', String(area.items.length))
  const rtl = locale === 'ar'

  function revealTab(index: number) {
    const tab = document.getElementById(`area-tab-${index}`)
    const list = tab?.parentElement
    if (!tab || !list || list.scrollWidth <= list.clientWidth + 1) return
    const tabBox = tab.getBoundingClientRect()
    const listBox = list.getBoundingClientRect()
    const delta =
      tabBox.left < listBox.left + 8
        ? tabBox.left - listBox.left - 8
        : tabBox.right > listBox.right - 8
          ? tabBox.right - listBox.right + 8
          : 0
    if (delta) list.scrollBy({ left: delta, behavior: 'smooth' })
  }

  function select(index: number) {
    setActive(index)
    revealTab(index)
  }

  function onTabKey(event: KeyboardEvent<HTMLDivElement>) {
    const nextKey = rtl ? 'ArrowLeft' : 'ArrowRight'
    const prevKey = rtl ? 'ArrowRight' : 'ArrowLeft'
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp' && event.key !== nextKey && event.key !== prevKey) return
    event.preventDefault()
    const delta = event.key === 'ArrowDown' || event.key === nextKey ? 1 : -1
    const next = (active + delta + serviceAreas.length) % serviceAreas.length
    select(next)
    event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="tab"]')[next]?.focus()
  }

  return (
    <div className="grid items-stretch gap-4 lg:grid-cols-[17rem_minmax(0,1fr)]">
      <div
        className="area-tabs grid grid-cols-2 gap-2 sm:grid-cols-3 lg:flex lg:flex-col"
        role="tablist"
        aria-label={copy.footer.areas}
        onKeyDown={onTabKey}
      >
        {serviceAreas.map((item, index) => {
          const selected = index === active
          const ItemIcon = categories[index]?.icon ?? MapPin
          return (
            <button
              key={item.title}
              type="button"
              role="tab"
              id={`area-tab-${index}`}
              aria-selected={selected}
              aria-controls="area-panel"
              tabIndex={selected ? 0 : -1}
              className={`flex w-full items-center gap-2.5 rounded-2xl px-3 py-2.5 text-start transition lg:gap-3 lg:px-3.5 lg:py-3 ${
                selected
                  ? 'bg-gold text-white shadow-[0_12px_28px_color-mix(in_oklab,var(--color-gold)_28%,transparent)]'
                  : 'bg-card text-ink ring-1 ring-line hover:ring-gold'
              }`}
              onClick={() => select(index)}
            >
              <span className={`grid size-8 shrink-0 place-items-center rounded-xl lg:size-9 ${selected ? 'bg-white/15' : 'bg-gold/10 text-gold'}`}>
                <ItemIcon className="size-4" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block text-[13px] font-extrabold leading-5 lg:text-sm">{item.title}</span>
                <span className={`mt-0.5 block text-xs ${selected ? 'text-white/80' : 'text-muted'}`}>
                  {copy.footer.sites.replace('{count}', String(item.items.length))}
                </span>
              </span>
            </button>
          )
        })}
      </div>

      <article
        key={area.title}
        id="area-panel"
        className="area-panel panel flex h-full flex-col overflow-hidden"
        role="tabpanel"
        aria-labelledby={`area-tab-${active}`}
      >
        <div className={`relative ${showImages ? 'h-44 md:h-56' : 'bg-ink'}`}>
          {showImages ? (
            <>
              <SmartImage image={meta.image} alt="" className="h-full w-full object-cover" width={1200} height={560} />
              <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-[#020617]/55 to-[#020617]/10" />
            </>
          ) : null}
          <div className={`${showImages ? 'absolute inset-x-0 bottom-0' : ''} p-4 text-white md:p-6`}>
            <div className="flex items-start gap-3">
              <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-white/15 backdrop-blur-sm">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-2xl font-extrabold leading-tight md:text-3xl">{area.title}</h3>
                  <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-xs font-bold backdrop-blur-sm">{sitesLabel}</span>
                </div>
                <p className="mt-1 text-sm font-bold text-white/80">{area.subtitle}</p>
              </div>
            </div>
          </div>
        </div>

        <ul className={`grid flex-1 content-start gap-2 p-3 md:p-4 ${area.items.length > 2 ? 'sm:grid-cols-2' : ''}`}>
          {area.items.map((item, index) => {
            const href = projectLinks.get(item)
            const content = (
              <>
                <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-gold/10 text-xs font-extrabold text-gold">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="min-w-0 flex-1 text-sm font-semibold leading-6 text-ink">{item}</span>
                {href ? <ArrowLeft className="size-4 shrink-0 text-gold ltr:rotate-180" aria-hidden="true" /> : null}
              </>
            )
            const className =
              'flex h-full items-center gap-3 rounded-xl border border-line bg-paper px-3 py-2.5 transition hover:border-gold hover:bg-card'
            return (
              <li key={item}>
                {href ? (
                  <Link to={href} className={className}>
                    {content}
                  </Link>
                ) : (
                  <div className={className}>{content}</div>
                )}
              </li>
            )
          })}
        </ul>
      </article>
    </div>
  )
}
