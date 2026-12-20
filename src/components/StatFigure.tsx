import { useEffect, useRef, useState } from 'react'

export function StatFigure({ value, label, delay }: { value: string; label: string; delay: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const parts = value.split(/(\d+)/)
  const targets = parts.filter((part) => /^\d+$/.test(part)).map(Number)
  const [progress, setProgress] = useState(1)

  useEffect(() => {
    const node = ref.current
    if (!node || targets.length === 0) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    setProgress(0)
    let frame = 0
    let timer = 0
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      timer = window.setTimeout(() => {
        const started = performance.now()
        const tick = (now: number) => {
          const next = Math.min(1, (now - started) / 1600)
          setProgress(1 - (1 - next) ** 3)
          if (next < 1) frame = requestAnimationFrame(tick)
        }
        frame = requestAnimationFrame(tick)
      }, delay)
    }, { threshold: 0.4 })
    observer.observe(node)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
      window.clearTimeout(timer)
    }
  }, [delay, value])

  let numberIndex = 0
  const shown = parts.map((part) => {
    if (!/^\d+$/.test(part)) return part
    const target = targets[numberIndex]
    numberIndex += 1
    return String(Math.round(target * progress))
  }).join('')

  return (
    <div ref={ref} className="px-2 py-4 text-center">
      <p dir="ltr" className="text-5xl font-extrabold tabular-nums tracking-tight text-gold md:text-6xl" aria-label={value}>
        <span aria-hidden="true">{shown}</span>
      </p>
      <p className="mt-2 text-sm font-bold text-ink">{label}</p>
    </div>
  )
}
