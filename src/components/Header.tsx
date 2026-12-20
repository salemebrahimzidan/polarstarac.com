import { ChevronDown, Menu, Moon, Phone, Sun, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { pages, serviceHref } from '../content/paths.ts'
import { company, telHref, whatsappHref } from '../content/site.ts'
import { services } from '../content/services.ts'
import { WhatsAppIcon } from './SocialIcons.tsx'

const links = [
  { to: '/', label: 'الرئيسية' },
  { to: pages.about, label: 'من نحن' },
  { to: pages.branches, label: 'فروعنا' },
  { to: pages.certificates, label: 'الضمانات' },
  { to: pages.projects, label: 'المشاريع' },
  { to: pages.blog, label: 'المدونة' },
]

function navClass(active: boolean) {
  return `nav-link${active ? ' is-active' : ''}`
}

function ThemeToggle() {
  return (
    <button
      type="button"
      className="nav-icon"
      aria-label="تغيير المظهر"
      onClick={() => {
        const dark = !document.documentElement.classList.contains('dark')
        document.documentElement.classList.toggle('dark', dark)
        try {
          localStorage.setItem('polarstar-theme', dark ? 'dark' : 'light')
        } catch {
          /* ignore private mode */
        }
      }}
    >
      <Moon className="theme-moon size-4" strokeWidth={1.75} />
      <Sun className="theme-sun size-4" strokeWidth={1.75} />
    </button>
  )
}

function HeaderLogo() {
  return (
    <Link to="/" className="flex min-w-0 items-center gap-2.5">
      <img
        src="/logo.png"
        alt=""
        width={520}
        height={520}
        className="nav-logo-icon"
      />
      <span className="min-w-0">
        <span className="nav-brand block">{company.name}</span>
        <span className="nav-brand-en">{company.english}</span>
      </span>
    </Link>
  )
}

export function Header() {
  const [open, setOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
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
    <>
    <header ref={headerRef} className="site-header fixed top-0 z-50 w-full">
      <div className="nav-shell relative flex h-16 items-center justify-between gap-3">
        <HeaderLogo />
        <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center xl:flex" aria-label="القائمة الرئيسية">
          <NavLink to="/" end className={({ isActive }) => navClass(isActive)}>الرئيسية</NavLink>
          <NavLink to={pages.about} className={({ isActive }) => navClass(isActive)}>من نحن</NavLink>
          <NavLink to={pages.branches} className={({ isActive }) => navClass(isActive)}>فروعنا</NavLink>
          <div className="group relative">
            <NavLink to={pages.services} className={({ isActive }) => `inline-flex items-center gap-1 ${navClass(isActive)}`}>
              خدماتنا
              <ChevronDown className="size-3.5 opacity-70 transition group-hover:rotate-180" />
            </NavLink>
            <div className="nav-dropdown invisible absolute left-1/2 top-full z-30 w-[22rem] -translate-x-1/2 pt-3 opacity-0 transition group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
              <div className="nav-dropdown-panel max-h-[70vh] overflow-auto rounded-2xl p-2 shadow-xl">
                {services.map((service) => (
                  <NavLink key={service.slug} to={serviceHref(service.slug)} className="nav-drop-link">
                    {service.menu}
                  </NavLink>
                ))}
              </div>
            </div>
          </div>
          {links.slice(3).map((link) => (
            <NavLink key={link.to} to={link.to} className={({ isActive }) => navClass(isActive)}>
              {link.label}
            </NavLink>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href={whatsappHref('مرحبًا، أرغب بالتواصل مع بولار ستار')} className="nav-cta hidden sm:inline-flex">
            تواصل معنا
          </a>
          <a href={telHref()} className="nav-icon" aria-label="اتصال">
            <Phone className="size-4" strokeWidth={1.75} />
          </a>
          <a href={whatsappHref('مرحبًا، أرغب بالتواصل مع بولار ستار')} className="nav-icon" aria-label="واتساب">
            <WhatsAppIcon className="size-4" />
          </a>
          <ThemeToggle />
          <button
            type="button"
            className="nav-menu xl:hidden"
            aria-expanded={open}
            aria-label={open ? 'إغلاق القائمة' : 'فتح القائمة'}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>
      {open ? createPortal(
        <div className="xl:hidden">
          <button type="button" className="nav-overlay fixed inset-0 z-50" aria-label="إغلاق القائمة" onClick={() => setOpen(false)} />
          <aside className="nav-drawer fixed inset-y-0 end-0 z-50 flex w-[min(100%,320px)] flex-col" role="dialog" aria-modal="true" aria-label="القائمة الرئيسية">
            <div className="nav-drawer-head flex items-center justify-between px-4 py-3">
              <span className="nav-brand">{company.short}</span>
              <button type="button" className="nav-menu" aria-label="إغلاق القائمة" onClick={() => setOpen(false)}>
                <X className="size-5" />
              </button>
            </div>
            <nav className="flex flex-1 flex-col overflow-auto p-2" aria-label="قائمة الجوال">
              {links.slice(0, 3).map((link) => (
                <NavLink key={link.to} to={link.to} end={link.to === '/'} className={({ isActive }) => `nav-drawer-link${isActive ? ' is-active' : ''}`}>
                  {link.label}
                </NavLink>
              ))}
              <button type="button" className="nav-drawer-link text-start" onClick={() => setServicesOpen((value) => !value)}>
                خدماتنا
              </button>
              {servicesOpen ? services.map((service) => (
                <NavLink key={service.slug} to={serviceHref(service.slug)} className="nav-drawer-link ps-7 text-[13px]">
                  {service.menu}
                </NavLink>
              )) : null}
              {links.slice(3).map((link) => (
                <NavLink key={link.to} to={link.to} className={({ isActive }) => `nav-drawer-link${isActive ? ' is-active' : ''}`}>
                  {link.label}
                </NavLink>
              ))}
              <NavLink to={pages.contact} className="nav-cta mx-2 mt-2">تواصل معنا</NavLink>
            </nav>
          </aside>
        </div>,
        document.body,
      ) : null}
    </header>
    <div className="h-16" aria-hidden="true" />
    </>
  )
}
