import { Phone } from 'lucide-react'
import { Link } from 'react-router-dom'
import { pages, serviceHref } from '../content/paths.ts'
import { mailHref, socials, telHref } from '../content/site.ts'
import { useCopy, useLocalized } from '../i18n/context.tsx'
import { Logo } from './Logo.tsx'
import { socialIcons } from './SocialIcons.tsx'

export function Footer() {
  const copy = useCopy()
  const { company, services } = useLocalized()

  return (
    <footer className="mt-6 bg-ink text-white">
      <div className="shell grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Logo light />
          <p className="mt-5 max-w-sm text-sm leading-8 text-white/70">
            {copy.footer.blurb}
          </p>
        </div>
        <div className="lg:col-span-2">
          <h2 className="text-sm font-extrabold tracking-wide ice">{copy.actions.pages}</h2>
          <ul className="mt-4 space-y-2.5 text-sm text-white/75">
            <li><Link to={pages.about} className="hover:text-white">{copy.nav.about}</Link></li>
            <li><Link to={pages.branches} className="hover:text-white">{copy.nav.branches}</Link></li>
            <li><Link to={pages.services} className="hover:text-white">{copy.nav.services}</Link></li>
            <li><Link to={pages.projects} className="hover:text-white">{copy.nav.projects}</Link></li>
            <li><Link to={pages.certificates} className="hover:text-white">{copy.nav.certificates}</Link></li>
            <li><Link to={pages.blog} className="hover:text-white">{copy.nav.blog}</Link></li>
            <li><Link to={pages.faq} className="hover:text-white">{copy.faq.title}</Link></li>
          </ul>
        </div>
        <div className="lg:col-span-3">
          <h2 className="text-sm font-extrabold tracking-wide ice">{copy.nav.services}</h2>
          <ul className="mt-4 space-y-2.5 text-sm leading-6 text-white/75">
            {services.slice(0, 6).map((service) => (
              <li key={service.slug}>
                <Link to={serviceHref(service.slug)} className="hover:text-white">{service.menu}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-3">
          <h2 className="text-sm font-extrabold tracking-wide ice">{copy.nav.contact}</h2>
          <ul className="mt-4 space-y-3 text-sm leading-7 text-white/75">
            <li>
              <a href={company.maps} target="_blank" rel="noreferrer" className="hover:text-white">
                {company.address}
                <span className="block text-white/50">{company.addressDetail}</span>
              </a>
            </li>
            <li>
              <a
                href={telHref()}
                className="inline-flex items-center gap-2 font-bold text-white hover:text-gold"
                aria-label={`${copy.actions.call} ${company.phoneDisplay}`}
              >
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-white/10 ring-1 ring-white/15">
                  <Phone className="size-4" strokeWidth={1.75} />
                </span>
                {company.phoneDisplay}
              </a>
            </li>
            <li>{company.hours}</li>
            <li>
              <a href={mailHref()} className="hover:text-white">{company.email}</a>
              <span className="block text-white/50">{company.reply}</span>
            </li>
          </ul>
          <div className="mt-5 flex flex-nowrap gap-1.5 sm:gap-2 lg:gap-1.5">
            {socials.map((item) => {
              const Icon = socialIcons[item.name]
              return (
                <a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={item.name}
                  className="grid size-9 shrink-0 place-items-center rounded-full bg-white/10 ring-1 ring-white/15 transition hover:-translate-y-0.5 hover:bg-white/15 hover:ring-gold sm:size-10 lg:size-9"
                >
                  <Icon className="size-6 sm:size-7 lg:size-6" />
                </a>
              )
            })}
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="shell flex flex-col gap-3 py-5 pb-20 text-xs text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p>{copy.footer.rights.replace('{year}', String(new Date().getFullYear())).replace('{name}', company.name)}</p>
          <div className="flex gap-4">
            <Link to={pages.privacy} className="hover:text-gold">{copy.nav.privacy}</Link>
            <Link to={pages.terms} className="hover:text-gold">{copy.nav.terms}</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
