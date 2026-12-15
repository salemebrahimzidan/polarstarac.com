import { Link } from 'react-router-dom'
import { PageHero } from '../../components/PageHero.tsx'
import { Seo } from '../../components/Seo.tsx'
import { pages, serviceHref } from '../../content/paths.ts'
import { services } from '../../content/services.ts'
import { workSteps } from '../../content/site.ts'
import { photos } from '../../content/media.ts'

export default function ServicesPage() {
  return (
    <>
      <Seo
        title="خدماتنا - شركة بولار ستار للتكييف والمقاولات"
        description="باقة خدمات التكييف: VRF، التوريد والتركيب، الصيانة، إصلاح الأعطال، الاستشارات، والضمان."
        path={pages.services}
        crumbs={[{ name: 'الرئيسية', path: '/' }, { name: 'خدماتنا', path: pages.services }]}
      />
      <PageHero
        title="خدماتنا"
        text="حلول هندسية متكاملة للتكييف والتبريد. باقة شاملة من الخدمات المتخصصة لتلبية احتياجات القطاعات بأعلى معايير الجودة والكفاءة."
        image={photos.industrial}
        crumbs={[{ name: 'الرئيسية', path: '/' }, { name: 'خدماتنا', path: pages.services }]}
      />
      <section className="shell py-16">
        <div className="grid gap-4 md:grid-cols-2">
          {services.map((service, index) => (
            <Link key={service.slug} to={serviceHref(service.slug)} className="panel p-6 transition hover:-translate-y-1 hover:shadow-xl">
              <p className="text-sm font-extrabold text-gold">{String(index + 1).padStart(2, '0')}</p>
              <h2 className="mt-2 text-xl font-extrabold">{service.title}</h2>
              <p className="mt-2 leading-7 text-muted">{service.summary}</p>
            </Link>
          ))}
        </div>
        <h2 className="mt-14 text-2xl font-extrabold">كيف نعمل معك</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {workSteps.map((step, index) => (
            <article key={step.title} className="rounded-3xl bg-ink p-6 text-white">
              <p className="ice">{index + 1}</p>
              <h3 className="mt-2 text-xl font-extrabold">{step.title}</h3>
              <p className="mt-2 leading-7 text-white/75">{step.text}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}
