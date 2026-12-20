import { Link } from 'react-router-dom'
import { PageIntro } from '../components/PageIntro.tsx'
import { Seo } from '../components/Seo.tsx'
import { pages, serviceHref } from '../content/paths.ts'
import { services } from '../content/services.ts'
import { SmartImage } from '../components/SmartImage.tsx'

export default function ServicesPage() {
  return (
    <>
      <Seo
        title="خدماتنا - شركة بولار ستار للتكييف والمقاولات"
        description="توريد وتركيب وصيانة أنظمة التكييف المركزي وVRF وVRV والدكت وغرف التبريد في جدة ومكة."
        path={pages.services}
        crumbs={[{ name: 'الرئيسية', path: '/' }, { name: 'خدماتنا', path: pages.services }]}
      />
      <PageIntro title="خدماتنا" text="حلول متكاملة في أنظمة التكييف المركزي والتبريد للمشاريع السكنية والتجارية." />
      <section className="shell grid gap-4 py-14 md:grid-cols-2">
        {services.map((service) => (
          <Link key={service.slug} to={serviceHref(service.slug)} className="panel overflow-hidden">
            <SmartImage image={service.image} alt="" className="h-44 w-full object-cover" />
            <div className="p-5">
              <h2 className="text-xl font-extrabold">{service.title}</h2>
              <p className="mt-2 leading-7 text-muted">{service.summary}</p>
            </div>
          </Link>
        ))}
      </section>
    </>
  )
}
