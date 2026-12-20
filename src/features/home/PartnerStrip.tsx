import { partnerLogos } from '../../content/media.ts'
import { useCopy } from '../../i18n/context.tsx'

const tile =
  'flex aspect-square items-center justify-center max-sm:[&:nth-child(3n+1):nth-last-child(1)]:col-start-2 sm:max-lg:[&:nth-child(4n+1):nth-last-child(2)]:col-start-2 lg:[&:nth-child(6n+1):nth-last-child(4)]:col-start-2'

export function PartnerStrip() {
  const copy = useCopy()
  return (
    <section className="bg-paper py-8 md:py-12">
      <div className="shell rounded-[1.75rem] bg-white px-5 py-12 md:px-10 md:py-16">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow justify-center">{copy.partners.eyebrow}</p>
          <h2 className="mt-5 text-3xl font-extrabold leading-tight text-ink md:text-4xl">
            {copy.partners.title}
          </h2>
        </div>
        <ul className="mx-auto mt-12 grid max-w-5xl grid-cols-3 gap-x-4 gap-y-6 sm:grid-cols-4 sm:gap-x-6 lg:grid-cols-6">
          {partnerLogos.map((src) => (
            <li key={src} className={tile}>
              <img
                src={src}
                alt={copy.partners.alt}
                width="160"
                height="160"
                loading="lazy"
                className="h-[4.5rem] w-[4.5rem] object-contain sm:h-24 sm:w-24"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
