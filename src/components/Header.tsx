import { Check, ChevronDown, Languages, Menu, Moon, Phone, Sun, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { pages, serviceHref } from '../content/paths.ts'
import { telHref, whatsappHref } from '../content/site.ts'
import { useCopy, useLocalized, usePreferences } from '../i18n/context.tsx'
import { WhatsAppIcon } from './SocialIcons.tsx'

function navClass(active: boolean) {
  return `nav-link${active ? ' is-active' : ''}`
}

function ThemeToggle() {
  const copy = useCopy()
  const { theme, toggleTheme } = usePreferences()
  return (
    <button
      type="button"
      className="nav-icon"
      aria-label={theme === 'dark' ? copy.actions.themeLight : copy.actions.themeDark}
      onClick={toggleTheme}
    >
      <Moon className="theme-moon size-4" strokeWidth={1.75} />
      <Sun className="theme-sun size-4" strokeWidth={1.75} />
    </button>
  )
}

function LanguageMenu() {
  const copy = useCopy()
  const { locale, setLocale } = usePreferences()
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const options = [
    { id: 'ar' as const, label: copy.actions.arabic },
    { id: 'en' as const, label: copy.actions.english },
  ]

  useEffect(() => {
    if (!open) return
    function onPointer(event: MouseEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false)
    }
    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', onPointer)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onPointer)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <div ref={rootRef} className="nav-lang relative">
      <button
        type="button"
        className="nav-icon"
        aria-label={copy.actions.language}
        title={copy.actions.language}
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        <Languages className="size-4" strokeWidth={1.75} />
      </button>
      {open ? (
        <div
          className="absolute end-0 top-[calc(100%+0.5rem)] z-[80] min-w-40 max-w-[calc(100vw-1.5rem)] overflow-hidden rounded-xl border border-line bg-card p-1 shadow-lg"
          role="menu"
          aria-label={copy.actions.language}
        >
          {options.map((option) => {
            const selected = option.id === locale
            return (
              <button
                key={option.id}
                type="button"
                role="menuitemradio"
                aria-checked={selected}
                className={`flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2 text-start text-sm font-semibold transition ${
                  selected ? 'bg-gold/10 text-gold' : 'text-muted hover:bg-gold/10 hover:text-gold'
                }`}
                onClick={() => {
                  setLocale(option.id)
                  setOpen(false)
                }}
              >
                <span>{option.label}</span>
                {selected ? <Check className="size-3.5 shrink-0" strokeWidth={2.25} aria-hidden="true" /> : null}
              </button>
            )
          })}
        </div>
      ) : null}
    </div>
  )
}

function HeaderLogo() {
  const { company } = useLocalized()
  const { locale } = usePreferences()
  const desktopBrand = locale === 'en' ? company.short : company.name
  const brandSub = locale === 'en' ? 'Air Conditioning & Contracting' : company.english
  return (
    <Link to="/" className="flex min-w-0 max-w-full items-center gap-2 justify-self-start sm:gap-2.5">
      <img
        src="/logo.png"
        alt=""
        width={520}
        height={520}
        className="nav-logo-icon"
      />
      <span className="nav-brand-text min-w-0">
        <span className="nav-brand block xl:hidden">{company.short}</span>
        <span className="nav-brand hidden xl:block">{desktopBrand}</span>
        <span className="nav-brand-en">{brandSub}</span>
      </span>
    </Link>
  )
}

export function Header() {
  const [open, setOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const headerRef = useRef<HTMLElement>(null)
  const location = useLocation()
  const copy = useCopy()
  const { company, services } = useLocalized()
  const links = [
    { to: '/', label: copy.nav.home },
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

  return (
    <>
    <header ref={headerRef} className="site-header fixed top-0 z-50 w-full">
      <div className="nav-shell grid h-16 grid-cols-[minmax(0,1fr)_auto] items-center gap-1.5 min-[360px]:gap-2 sm:gap-3 xl:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
        <HeaderLogo />
        <nav className="hidden items-center justify-self-center xl:flex" aria-label={copy.nav.main}>
          <NavLink to="/" end className={({ isActive }) => navClass(isActive)}>{copy.nav.home}</NavLink>
          <NavLink to={pages.about} className={({ isActive }) => navClass(isActive)}>{copy.nav.about}</NavLink>
          <NavLink to={pages.branches} className={({ isActive }) => navClass(isActive)}>{copy.nav.branches}</NavLink>
          <div className="group relative">
            <NavLink to={pages.services} className={({ isActive }) => `inline-flex items-center gap-1 ${navClass(isActive)}`}>
              {copy.nav.services}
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
        <div className="nav-actions flex shrink-0 items-center justify-self-end gap-1 min-[360px]:gap-1.5 sm:gap-2">
          <a href={whatsappHref(copy.home.whatsapp)} className="nav-cta hidden sm:inline-flex">
            {copy.actions.contact}
          </a>
          <a href={telHref()} className="nav-icon" aria-label={copy.actions.call}>
            <Phone className="size-4" strokeWidth={1.75} />
          </a>
          <a href={whatsappHref(copy.home.whatsapp)} className="nav-icon" aria-label={copy.actions.whatsapp}>
            <WhatsAppIcon className="size-4" />
          </a>
          <LanguageMenu />
          <ThemeToggle />
          <button
            type="button"
            className="nav-menu xl:hidden"
            aria-expanded={open}
            aria-label={open ? copy.actions.closeMenu : copy.actions.openMenu}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>
      {open ? createPortal(
        <div className="xl:hidden">
          <button type="button" className="nav-overlay fixed inset-0 z-[70]" aria-label={copy.actions.closeMenu} onClick={() => setOpen(false)} />
          <aside className="nav-drawer fixed inset-y-0 end-0 z-[70] flex w-full flex-col sm:w-[min(100%,20rem)]" role="dialog" aria-modal="true" aria-label={copy.nav.main}>
            <div className="nav-drawer-head flex items-center justify-between px-4 py-3">
              <Link to="/" className="flex min-w-0 items-center gap-2" onClick={() => setOpen(false)}>
                <img
                  src="/logo.png"
                  alt=""
                  width={520}
                  height={520}
                  className="nav-logo-icon"
                />
                <span className="nav-brand">{company.short}</span>
              </Link>
              <div className="flex items-center gap-2">
                <LanguageMenu />
                <button type="button" className="nav-menu" aria-label={copy.actions.closeMenu} onClick={() => setOpen(false)}>
                  <X className="size-5" />
                </button>
              </div>
            </div>
            <nav className="flex flex-1 flex-col overflow-auto p-2" aria-label={copy.nav.mobile}>
              {links.slice(0, 3).map((link) => (
                <NavLink key={link.to} to={link.to} end={link.to === '/'} className={({ isActive }) => `nav-drawer-link${isActive ? ' is-active' : ''}`}>
                  {link.label}
                </NavLink>
              ))}
              <button type="button" className="nav-drawer-link text-start" onClick={() => setServicesOpen((value) => !value)}>
                {copy.nav.services}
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
              <NavLink to={pages.contact} className="nav-cta mx-2 mt-2">{copy.actions.contact}</NavLink>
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
