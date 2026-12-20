import { PageIntro } from '../components/PageIntro.tsx'
import { Seo } from '../components/Seo.tsx'
import { warrantyLetters } from '../content/media.ts'
import { pages } from '../content/paths.ts'
import { partners, warranties } from '../content/site.ts'

export default function CertificatesPage() {
  return (
    <>
      <Seo
        title="الشهادات و الضمانات - شركة بولار ستار للتكييف والمقاولات"
        description="خامات وموردو بولار ستار، وشهادة توزيع معتمد لمكيفات أو جنرال، وضمان أعمال حتى 10 سنوات."
        path={pages.certificates}
        crumbs={[{ name: 'الرئيسية', path: '/' }, { name: 'الشهادات و الضمانات', path: pages.certificates }]}
      />
      <PageIntro title="الشهادات و الضمانات" text="خامات وموردون معتمدون، وخطاب ضمان، وضمان على الأعمال حتى 10 سنوات." />
      <section className="shell py-14">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {partners.map((partner) => (
            <article key={partner.mark} className="panel flex flex-col items-center px-5 py-6 text-center">
              <img src={encodeURI(partner.logo)} alt={`شعار ${partner.name}`} width={180} height={80} className="h-16 w-auto object-contain" />
              <p className="mt-4 font-bold">{partner.name}</p>
              <p className="mt-1 text-sm text-muted">{partner.note}</p>
            </article>
          ))}
        </div>
        <h2 className="mt-12 text-2xl font-extrabold">خطاب ضمان للمراوح</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {warrantyLetters.map((src, index) => (
            <img key={src} src={src} alt={`خطاب ضمان للمراوح، صفحة ${index + 1}`} width={480} height={680} loading="lazy" className="w-full rounded-2xl bg-white ring-1 ring-black/5" />
          ))}
        </div>
        <h2 className="mt-12 text-2xl font-extrabold">الضمانات</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {warranties.map((item) => (
            <article key={item.title} className="panel p-6">
              <h3 className="text-xl font-extrabold">{item.title}</h3>
              <p className="mt-1 font-bold text-gold">{item.period}</p>
              <ul className="mt-3 space-y-1 text-sm leading-7 text-muted">{item.items.map((point) => <li key={point}>{point}</li>)}</ul>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}
