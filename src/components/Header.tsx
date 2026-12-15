import { ChevronDown, Menu, Phone, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { NavLink, useLocation } from 'react-router-dom'
import { pages, serviceHref } from '../content/paths.ts'
import { company, telHref, whatsappHref } from '../content/site.ts'
import { services } from '../content/services.ts'
import { Logo } from './Logo.tsx'

const links = [
  { to: '/', label: 'الرئيسية' },
  { to: pages.about, label: 'من نحن' },
  { to: pages.branches, label: 'فروعنا' },
  { to: pages.certificates, label: 'الضمانات' },
  { to: pages.projects, label: 'المشاريع' },
  { to: pages.blog, label: 'المدونة' },
]

function itemClass(active: boolean) {
  return `border-b-2 px-2.5 py-2 text-[13px] font-bold transition ${active ? 'border-gold text-gold-deep' : 'border-transparent text-ink/80 hover:text-ink'}`
}

export function Header() {
  const [open, setOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const [headerHeight, setHeaderHeight] = useState(0)
  const headerRef = useRef<HTMLElement>(null)
  const location = useLocation()

  useEffect(() => {
    setOpen(false)
    setServicesOpen(false)
  }, [location.pathname])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header ref={headerRef} className="sticky top-0 z-40 border-b border-black/5 bg-white/95 backdrop-blur-md">
      <div className="hidden border-b border-gold/30 bg-ink text-white lg:block">
        <div className="shell flex items-center justify-between gap-4 py-2 text-xs">
          <p className="truncate text-white/75">{company.tagline}</p>
          <div className="flex items-center gap-5 text-white/90">
            <a href={telHref()} className="font-bold hover:text-gold">{company.phoneDisplay}</a>
            <span className="text-white/40">|</span>
            <span>{company.hours}</span>
          </div>
        </div>
      </div>
      <div className="shell flex items-center justify-between gap-3 py-3">
        <Logo />
        <nav className="hidden items-center xl:flex" aria-label="القائمة الرئيسية">
          <NavLink to="/" end className={({ isActive }) => itemClass(isActive)}>الرئيسية</NavLink>
          <NavLink to={pages.about} className={({ isActive }) => itemClass(isActive)}>من نحن</NavLink>
          <NavLink to={pages.branches} className={({ isActive }) => itemClass(isActive)}>فروعنا</NavLink>
          <div className="group relative">
            <NavLink to={pages.services} className={({ isActive }) => `inline-flex items-center gap-1 ${itemClass(isActive)}`}>
              خدماتنا
              <ChevronDown className="size-3.5 opacity-60" />
            </NavLink>
            <div className="invisible absolute end-0 top-full z-30 w-[22rem] pt-3 opacity-0 transition group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
              <div className="max-h-[70vh] overflow-auto rounded-2xl border border-black/5 bg-white p-2 shadow-2xl">
                {services.map((service) => (
                  <NavLink key={service.slug} to={serviceHref(service.slug)} className="block rounded-xl px-3 py-2.5 text-sm font-semibold leading-6 text-ink hover:bg-mist">
                    {service.menu}
                  </NavLink>
                ))}
              </div>
            </div>
          </div>
          {links.slice(3).map((link) => (
            <NavLink key={link.to} to={link.to} className={({ isActive }) => itemClass(isActive)}>
              {link.label}
            </NavLink>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href={whatsappHref('مرحبًا، أرغب بالتواصل مع بولار ستار')} className="btn btn-gold hidden px-4 py-2 text-sm sm:inline-flex">
            تواصل معنا
          </a>
          <a href={telHref()} className="grid size-10 place-items-center rounded-full bg-ink text-white xl:hidden" aria-label="اتصال">
            <Phone className="size-4" />
          </a>
          <button type="button" className="grid size-10 place-items-center rounded-full border border-black/10 text-ink xl:hidden" aria-expanded={open} aria-label={open ? 'إغلاق القائمة' : 'فتح القائمة'} onClick={() => {
            if (headerRef.current) setHeaderHeight(headerRef.current.offsetHeight)
            setOpen((value) => !value)
          }}>
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>
      {open ? createPortal(
        <div className="fixed inset-x-0 bottom-0 z-50 overflow-auto bg-white px-4 py-5 xl:hidden" style={{ top: headerHeight }}>
          <p className="mb-4 text-xs font-bold tracking-[0.18em] text-gold">{company.english}</p>
          <nav className="mx-auto grid max-w-lg gap-2" aria-label="قائمة الجوال">
            {links.slice(0, 3).map((link) => (
              <NavLink key={link.to} to={link.to} end={link.to === '/'} className={({ isActive }) => `rounded-2xl px-4 py-3 font-bold ${isActive ? 'bg-ink text-white' : 'bg-mist text-ink'}`}>
                {link.label}
              </NavLink>
            ))}
            <button type="button" className="rounded-2xl bg-mist px-4 py-3 text-start font-bold" onClick={() => setServicesOpen((value) => !value)}>
              خدماتنا
            </button>
            {servicesOpen ? services.map((service) => (
              <NavLink key={service.slug} to={serviceHref(service.slug)} className="rounded-2xl px-4 py-3 text-sm font-semibold ring-1 ring-black/5">
                {service.menu}
              </NavLink>
            )) : null}
            {links.slice(3).map((link) => (
              <NavLink key={link.to} to={link.to} className={({ isActive }) => `rounded-2xl px-4 py-3 font-bold ${isActive ? 'bg-ink text-white' : 'bg-mist text-ink'}`}>
                {link.label}
              </NavLink>
            ))}
            <NavLink to={pages.contact} className="btn btn-gold mt-2">تواصل معنا</NavLink>
          </nav>
        </div>,
        document.body,
      ) : null}
    </header>
  )
}
