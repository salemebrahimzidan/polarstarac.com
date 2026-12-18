import { Link } from 'react-router-dom'
import { pages, serviceHref } from '../content/paths.ts'
import { mailHref, socials, telHref } from '../content/site.ts'
import { useCopy, useLocalized } from '../i18n/context.tsx'
import { Logo } from './Logo.tsx'

export function Footer() {
  const copy = useCopy()
  const { company, services } = useLocalized()
  return (
    <footer className="mt-8 bg-ink text-white">
      <div className="shell grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo light />
          <p className="mt-4 text-sm leading-7 text-white/70">{company.tagline}</p>
          <p className="mt-3 text-sm text-white/70">{company.address}</p>
          <p className="text-sm text-white/70">{company.hours}</p>
        </div>
        <div>
          <h2 className="font-extrabold">{copy.actions.pages}</h2>
          <ul className="mt-3 space-y-2 text-sm text-white/75">
            <li><Link to={pages.about}>{copy.nav.about}</Link></li>
            <li><Link to={pages.services}>{copy.nav.services}</Link></li>
            <li><Link to={pages.projects}>{copy.nav.projects}</Link></li>
            <li><Link to={pages.blog}>{copy.nav.blog}</Link></li>
            <li><Link to={pages.contact}>{copy.nav.contact}</Link></li>
            <li><Link to={pages.privacy}>{copy.nav.privacy}</Link></li>
            <li><Link to={pages.terms}>{copy.nav.terms}</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="font-extrabold">{copy.nav.services}</h2>
          <ul className="mt-3 space-y-2 text-sm leading-6 text-white/75">
            {services.slice(0, 6).map((service) => (
              <li key={service.slug}><Link to={serviceHref(service.slug)}>{service.menu}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-extrabold">{copy.nav.contact}</h2>
          <ul className="mt-3 space-y-2 text-sm text-white/75">
            <li><a href={telHref()}>{company.phoneDisplay}</a></li>
            <li><a href={mailHref()}>{company.email}</a></li>
            <li><a href={company.maps} target="_blank" rel="noreferrer">{copy.actions.map}</a></li>
          </ul>
          <ul className="mt-4 flex flex-wrap gap-3 text-sm">
            {socials.map((item) => (
              <li key={item.name}><a href={item.href} target="_blank" rel="noreferrer" className="text-white/80 hover:text-white">{item.name}</a></li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  )
}
