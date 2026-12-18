import { AirVent, ArrowLeft, Check, Layers, Sparkles, Star, Users } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PartnerStrip } from './PartnerStrip.tsx'
import { QualityStats } from './QualityStats.tsx'
import { SmartImage } from '../../components/SmartImage.tsx'
import { Seo, organizationSchema } from '../../components/Seo.tsx'
import { pages, postHref, serviceHref } from '../../content/paths.ts'
import { photos } from '../../content/media.ts'
import { telHref, whatsappHref } from '../../content/site.ts'
import { useCopy, useLocalized, usePreferences } from '../../i18n/context.tsx'

function ScrollChevron({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 15 15" fill="none" aria-hidden="true" className={className}>
      <path fill="currentColor" fillRule="evenodd" clipRule="evenodd" d="M3.13523 6.15803C3.3241 5.95657 3.64052 5.94637 3.84197 6.13523L7.5 9.56464L11.158 6.13523C11.3595 5.94637 11.6759 5.95657 11.8648 6.15803C12.0536 6.35949 12.0434 6.67591 11.842 6.86477L7.84197 10.6148C7.64964 10.7951 7.35036 10.7951 7.15803 10.6148L3.15803 6.86477C2.95657 6.67591 2.94637 6.35949 3.13523 6.15803Z" />
    </svg>
  )
}

