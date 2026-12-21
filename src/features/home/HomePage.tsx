import { AirVent, ArrowLeft, Check, ChevronDown, Clock, FileText, Layers, Mail, Phone, Sparkles, Users } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PartnerStrip } from './PartnerStrip.tsx'
import { ServiceAreaCards } from '../../components/ServiceAreaCards.tsx'
import { SmartImage } from '../../components/SmartImage.tsx'
import { Seo, faqSchema, organizationSchema, websiteSchema } from '../../components/Seo.tsx'
import { WhatsAppIcon } from '../../components/SocialIcons.tsx'
import { StatFigure } from '../../components/StatFigure.tsx'
import { pages, postHref, serviceHref } from '../../content/paths.ts'
import { mailHref, telHref, whatsappHref } from '../../content/site.ts'
import { photos } from '../../content/media.ts'
import { useCopy, useLocalized } from '../../i18n/context.tsx'

const pillIcons = [AirVent, Users, Sparkles, Layers] as const

export default function HomePage() {
  const copy = useCopy()
  const home = copy.home
  const {
    company,
    copperPoints,
    copperSpecs,
    extraServices,
    homeFaqs,
    posts,
    qualitySpecs,
    services,
    showcase,
    stats,
    warranties,
  } = useLocalized()

  return (
    <>
      <Seo
        title={home.seoTitle}
        description={home.seoDescription}
        path="/"
        image={photos.city.jpg}
        imageAlt={home.heroAlt}
        jsonLd={[organizationSchema(), websiteSchema(), faqSchema(homeFaqs)]}
      />

      <section className="bg-paper px-3 pb-4 pt-1 md:px-6">
        <div className="relative mx-auto min-h-[32rem] max-w-[1240px] overflow-hidden rounded-[1.75rem] bg-ink text-white md:min-h-[38rem]">
          <SmartImage image={photos.hero} alt={home.heroAlt} priority className="absolute inset-0 h-full w-full object-cover" width={1579} height={1334} />
          <div className="hero-shade absolute inset-0" />
          <div className="relative flex min-h-[32rem] items-center px-5 py-12 md:min-h-[38rem] md:px-12 md:py-16">
            <div className="hero-copy max-w-3xl border-s-2 border-gold ps-5 md:ps-7">
              <p className="eyebrow ice">{home.eyebrow}</p>
              <h1 className="hero-title mt-5 text-[1.85rem] font-extrabold leading-[1.35] md:text-[2.75rem] md:leading-[1.28]">
                {home.title}
              </h1>
              <p className="hero-lead mt-5 max-w-xl text-base leading-8 md:text-lg">{home.lead}</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a href={whatsappHref(home.whatsapp)} className="btn btn-gold btn-cta">{home.cta} <ArrowLeft className="size-4 ltr:rotate-180" /></a>
              </div>
            </div>
          </div>
          <div className="absolute bottom-4 start-4 hidden items-center gap-3 rounded-2xl bg-gold px-4 py-3 text-white shadow-lg md:flex">
            <span className="grid size-10 place-items-center rounded-full bg-white/15">
              <Clock className="size-5" aria-hidden="true" />
            </span>
            <span className="block text-lg font-extrabold">{company.hours}</span>
          </div>
        </div>
      </section>

      <section className="bg-paper py-14 md:py-20">
        <div className="shell grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <div className="relative overflow-hidden rounded-[1.5rem]">
            <SmartImage image={photos.villa} alt="" className="h-[22rem] w-full object-cover md:h-[30rem]" />
          </div>
          <div>
            <p className="eyebrow">{company.english}</p>
            <h2 className="mt-5 max-w-xl text-3xl font-extrabold leading-snug text-ink md:text-5xl md:leading-[1.15]">{home.introTitle}</h2>
            <p className="mt-4 max-w-xl text-lg leading-8 text-muted">
              {home.introText}
            </p>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {home.pills.map((item, index) => {
                const Icon = pillIcons[index] ?? AirVent
                return (
                  <li key={item} className="flex items-center gap-3">
                    <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white text-gold shadow-sm ring-1 ring-black/5">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <span className="font-extrabold leading-6 text-ink">{item}</span>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
      </section>

      <section id="services" className="bg-paper py-8 md:py-12">
        <div className="shell rounded-[1.75rem] bg-white px-5 py-12 md:px-10 md:py-16">
          <div className="grid items-end gap-8 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <p className="eyebrow">{home.servicesEyebrow}</p>
              <h2 className="mt-5 max-w-xl text-4xl font-extrabold leading-tight text-ink md:text-5xl">{home.servicesTitle}</h2>
            </div>
            <div>
              <p className="border-s border-line ps-5 text-base leading-8 text-muted">{home.servicesText}</p>
              <ul className="mt-4 grid gap-2 ps-5">
                {home.serviceTags.map((item) => (
                  <li key={item} className="text-sm font-extrabold text-ink">{item}</li>
                ))}
              </ul>
            </div>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <Link key={service.slug} to={serviceHref(service.slug)} className="group flex h-full flex-col overflow-hidden rounded-[1.25rem] bg-paper">
                <span className="relative block h-44 overflow-hidden">
                  <SmartImage image={service.image} alt="" className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105" width={480} height={280} />
                </span>
                <span className="flex flex-1 flex-col p-5">
                  <span className="block text-lg font-extrabold leading-7 text-ink">{service.title}</span>
                  <span className="mt-2 block flex-1 text-sm leading-7 text-muted">{service.summary}</span>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-extrabold text-ink">{copy.actions.details} <ArrowLeft className="size-4 text-gold ltr:rotate-180" /></span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <PartnerStrip />

      <section className="bg-paper py-8 md:py-12">
        <div className="shell grid gap-10 rounded-[1.75rem] bg-white px-5 py-12 md:px-10 md:py-16 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <p className="eyebrow">{home.specsEyebrow}</p>
            <h2 className="mt-5 text-3xl font-extrabold leading-snug text-ink md:text-4xl">{home.specsTitle}</h2>
          </div>
          <div className="grid gap-4">
            {qualitySpecs.map((item) => (
              <article key={item.title} className="rounded-2xl bg-paper p-5 border-s-4 border-s-gold">
                <h3 className="text-lg font-extrabold text-ink">{item.title}</h3>
                <p className="mt-2 leading-7 text-muted">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-paper py-8 md:py-12">
        <div className="shell grid items-start gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <p className="eyebrow">{home.copperEyebrow}</p>
            <h2 className="mt-5 text-3xl font-extrabold leading-snug text-ink md:text-4xl">{home.copperTitle}</h2>
            <p className="mt-4 leading-8 text-muted">{home.copperText}</p>
            <ul className="mt-5 space-y-2">
              {copperPoints.map((point) => (
                <li key={point} className="flex items-center gap-2 font-semibold"><Check className="size-4 text-gold" />{point}</li>
              ))}
            </ul>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {copperSpecs.map((item) => (
              <article key={item.name} className="panel p-5">
                <p className="text-xs font-bold text-gold">{item.title}</p>
                <h3 className="mt-1 font-extrabold text-ink">{item.name}</h3>
                <p className="mt-2 text-sm leading-7 text-muted">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-paper py-8 md:py-12">
        <div className="shell rounded-[1.75rem] bg-white px-5 py-12 md:px-10">
          <p className="eyebrow">{home.qualityEyebrow}</p>
          <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {stats.map((stat, index) => (
              <StatFigure key={stat.label} value={stat.value} label={stat.label} delay={index * 90} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-paper py-8 md:py-12">
        <div className="shell">
          <p className="eyebrow">{home.warrantyEyebrow}</p>
          <h2 className="mt-5 text-3xl font-extrabold text-ink md:text-4xl">{home.warrantyTitle}</h2>
          <p className="mt-4 max-w-3xl leading-8 text-muted">{home.warrantyText}</p>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {warranties.map((item) => (
              <article key={item.title} className="panel p-6">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-xl font-extrabold">{item.title}</h3>
                  <span className="rounded-full bg-gold px-3 py-1 text-xs font-extrabold text-white">{item.period}</span>
                </div>
                <ul className="mt-4 space-y-2 text-sm leading-7 text-muted">
                  {item.items.map((point) => (
                    <li key={point} className="flex gap-2">
                      <Check className="mt-1.5 size-3.5 shrink-0 text-gold" aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-paper py-8 md:py-12">
        <div className="shell grid gap-5 lg:grid-cols-2">
          <article className="overflow-hidden rounded-[1.5rem] bg-white">
            <div className="relative h-52 bg-ink">
              <SmartImage image={photos.warehouse} alt="" className="h-full w-full object-cover" />
            </div>
            <div className="p-7">
              <p className="eyebrow">{home.coldKicker}</p>
              <h2 className="mt-4 text-2xl font-extrabold text-ink">{home.coldTitle}</h2>
              <p className="mt-3 leading-8 text-muted">{home.coldText}</p>
              <ul className="mt-4 space-y-2 text-sm text-ink">
                {home.coldItems.map((item) => (
                  <li key={item} className="flex gap-2"><Check className="mt-1 size-3.5 shrink-0 text-gold" aria-hidden="true" /><span>{item}</span></li>
                ))}
              </ul>
              <Link to={serviceHref('cold-rooms')} className="mt-5 inline-flex items-center gap-1 text-sm font-extrabold text-ink">{home.serviceLink} <ArrowLeft className="size-4 text-gold ltr:rotate-180" /></Link>
            </div>
          </article>
          <article className="overflow-hidden rounded-[1.5rem] bg-white">
            <div className="relative h-52 bg-ink">
              <SmartImage image={photos.retail} alt="" className="h-full w-full object-cover" />
            </div>
            <div className="p-7">
              <h2 className="text-2xl font-extrabold text-ink">{home.displayTitle}</h2>
              <p className="mt-3 leading-8 text-muted">{home.displayText}</p>
              <ul className="mt-4 space-y-2 text-sm text-ink">
                {home.displayItems.map((item) => (
                  <li key={item} className="flex gap-2"><Check className="mt-1 size-3.5 shrink-0 text-gold" aria-hidden="true" /><span>{item}</span></li>
                ))}
              </ul>
              <Link to={serviceHref('display-refrigerators')} className="mt-5 inline-flex items-center gap-1 text-sm font-extrabold text-ink">{home.serviceLink} <ArrowLeft className="size-4 text-gold ltr:rotate-180" /></Link>
            </div>
          </article>
        </div>
      </section>

      <section className="bg-paper py-8 md:py-12">
        <div className="shell">
          <p className="eyebrow">{home.footprintEyebrow}</p>
          <h2 className="mt-5 text-3xl font-extrabold text-ink md:text-4xl">{home.footprintTitle}</h2>
          <p className="mt-4 max-w-3xl leading-8 text-muted">{home.footprintText}</p>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {showcase.map((item) => (
              <Link key={item.title} to={item.href} className="group overflow-hidden rounded-[1.5rem] bg-white">
                <div className="relative h-48 overflow-hidden bg-ink">
                  <SmartImage image={item.image} alt="" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                </div>
                <div className="p-5">
                  <p className="text-xs font-bold text-gold">{item.tag}</p>
                  <h3 className="mt-2 font-extrabold leading-7">{item.title}</h3>
                  <ul className="mt-3 space-y-1 text-sm text-muted">
                    {item.items.map((point) => (
                      <li key={point} className="flex gap-2"><Check className="mt-1 size-3.5 shrink-0 text-gold" aria-hidden="true" /><span>{point}</span></li>
                    ))}
                  </ul>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-paper py-8 md:py-12">
        <div className="shell">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-3xl">
              <p className="eyebrow">{home.projectsEyebrow}</p>
              <h2 className="mt-5 text-3xl font-extrabold text-ink md:text-4xl">{home.projectsTitle}</h2>
              <p className="mt-4 leading-8 text-muted">{home.projectsText}</p>
            </div>
            <Link to={pages.projects} className="btn btn-ink px-5 py-3 text-sm">{copy.actions.allProjects}</Link>
          </div>
          <div className="mt-8">
            <ServiceAreaCards />
          </div>
        </div>
      </section>

      <section className="bg-paper py-8 md:py-12">
        <div className="shell">
          <p className="eyebrow">{home.extraEyebrow}</p>
          <h2 className="mt-5 text-3xl font-extrabold md:text-4xl">{home.extraTitle}</h2>
          <p className="mt-4 max-w-3xl leading-8 text-muted">{home.extraText}</p>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {extraServices.map((item) => (
              <Link key={item.title} to={item.href} className="panel p-6">
                <h3 className="text-xl font-extrabold">{item.title}</h3>
                <p className="mt-2 leading-7 text-muted">{item.text}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-paper py-8 md:py-12">
        <div className="shell">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">{home.articlesEyebrow}</p>
              <h2 className="mt-5 text-3xl font-extrabold md:text-4xl">{home.articlesTitle}</h2>
            </div>
            <Link to={pages.blog} className="inline-flex items-center gap-1 font-bold text-gold-deep">{copy.actions.allArticles} <ArrowLeft className="size-4 ltr:rotate-180" /></Link>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {posts.slice(0, 3).map((post) => (
              <Link key={post.slug} to={postHref(post.slug)} className="group overflow-hidden rounded-[1.5rem] bg-white">
                <div className="relative h-44 overflow-hidden bg-ink">
                  <SmartImage image={post.image} alt="" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                </div>
                <div className="p-5">
                  <time className="text-xs text-muted" dateTime={post.date}>{post.date}</time>
                  <h3 className="mt-2 font-extrabold leading-7">{post.title}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-paper py-8 md:py-12">
        <div className="shell max-w-3xl">
          <p className="eyebrow">{home.faqEyebrow}</p>
          <h2 className="mt-5 text-3xl font-extrabold">{home.faqTitle}</h2>
          <div className="mt-6 space-y-3">
            {homeFaqs.map((item) => (
              <details key={item.q} className="group faq panel p-4 open:ring-1 open:ring-gold/25">
                <summary className="flex cursor-pointer items-center justify-between gap-3 font-extrabold">
                  {item.q}
                  <ChevronDown className="size-4 shrink-0 text-gold transition group-open:rotate-180" />
                </summary>
                <p className="mt-3 leading-8 text-muted">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-paper px-3 py-10 md:px-6">
        <div className="mx-auto max-w-[1240px] rounded-[1.75rem] bg-ink px-6 py-10 text-white md:px-10">
          <h2 className="text-3xl font-extrabold">{home.supportTitle}</h2>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            <a href={telHref()} className="btn btn-gold w-full">
              <Phone className="size-4" aria-hidden="true" />
              {copy.actions.callNow}
            </a>
            <a href={whatsappHref()} className="btn btn-line w-full" target="_blank" rel="noreferrer">
              <WhatsAppIcon className="size-4" />
              {copy.actions.sendMessage}
            </a>
            <a href={mailHref()} className="btn btn-line w-full">
              <Mail className="size-4" aria-hidden="true" />
              {copy.actions.sendEmail}
            </a>
            <Link to={pages.contact} className="btn btn-line w-full">
              <FileText className="size-4" aria-hidden="true" />
              {copy.actions.quote}
            </Link>
          </div>
          <p className="mt-6 text-white/75">{company.address} — {company.addressDetail}</p>
        </div>
      </section>
    </>
  )
}
