import { Star } from 'lucide-react'

export function RatingStars({ value, label }: { value: string; label?: string }) {
  const score = Number(value)
  return (
    <span className="inline-flex items-center gap-1" aria-label={label ?? value}>
      {[1, 2, 3, 4, 5].map((star) => {
        const fill = Math.max(0, Math.min(1, score - (star - 1)))
        return (
          <span key={star} className="relative size-4">
            <Star className="absolute inset-0 size-4 text-star" aria-hidden="true" />
            <span className="absolute inset-0 overflow-hidden" style={{ width: `${fill * 100}%` }}>
              <Star className="size-4 fill-star text-star" aria-hidden="true" />
            </span>
          </span>
        )
      })}
    </span>
  )
}
