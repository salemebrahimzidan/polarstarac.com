import { ChevronDown, Mail, Menu, Moon, Phone, Sun, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { NavLink, useLocation } from 'react-router-dom'
import { pages, serviceHref } from '../content/paths.ts'
import { telHref } from '../content/site.ts'
import { useCopy, useLocalized, usePreferences } from '../i18n/context.tsx'
import { Logo } from './Logo.tsx'

export function Header() {
  const [open, setOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const [headerHeight, setHeaderHeight] = useState(0)
  const headerRef = useRef<HTMLElement>(null)
  const location = useLocation()
  const copy = useCopy()
  const { theme, toggleTheme } = usePreferences()
  const { company, services } = useLocalized()

  const links = [
    { to: '/', label: copy.nav.home, end: true },
    { to: pages.about, label: copy.nav.about },
    { to: pages.branches, label: copy.nav.branches },
    { to: pages.certificates, label: copy.nav.certificates },
    { to: pages.projects, label: copy.nav.projects },
    { to: pages.blog, label: copy.nav.blog },
  ]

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

  const controls = (
    <>
      <LanguageMenu />
      <button type="button" className="grid size-9 place-items-center rounded-full border border-black/10 text-ink" onClick={toggleTheme} aria-label={theme === 'dark' ? copy.actions.themeLight : copy.actions.themeDark}>
        {theme === 'dark' ? <Sun className="size-4" /> : <Moon className="size-4" />}
      </button>
    </>
  )

  return (
    <header ref={headerRef} className="sticky top-0 z-40 border-b border-black/5 bg-white/95 backdrop-blur-md">
      <div className="shell relative flex h-[4.5rem] items-center">
        <Logo />
        <nav className="absolute start-1/2 hidden -translate-x-1/2 items-center rtl:translate-x-1/2 lg:flex" aria-label={copy.nav.main}>
          <NavLink to="/" end className={({ isActive }) => itemClass(isActive)}>{copy.nav.home}</NavLink>
          <NavLink to={pages.about} className={({ isActive }) => itemClass(isActive)}>{copy.nav.about}</NavLink>
          <NavLink to={pages.branches} className={({ isActive }) => itemClass(isActive)}>{copy.nav.branches}</NavLink>
          <div className="group relative">
            <NavLink to={pages.services} className={({ isActive }) => `inline-flex items-center gap-1 ${itemClass(isActive)}`}>
              {copy.nav.services}
              <ChevronDown className="size-3.5 opacity-60 transition group-hover:rotate-180" />
            </NavLink>
            <div className="invisible absolute start-0 top-full z-30 w-80 translate-y-2 pt-3 opacity-0 transition duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
              <div className="max-h-[70vh] overflow-auto rounded-2xl border border-black/5 bg-white p-2 shadow-xl">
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
        <div className="ms-auto flex items-center gap-2">
          <div className="hidden items-center gap-2 sm:flex">{controls}</div>
          <NavLink to={pages.contact} className="hidden h-9 items-center justify-center gap-2 rounded-[12px] bg-[#022B48] px-3 text-sm font-semibold text-white shadow-sm transition-all duration-500 hover:bg-[#022B48]/90 sm:px-4 lg:inline-flex">
            <Mail className="size-4 shrink-0" aria-hidden="true" />
            {copy.actions.contact}
          </NavLink>
          <a href={telHref()} className="grid size-10 place-items-center rounded-full bg-ink text-white lg:hidden" aria-label={copy.actions.call}>
            <Phone className="size-4" />
          </a>
          <button type="button" className="grid size-10 place-items-center rounded-full border border-black/10 text-ink lg:hidden" aria-expanded={open} aria-label={open ? copy.actions.closeMenu : copy.actions.openMenu} onClick={() => {
            if (headerRef.current) setHeaderHeight(headerRef.current.offsetHeight)
            setOpen((value) => !value)
          }}>
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>
      {open ? createPortal(
        <div className="fixed inset-x-0 bottom-0 z-50 overflow-auto bg-white px-4 py-5 lg:hidden" style={{ top: headerHeight }}>
          <div className="mb-4 flex items-center justify-between gap-3">
            <p className="text-xs font-bold tracking-[0.18em] text-gold">{company.english}</p>
            <div className="flex items-center gap-2 sm:hidden">{controls}</div>
          </div>
          <nav className="mx-auto grid max-w-lg gap-2" aria-label={copy.nav.mobile}>
            {links.slice(0, 3).map((link) => (
              <NavLink key={link.to} to={link.to} end={link.end} className={({ isActive }) => `rounded-2xl px-4 py-3 font-bold ${isActive ? 'bg-ink text-white' : 'bg-mist text-ink'}`}>
                {link.label}
              </NavLink>
            ))}
            <button type="button" className="rounded-2xl bg-mist px-4 py-3 text-start font-bold text-ink" onClick={() => setServicesOpen((value) => !value)}>
              {copy.nav.services}
            </button>
            {servicesOpen ? services.map((service) => (
              <NavLink key={service.slug} to={serviceHref(service.slug)} className="rounded-2xl px-4 py-3 text-sm font-semibold text-ink ring-1 ring-black/5">
                {service.menu}
              </NavLink>
            )) : null}
            {links.slice(3).map((link) => (
              <NavLink key={link.to} to={link.to} className={({ isActive }) => `rounded-2xl px-4 py-3 font-bold ${isActive ? 'bg-ink text-white' : 'bg-mist text-ink'}`}>
                {link.label}
              </NavLink>
            ))}
            <NavLink to={pages.contact} className="mt-2 inline-flex h-11 items-center justify-center gap-2 rounded-[12px] bg-[#022B48] px-4 text-sm font-semibold text-white shadow-sm transition-all duration-500 hover:bg-[#022B48]/90">
              <Mail className="size-4 shrink-0" aria-hidden="true" />
              {copy.actions.contact}
            </NavLink>
          </nav>
        </div>,
        document.body,
      ) : null}
    </header>
  )
}

const languages = [
  { id: 'en' as const, label: 'English' },
  { id: 'ar' as const, label: 'العربية' },
]

function LanguageMenu() {
  const { locale, setLocale } = usePreferences()
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const current = languages.find((item) => item.id === locale) ?? languages[1]

  useEffect(() => {
    if (!open) return
    function close(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false)
    }
    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('pointerdown', close)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', close)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  function choose(next: 'ar' | 'en') {
    setLocale(next)
    setOpen(false)
  }

  return (
    <div className="relative" ref={rootRef}>
      <button type="button" className="inline-flex h-9 items-center gap-2 rounded-md px-3 text-sm font-medium text-ink transition hover:bg-mist" aria-expanded={open} aria-haspopup="listbox" aria-label={locale === 'ar' ? 'تغيير اللغة' : 'Change language'} onClick={() => setOpen((value) => !value)}>
        <span lang={current.id}>{current.label}</span>
        <ChevronDown className={`size-4 shrink-0 opacity-70 transition ${open ? 'rotate-180' : ''}`} />
      </button>
      {open ? (
        <div className="absolute end-0 top-full z-40 mt-2 flex min-w-40 flex-col gap-1 overflow-hidden rounded-xl border border-black/5 bg-white p-1 shadow-xl" role="listbox" aria-label={locale === 'ar' ? 'اختر اللغة' : 'Choose language'}>
          {languages.map((item) => (
            <button key={item.id} type="button" role="option" lang={item.id} aria-selected={locale === item.id} className={`flex w-full items-center gap-2 rounded-lg px-3 py-2 text-start text-sm font-medium ${locale === item.id ? 'bg-mist text-ink' : 'text-ink hover:bg-mist'}`} onClick={() => choose(item.id)}>
              {item.label}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  )
}

function itemClass(active: boolean) {
  return `nav-item whitespace-nowrap px-3 py-2 text-sm font-semibold transition ${active ? 'is-active text-gold-deep' : 'text-ink/70 hover:text-ink'}`
}
