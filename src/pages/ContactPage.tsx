import { ContactForm } from '../components/ContactForm.tsx'
import { PageIntro } from '../components/PageIntro.tsx'
import { Seo } from '../components/Seo.tsx'
import { pages } from '../content/paths.ts'
import { company, mailHref, telHref, whatsappHref } from '../content/site.ts'

export default function ContactPage() {
  return (
    <>
      <Seo
        title="تواصل معنا - شركة بولار ستار للتكييف والمقاولات"
        description={`تواصل مع ${company.short} في جدة: ${company.phoneDisplay}، واتساب، و${company.email}.`}
        path={pages.contact}
        crumbs={[{ name: 'الرئيسية', path: '/' }, { name: 'تواصل معنا', path: pages.contact }]}
      />
      <PageIntro title="تواصل معنا" text={`${company.address} — ${company.addressDetail}. ${company.hours}`} />
      <section className="shell grid gap-8 py-14 lg:grid-cols-[0.8fr_1.2fr]">
        <ul className="space-y-3 text-lg font-bold">
          <li><a href={telHref()}>{company.phoneDisplay}</a></li>
          <li><a href={whatsappHref()}>واتساب {company.whatsapp}</a></li>
          <li><a href={mailHref()}>{company.email}</a></li>
          <li><a href={company.maps} target="_blank" rel="noreferrer">افتح الخريطة</a></li>
          <li className="text-base font-semibold text-muted">{company.reply}</li>
        </ul>
        <ContactForm />
      </section>
    </>
  )
}
