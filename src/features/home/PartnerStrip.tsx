import { partnerLogos } from '../../content/media.ts'
import { useCopy, usePreferences } from '../../i18n/context.tsx'
import { Scribble } from '../../components/Scribble.tsx'

export function PartnerStrip() {
  const copy = useCopy()
  const { locale } = usePreferences()
  return (
    <section className="border-y border-line bg-paper py-16">
      <div className="shell text-center">
        <p className="eyebrow justify-center">{copy.partners.eyebrow}</p>
        <h2 className="mx-auto mt-3 max-w-2xl text-2xl font-extrabold leading-snug text-ink md:text-3xl">
          {copy.partners.title}
        </h2>
        <Scribble />
        <ul className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
          {partnerLogos.map((partner) => {
            const name = locale === 'ar' ? partner.name : partner.nameEn
            return (
              <li key={partner.src} className="keep-light flex flex-col items-center rounded-2xl bg-white px-4 py-5 ring-1 ring-black/5">
                <img
                  src={partner.src}
                  alt={name}
                  width="160"
                  height="160"
                  loading="lazy"
                  className="h-20 w-full object-contain"
                />
                <p className="mt-3 text-sm font-extrabold text-ink">{name}</p>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
