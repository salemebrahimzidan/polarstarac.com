import { useEffect, useLayoutEffect, useRef, useState, type ComponentType } from 'react'
import { Award, Building2, Clock, Star } from 'lucide-react'

const icons: ComponentType<{ className?: string }>[] = [Building2, Star, Clock, Award]
const useIsoLayout = typeof window === 'undefined' ? useEffect : useLayoutEffect

type Stat = { value: string; label: string }

function splitValue(value: string) {
  const match = value.match(/\d+/)
  if (!match || match.index === undefined) return null
  return {
    target: Number(match[0]),
    prefix: value.slice(0, match.index),
    suffix: value.slice(match.index + match[0].length),
  }
}

export function QualityStats({ stats }: { stats: readonly Stat[] }) {
  const rootRef = useRef<HTMLDivElement>(null)
  const [counts, setCounts] = useState(() => stats.map((stat) => splitValue(stat.value)?.target ?? 0))

  useIsoLayout(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) return
    setCounts((current) => (current.every((count) => count === 0) ? current : stats.map(() => 0)))
  }, [stats])

  useEffect(() => {
    const node = rootRef.current
    if (!node) return
    const parts = stats.map((stat) => splitValue(stat.value))
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      setCounts(parts.map((part) => part?.target ?? 0))
      return
    }

    let frame = 0
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      const started = performance.now()
      const duration = 1500
      const tick = (now: number) => {
        const progress = Math.min(1, (now - started) / duration)
        const eased = 1 - (1 - progress) ** 3
        setCounts(parts.map((part) => (part ? Math.round(part.target * eased) : 0)))
        if (progress < 1) frame = requestAnimationFrame(tick)
      }
      frame = requestAnimationFrame(tick)
    }, { threshold: 0.4 })

    observer.observe(node)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [stats])

  return (
    <div ref={rootRef} className="mt-10 grid grid-cols-2 gap-8 lg:grid-cols-4">
      {stats.map((stat, index) => {
        const Icon = icons[index] ?? Award
        const part = splitValue(stat.value)
        const shown = part ? `${part.prefix}${counts[index] ?? part.target}${part.suffix}` : stat.value
        return (
          <div key={stat.label} className="group flex flex-col items-center text-center">
            <div className="relative mb-5">
              <div className="grid size-20 place-items-center rounded-full border-2 border-gold/30 bg-gold/10 text-gold shadow-sm transition duration-500 group-hover:scale-110 group-hover:border-gold md:size-24">
                <Icon className="size-9 transition duration-500 group-hover:scale-110 md:size-11" />
              </div>
            </div>
            <p className="min-h-12 text-4xl font-extrabold tabular-nums text-ink md:min-h-16 md:text-5xl" aria-label={stat.value}>
              <span aria-hidden="true">{shown}</span>
            </p>
            <p className="mt-2 text-sm font-semibold text-muted">{stat.label}</p>
          </div>
        )
      })}
    </div>
  )
}
