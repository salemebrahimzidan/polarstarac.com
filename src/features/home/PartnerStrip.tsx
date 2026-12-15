import { partnerLogos } from '../../content/media.ts'

export function PartnerStrip() {
  return (
      <section className="border-y border-line bg-paper py-16">
      <div className="shell text-center">
        <p className="eyebrow justify-center">شركاء النجاح والخامات</p>
        <h2 className="mx-auto mt-3 max-w-2xl text-2xl font-extrabold leading-snug text-ink md:text-3xl">
          نعتزّ بشراكاتنا الاستراتيجية التي تعكس رؤيتنا للنمو والتعاون المستدام
        </h2>
        <ul className="mt-10 flex flex-wrap items-center justify-center gap-x-5 gap-y-6">
          {partnerLogos.map((src) => (
            <li key={src}>
              <img
                src={src}
                alt="شعار شريك منشور في موقع بولار ستار"
                width="112"
                height="112"
                loading="lazy"
                className="size-16 rounded-full bg-white object-cover ring-1 ring-black/10 sm:size-20"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}