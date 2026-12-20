import { Mail, MapPin, Phone } from 'lucide-react'
import { ContactForm } from '../../components/ContactForm.tsx'
import { pages } from '../../content/paths.ts'
import { PageHero } from '../../components/PageHero.tsx'
import { Seo } from '../../components/Seo.tsx'
import { WhatsAppIcon } from '../../components/SocialIcons.tsx'
import { mailHref, telHref, whatsappHref } from '../../content/site.ts'
import { photos } from '../../content/media.ts'
import { useCopy, useLocalized } from '../../i18n/context.tsx'

export default function ContactPage() {
  const copy = useCopy()
  const { company } = useLocalized()
  const crumbs = [{ name: copy.nav.home, path: '/' }, { name: copy.contact.title, path: pages.contact }]
  const cards = [
    { icon: Phone, title: copy.contact.call.replace('{phone}', company.phoneTel), value: company.phoneDisplay, href: telHref() },
    { icon: WhatsAppIcon, title: copy.actions.whatsapp, value: company.whatsapp, href: whatsappHref() },
    { icon: Mail, title: copy.contact.mail, value: company.email, href: mailHref() },
    { icon: MapPin, title: copy.contact.hq, value: `${company.address} — ${company.addressDetail}`, href: company.maps },
  ]

  return (
    <>
      <Seo
        title={copy.contact.seoTitle}
        description={copy.contact.seoDescription}
        path={pages.contact}
        crumbs={crumbs}
      />
      <PageHero
        eyebrow={copy.contact.eyebrow}
        title={copy.contact.title}
        text={copy.contact.lead}
        image={photos.office}
        crumbs={crumbs}
      />
      <section className="bg-paper py-16 md:py-20">
        <div className="shell grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="grid gap-3">
          {cards.map((card) => (
            <a key={card.title} href={card.href} target={card.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="flex gap-4 rounded-[1.2rem] bg-white p-5 ring-1 ring-black/5">
              <card.icon className="size-6 shrink-0 text-gold" />
              <span>
                <span className="block text-sm font-bold text-muted">{card.title}</span>
                <span className="mt-1 block font-extrabold text-ink">{card.value}</span>
              </span>
            </a>
          ))}
          <p className="rounded-2xl border border-line bg-white p-5 text-sm leading-7 text-ink border-s-4 border-s-gold">{company.hours}<span className="mt-1 block text-muted">{company.city}</span></p>
        </div>
        <ContactForm />
        </div>
      </section>
    </>
  )
}