export default function HomePage() {
  const copy = useCopy()
  const { locale } = usePreferences()
  const { company, services, posts, qualitySpecs, copperPoints, copperSpecs, stats, warranties, showcase, serviceAreas, extraServices, homeFaqs } = useLocalized()
  const home = copy.home
  return (
    <>
      <Seo
        title={home.seoTitle}
        description={home.seoDescription}
        path="/"
        image={photos.city.jpg}
        jsonLd={organizationSchema()}
      />

      <section className="relative overflow-hidden bg-ink text-white">
        <div className="absolute inset-0">
          <SmartImage image={photos.hero} alt={home.heroAlt} priority className="hero-photo h-full w-full object-cover" width={1579} height={1334} />
        </div>
        <div className={`absolute inset-0 ${locale === 'ar' ? 'bg-gradient-to-l' : 'bg-gradient-to-r'} from-ink/92 via-ink/55 to-ink/10`} />
        <div className="shell relative flex min-h-[86vh] items-center py-20 md:py-28">
          <div className="rise max-w-3xl text-start">
            <p className="eyebrow mb-5 ice">{home.eyebrow}</p>
            <h1 className="text-4xl font-extrabold leading-[1.15] md:text-6xl md:leading-[1.12]">{home.title}</h1>
            <p className="mt-5 text-lg leading-8 text-white/85">{home.lead}</p>
            <div className="mt-8 flex flex-wrap justify-start gap-3">
              <a href={telHref()} className="btn btn-gold">{home.cta}</a>
            </div>
          </div>
        </div>
        <button
          type="button"
          className="group absolute bottom-8 left-1/2 z-30 flex -translate-x-1/2 cursor-pointer flex-col items-center gap-3"
          aria-label={copy.actions.explore}
          onClick={() => document.getElementById('intro')?.scrollIntoView({ behavior: 'smooth' })}
        >
          <span className="whitespace-nowrap rounded-full bg-white/5 px-3 py-1 text-sm font-semibold tracking-wider text-white/90 opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100 md:text-base">
            {copy.actions.explore}
          </span>
          <span className="flex flex-col items-center gap-1 motion-safe:animate-bounce group-hover:animate-none">
            <ScrollChevron className="size-8 text-white transition-all duration-300 group-hover:translate-y-2 group-hover:text-white/80" />
            <ScrollChevron className="size-6 text-white/70 transition-all duration-300 delay-75 group-hover:translate-y-2 group-hover:text-white/60" />
          </span>
        </button>
      </section>

      <section id="intro" className="shell py-16 md:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div>
            <p className="eyebrow">{company.english}</p>
            <h2 className="mt-4 max-w-xl text-3xl font-extrabold leading-snug text-ink md:text-4xl">{home.introTitle}</h2>
            <p className="mt-4 max-w-xl text-lg leading-8 text-muted">{home.introText}</p>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {home.pills.map((item, index) => {
              const Icon = [AirVent, Users, Sparkles, Layers][index] ?? Check
              return (
                <li key={item} className="panel flex items-center gap-3 p-4 transition hover:-translate-y-1 hover:shadow-lg">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-gold/10 text-gold">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="font-extrabold leading-6 text-ink">{item}</span>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      <section id="services" className="bg-white py-16 md:py-20">
        <div className="shell">
          <div className="max-w-3xl">
            <p className="eyebrow">{home.servicesEyebrow}</p>
            <h2 className="mt-3 text-3xl font-extrabold text-ink md:text-4xl">{home.servicesTitle}</h2>
            <p className="mt-3 leading-8 text-muted">{home.servicesText}</p>
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-2">
            {home.serviceTags.map((item) => (
              <span key={item} className="inline-flex items-center gap-2 rounded-full bg-mist px-3 py-1.5 text-sm font-bold text-ink">
                <Check className="size-3.5 shrink-0 text-gold" aria-hidden="true" />
                {item}
              </span>
            ))}
            <Link to={pages.services} className="ms-auto inline-flex h-10 items-center justify-center rounded-full bg-ink px-5 text-sm font-bold text-white transition hover:bg-ink/90">{copy.actions.allServices}</Link>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {services.slice(0, 6).map((service, serviceIndex) => (
              <Link key={service.slug} to={serviceHref(service.slug)} className="group panel flex flex-col overflow-hidden transition duration-300 hover:-translate-y-1 hover:shadow-xl">
                <div className="relative h-44 overflow-hidden bg-ink">
                  <SmartImage image={service.image} alt="" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" width={640} height={360} />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent" />
                  <span className="absolute bottom-3 start-3 rounded-full bg-white px-2.5 py-1 text-xs font-extrabold text-ink">{String(serviceIndex + 1).padStart(2, '0')}</span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="line-clamp-2 text-lg font-extrabold leading-7 text-ink">{service.title}</h3>
                  <p className="mt-2 line-clamp-2 text-sm leading-7 text-muted">{service.summary}</p>
                  <span className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-bold text-gold-deep">{copy.actions.details} <ArrowLeft className="size-4 transition ltr:rotate-180 rtl:group-hover:-translate-x-1 ltr:group-hover:translate-x-1" /></span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <PartnerStrip />

      <section className="bg-white py-20">
        <div className="shell">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow justify-center">{home.specsEyebrow}</p>
            <h2 className="mt-3 text-3xl font-extrabold text-ink md:text-4xl">{home.specsTitle}</h2>
          </div>
          <div className="mt-12 grid gap-10 md:grid-cols-2 lg:grid-cols-3">
            {qualitySpecs.map((item, itemIndex) => (
              <article key={item.title} className="text-center">
                <p className="mx-auto grid size-16 place-items-center rounded-full border border-line text-sm font-extrabold text-ink">{String(itemIndex + 1).padStart(2, '0')}</p>
                <h3 className="mt-4 text-lg font-extrabold text-ink">{item.title}</h3>
                <p className="mt-2 leading-7 text-muted">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="shell py-20">
        <div className="grid items-start gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="eyebrow">{home.copperEyebrow}</p>
            <h2 className="mt-3 text-3xl font-extrabold text-ink">{home.copperTitle}</h2>
            <p className="mt-3 leading-8 text-muted">{home.copperText}</p>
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

      <section className="border-y border-line bg-paper py-16">
        <div className="shell text-center">
          <p className="eyebrow justify-center">{home.qualityEyebrow}</p>
          <QualityStats stats={stats} />
        </div>
      </section>

      <section className="shell py-20">
        <p className="eyebrow">{home.warrantyEyebrow}</p>
        <h2 className="mt-3 text-3xl font-extrabold text-ink">{home.warrantyTitle}</h2>
        <p className="mt-3 max-w-3xl leading-8 text-muted">{home.warrantyText}</p>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {warranties.map((item) => (
            <article key={item.title} className="panel p-6">
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-xl font-extrabold">{item.title}</h3>
                <span className="rounded-full bg-gold px-3 py-1 text-xs font-extrabold text-white">{item.period}</span>
              </div>
              <ul className="mt-4 space-y-2 text-sm leading-7 text-muted">
                {item.items.map((point) => <li key={point}>• {point}</li>)}
              </ul>
            </article>
          ))}
        </div>
        <p className="mt-6 flex items-center gap-2 font-bold text-ink"><Star className="size-5 fill-gold text-gold" /> {home.rating.replace('{reviews}', String(company.googleReviews))}</p>
      </section>

      <section className="bg-charcoal py-16 text-white">
        <div className="shell grid gap-6 lg:grid-cols-2">
          <article className="rounded-3xl bg-white/5 p-7 ring-1 ring-white/10">
            <p className="text-sm ice">{home.coldKicker}</p>
            <h2 className="mt-2 text-2xl font-extrabold">{home.coldTitle}</h2>
            <p className="mt-3 leading-8 text-white/80">{home.coldText}</p>
            <ul className="mt-4 space-y-2 text-sm">
              {home.coldItems.map((item) => <li key={item}>• {item}</li>)}
            </ul>
            <Link to={serviceHref('cold-rooms')} className="mt-5 inline-flex font-bold ice">{home.serviceLink}</Link>
          </article>
          <article className="rounded-3xl bg-white/5 p-7 ring-1 ring-white/10">
            <h2 className="text-2xl font-extrabold">{home.displayTitle}</h2>
            <p className="mt-3 leading-8 text-white/80">{home.displayText}</p>
            <ul className="mt-4 space-y-2 text-sm">
              {home.displayItems.map((item) => <li key={item}>• {item}</li>)}
            </ul>
            <Link to={serviceHref('display-refrigerators')} className="mt-5 inline-flex font-bold ice">{home.serviceLink}</Link>
          </article>
        </div>
      </section>

      <section className="shell py-16">
        <p className="eyebrow">{home.footprintEyebrow}</p>
        <h2 className="mt-2 text-3xl font-extrabold text-ink">{home.footprintTitle}</h2>
        <p className="mt-3 max-w-3xl leading-8 text-muted">{home.footprintText}</p>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {showcase.map((item) => (
            <Link key={item.title} to={item.href} className="panel overflow-hidden transition hover:-translate-y-1 hover:shadow-lg">
              <div className="relative h-44 bg-ink">
                <SmartImage image={item.image} alt="" className="h-full w-full object-cover" />
              </div>
              <div className="p-5">
                <p className="text-xs font-bold text-gold">{item.tag}</p>
                <h3 className="mt-2 font-extrabold leading-7">{item.title}</h3>
                <ul className="mt-3 space-y-1 text-sm text-muted">{item.items.map((point) => <li key={point}>• {point}</li>)}</ul>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="shell">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-3xl">
              <p className="eyebrow">{home.projectsEyebrow}</p>
              <h2 className="mt-3 text-3xl font-extrabold text-ink md:text-4xl">{home.projectsTitle}</h2>
              <p className="mt-3 leading-8 text-muted">{home.projectsText}</p>
            </div>
            <Link to={pages.projects} className="inline-flex rounded-full border border-ink px-5 py-3 font-bold text-ink">{copy.actions.allProjects}</Link>
          </div>
          <div className="mt-8 grid gap-4 lg:grid-cols-2">
            {serviceAreas.map((area) => (
              <article key={area.title} className="panel p-5">
                <h3 className="text-xl font-extrabold">{area.title}</h3>
                <p className="text-sm font-bold text-gold">{area.subtitle}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {area.items.map((item) => (
                    <li key={item} className="rounded-full bg-paper px-3 py-1.5 text-sm font-semibold text-ink">{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-mist py-16">
        <div className="shell">
          <p className="eyebrow">{home.extraEyebrow}</p>
          <h2 className="mt-3 text-3xl font-extrabold">{home.extraTitle}</h2>
          <p className="mt-3 max-w-3xl leading-8 text-muted">{home.extraText}</p>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {extraServices.map((item) => (
              <Link key={item.title} to={item.href} className="panel p-6 transition hover:-translate-y-1">
                <h3 className="text-xl font-extrabold">{item.title}</h3>
                <p className="mt-2 leading-7 text-muted">{item.text}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="shell py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">{home.articlesEyebrow}</p>
            <h2 className="mt-3 text-3xl font-extrabold text-ink md:text-4xl">{home.articlesTitle}</h2>
          </div>
          <Link to={pages.blog} className="inline-flex items-center gap-1 font-bold text-ink">{copy.actions.allArticles} <ArrowLeft className="size-4 ltr:rotate-180" /></Link>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {posts.slice(0, 3).map((post) => (
            <Link key={post.slug} to={postHref(post.slug)} className="panel overflow-hidden transition hover:-translate-y-1">
              <div className="relative h-40 bg-ink">
                <SmartImage image={post.image} alt="" className="h-full w-full object-cover" />
              </div>
              <div className="p-5">
                <time className="text-xs text-muted" dateTime={post.date}>{post.date}</time>
                <h3 className="mt-2 font-extrabold leading-7">{post.title}</h3>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="shell max-w-3xl pb-8">
        <p className="eyebrow">{home.faqEyebrow}</p>
        <h2 className="mt-3 text-3xl font-extrabold">{home.faqTitle}</h2>
        <div className="mt-6 space-y-3">
          {homeFaqs.map((item) => (
            <details key={item.q} className="panel p-4">
              <summary className="cursor-pointer font-extrabold">{item.q}</summary>
              <p className="mt-3 leading-8 text-muted">{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="shell py-16">
        <div className="rounded-[2rem] bg-ink px-6 py-10 text-white md:px-10">
          <h2 className="text-3xl font-extrabold">{home.supportTitle}</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <a href={telHref()} className="rounded-2xl bg-white/10 p-5 hover:bg-white/15">
              <p className="text-sm ice">{home.callLabel.replace('{phone}', company.phoneTel)}</p>
              <p className="mt-1 text-2xl font-extrabold">{company.phoneDisplay}</p>
            </a>
            <a href={whatsappHref()} className="rounded-2xl bg-white/10 p-5 hover:bg-white/15">
              <p className="text-sm ice">{copy.actions.whatsapp}</p>
              <p className="mt-1 text-2xl font-extrabold">{company.whatsapp}</p>
            </a>
            <a href={`mailto:${company.email}`} className="rounded-2xl bg-white/10 p-5 hover:bg-white/15">
              <p className="text-sm ice">{home.emailLabel}</p>
              <p className="mt-1 break-all text-lg font-extrabold">{company.email}</p>
            </a>
          </div>
          <p className="mt-6 text-white/75">{company.address} — {company.addressDetail}</p>
          <Link to={pages.contact} className="mt-6 inline-flex rounded-full bg-gold px-5 py-3 font-extrabold text-white">{copy.actions.quote}</Link>
        </div>
      </section>
    </>
  )
}
