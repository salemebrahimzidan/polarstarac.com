import { Link } from 'react-router-dom'
import { PageHero } from '../../components/PageHero.tsx'
import { SmartImage } from '../../components/SmartImage.tsx'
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
      <section className="bg-paper py-10 md:py-14">
        <div className="shell">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <Link key={service.slug} to={serviceHref(service.slug)} className="group overflow-hidden rounded-[1.25rem] bg-white">
              <div className="relative h-44 overflow-hidden bg-ink">
                <SmartImage image={service.image} alt="" className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105" width={480} height={280} />
              </div>
              <div className="p-5">
                <h2 className="text-lg font-extrabold leading-7">{service.title}</h2>
                <p className="mt-2 text-sm leading-7 text-muted">{service.summary}</p>
              </div>
            </Link>
          ))}
        </div>
        <h2 className="mt-14 text-3xl font-extrabold text-ink">كيف نعمل معك</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {workSteps.map((step, index) => (
            <article key={step.title} className="rounded-2xl bg-white p-6 border-s-4 border-s-gold">
              <p className="text-2xl font-extrabold text-gold">{index + 1}</p>
              <h3 className="mt-2 text-xl font-extrabold text-ink">{step.title}</h3>
              <p className="mt-2 leading-7 text-muted">{step.text}</p>
            </article>
          ))}
        </div>
        </div>
      </section>
    </>
  )
}
