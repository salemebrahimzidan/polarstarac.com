import { PageHero } from '../../components/PageHero.tsx'
import { Seo } from '../../components/Seo.tsx'
import { pages } from '../../content/paths.ts'
import { partners, warranties } from '../../content/site.ts'
import { photos, warrantyLetters } from '../../content/media.ts'

export default function CertificatesPage() {
  return (
    <>
      <Seo
        title="الشهادات و الضمانات - شركة بولار ستار للتكييف والمقاولات"
        description="خامات وموردو بولار ستار، وشهادة توزيع معتمد لمكيفات أو جنرال، وضمان أعمال حتى 10 سنوات."
        path={pages.certificates}
        crumbs={[{ name: 'الرئيسية', path: '/' }, { name: 'الشهادات و الضمانات', path: pages.certificates }]}
      />
      <PageHero
        title="الشهادات و الضمانات"
        text="حلول هندسية متكاملة للتكييف والتبريد، مع خامات وموردين معتمدين وضمان على الأعمال."
        image={photos.pipes}
        crumbs={[{ name: 'الرئيسية', path: '/' }, { name: 'الشهادات و الضمانات', path: pages.certificates }]}
      />
      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-3xl font-extrabold">الخامات و الموردين</h2>
        <p className="mt-3 max-w-3xl leading-8 text-muted">شركاء النجاح كما نُشرت أسماؤهم في صفحة الشهادات: سابك، الفنار، كاريير، مولر، إس كي إم، أو جنرال، ويورك. بولار ستار موزع معتمد لمكيفات أو جنرال.</p>
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {partners.map((partner) => (
            <article key={partner.mark} className="panel flex flex-col items-center px-5 py-6 text-center">
              <img src={encodeURI(partner.logo)} alt={`شعار ${partner.name}`} width={180} height={80} className="h-16 w-auto object-contain" />
              <p className="mt-4 font-bold">{partner.name}</p>
              <p className="mt-1 text-sm text-muted">{partner.note}</p>
            </article>
          ))}
        </div>
        <article className="mt-10 rounded-3xl bg-ink p-8 text-white">
          <p className="text-sm font-bold ice">شهادة توزيع</p>
          <h2 className="mt-2 text-2xl font-extrabold">شهادة توزيع معتمد لدى مكيفات أو جنرال</h2>
          <p className="mt-3 leading-8 text-white/80">الوحدات الأصلية من الوكيل، ويظهر ذلك في مشروع العمارة السكنية بمكة حيث اعتُمدت مكيفات أو جنرال الإنفرتر.</p>
        </article>
        <h2 className="mt-12 text-3xl font-extrabold">خطاب ضمان للمراوح</h2>
        <p className="mt-3 max-w-3xl leading-8 text-muted">الصفحات المنشورة لخطاب الضمان الخاص بالمراوح لشركة الكهرباء.</p>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {warrantyLetters.map((src, index) => (
            <img key={src} src={src} alt={`خطاب ضمان للمراوح، صفحة ${index + 1}`} width={480} height={680} loading="lazy" className="w-full rounded-2xl bg-white ring-1 ring-black/5" />
          ))}
        </div>
        <h2 className="mt-12 text-3xl font-extrabold">الضمانات</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {warranties.map((item) => (
            <article key={item.title} className="rounded-3xl bg-white p-6 ring-1 ring-black/5">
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
