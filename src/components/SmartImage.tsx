import { useState } from 'react'
import type { PictureSource } from '../content/media.ts'

type Props = {
  image: PictureSource
  alt: string
  className?: string
  priority?: boolean
  width?: number
  height?: number
}

export function SmartImage({ image, alt, className = '', priority = false, width = 1600, height = 1000 }: Props) {
  const [failed, setFailed] = useState(false)
  if (failed) return null
  return (
    <picture className="block h-full w-full">
      {image.avif ? <source srcSet={image.avif} type="image/avif" /> : null}
      {image.webp && image.webp !== image.jpg ? <source srcSet={image.srcSet || image.webp} sizes={image.sizes} type="image/webp" /> : null}
      <img
        src={image.jpg}
        srcSet={image.srcSet}
        sizes={image.sizes}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={priority ? 'high' : 'auto'}
        className={className}
        onError={() => setFailed(true)}
      />
    </picture>
  )
}
