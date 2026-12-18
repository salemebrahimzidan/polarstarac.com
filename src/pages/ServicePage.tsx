import { Link, useLocation, useParams } from 'react-router-dom'
import { ArticleBody } from '../components/ArticleBody.tsx'
import { ContactForm } from '../components/ContactForm.tsx'
import { PageIntro } from '../components/PageIntro.tsx'
import { Seo } from '../components/Seo.tsx'
import { pages, serviceHref } from '../content/paths.ts'
import { getService } from '../content/services.ts'
import { company } from '../content/site.ts'

export default function ServicePage() {
  const { slug = '' } = useParams()
  const { pathname } = useLocation()
  const service = getService(slug || pathname)
  if (!service) {
    return (
      <section className="shell py-20">
        <h1 className="text-3xl font-extrabold">الخدمة غير موجودة</h1>
        <Link to={pages.services} className="mt-4 inline-flex font-bold text-gold">العودة إلى الخدمات</Link>
      </section>
    )
  }
  const body = [
    service.lead,
    service.points ? `## أبرز ما تشمله الخدمة\n${service.points.map((point) => `- ${point}`).join('\n')}` : '',
    ...service.blocks.map((block) => [`## ${block.title}`, block.text, block.items?.map((item) => `- ${item}`).join('\n')].filter(Boolean).join('\n\n')),
  ].filter(Boolean).join('\n\n')

  return (
    <>
      <Seo
        title={`${service.title} - ${company.short}`}
        description={service.description}
        path={serviceHref(service.slug)}
        image={service.image.jpg}
        crumbs={[{ name: 'الرئيسية', path: '/' }, { name: 'خدماتنا', path: pages.services }, { name: service.title, path: serviceHref(service.slug) }]}
      />
      <PageIntro title={service.title} text={service.summary} />
      <section className="shell grid gap-10 py-14 lg:grid-cols-[1.2fr_0.8fr]">
        <ArticleBody text={body} />
        <ContactForm presetService={service.title} />
      </section>
      {service.faqs?.length ? (
        <section className="shell max-w-3xl pb-14">
          <h2 className="text-2xl font-extrabold">أسئلة عن الخدمة</h2>
          <div className="mt-4 space-y-3">
            {service.faqs.map((item) => (
              <details key={item.q} className="panel p-4">
                <summary className="cursor-pointer font-extrabold">{item.q}</summary>
                <p className="mt-3 leading-8 text-muted">{item.a}</p>
              </details>
            ))}
          </div>
        </section>
      ) : null}
    </>
  )
}
