import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { ContactForm } from '../../components/ContactForm.tsx'
import { pages } from '../../content/paths.ts'
import { PageHero } from '../../components/PageHero.tsx'
import { Seo } from '../../components/Seo.tsx'
import { company, mailHref, telHref, whatsappHref } from '../../content/site.ts'
import { photos } from '../../content/media.ts'

const cards = [
  { icon: Phone, title: `اتصل بنا (${company.phoneTel})`, value: company.phoneDisplay, href: telHref() },
  { icon: MessageCircle, title: 'واتساب', value: company.whatsapp, href: whatsappHref() },
  { icon: Mail, title: 'البريد الرسمي للشركة', value: company.email, href: mailHref() },
  { icon: MapPin, title: 'المقر الرئيسي', value: `${company.address} — ${company.addressDetail}`, href: company.maps },
]

export default function ContactPage() {
  return (
    <>
      <Seo
        title="تواصل معنا - شركة بولار ستار للتكييف والمقاولات"
        description="تواصل مع بولار ستار في جدة عبر الهاتف أو واتساب أو البريد لطلب استشارة أو عرض سعر."
        path={pages.contact}
        crumbs={[{ name: 'الرئيسية', path: '/' }, { name: 'تواصل معنا', path: pages.contact }]}
      />
      <PageHero
        eyebrow="GET IN TOUCH"
        title="تواصل معنا"
        text="فريقنا جاهز للإجابة على استفساراتك وتقديم الاستشارة الفنية. سواء كنت تخطط لمشروع جديد أو تحتاج استشارة، نحن هنا."
        image={photos.office}
        crumbs={[{ name: 'الرئيسية', path: '/' }, { name: 'تواصل معنا', path: pages.contact }]}
      />
      <section className="mx-auto grid max-w-6xl gap-8 px-4 py-16 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="grid gap-3">
          {cards.map((card) => (
            <a key={card.title} href={card.href} target={card.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="flex gap-4 rounded-3xl bg-white p-5 ring-1 ring-black/5 hover:ring-gold">
              <card.icon className="size-6 shrink-0 text-gold" />
              <span>
                <span className="block text-sm font-bold text-muted">{card.title}</span>
                <span className="mt-1 block font-extrabold">{card.value}</span>
              </span>
            </a>
          ))}
          <p className="rounded-3xl bg-ink p-5 text-sm leading-7 text-white">{company.hours}<span className="mt-1 block text-white/70">{company.city}</span></p>
        </div>
        <ContactForm />
      </section>
    </>
  )
}
