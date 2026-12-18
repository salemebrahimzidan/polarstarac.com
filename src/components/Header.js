import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { ChevronDown, Menu, Moon, Phone, Sun, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { NavLink, useLocation } from 'react-router-dom';
import { pages, serviceHref } from '../content/paths.ts';
import { telHref, whatsappHref } from '../content/site.ts';
import { useCopy, useLocalized, usePreferences } from '../i18n/context.tsx';
import { Logo } from './Logo.tsx';
export function Header() {
    const [open, setOpen] = useState(false);
    const [servicesOpen, setServicesOpen] = useState(false);
    const [headerHeight, setHeaderHeight] = useState(0);
    const headerRef = useRef(null);
    const location = useLocation();
    const copy = useCopy();
    const { locale, theme, toggleLocale, toggleTheme } = usePreferences();
    const { company, services } = useLocalized();
    const links = [
        { to: '/', label: copy.nav.home, end: true },
        { to: pages.about, label: copy.nav.about },
        { to: pages.branches, label: copy.nav.branches },
        { to: pages.certificates, label: copy.nav.certificates },
        { to: pages.projects, label: copy.nav.projects },
        { to: pages.blog, label: copy.nav.blog },
    ];
    useEffect(() => {
        setOpen(false);
        setServicesOpen(false);
    }, [location.pathname]);
    useEffect(() => {
        document.body.style.overflow = open ? 'hidden' : '';
        return () => {
            document.body.style.overflow = '';
        };
    }, [open]);
    const controls = (_jsxs(_Fragment, { children: [_jsx("button", { type: "button", className: "rounded-full border border-black/10 px-3 py-1.5 text-xs font-extrabold text-ink", onClick: toggleLocale, "aria-label": locale === 'ar' ? 'English' : 'العربية', children: copy.actions.language }), _jsx("button", { type: "button", className: "grid size-10 place-items-center rounded-full border border-black/10 text-ink", onClick: toggleTheme, "aria-label": theme === 'dark' ? copy.actions.themeLight : copy.actions.themeDark, children: theme === 'dark' ? _jsx(Sun, { className: "size-4" }) : _jsx(Moon, { className: "size-4" }) })] }));
    return (_jsxs("header", { ref: headerRef, className: "sticky top-0 z-40 border-b border-black/5 bg-white/95 backdrop-blur-md", children: [_jsx("div", { className: "hidden border-b border-gold/30 bg-ink text-white lg:block", children: _jsxs("div", { className: "shell flex items-center justify-between gap-4 py-2 text-xs", children: [_jsx("p", { className: "truncate text-white/75", children: company.tagline }), _jsxs("div", { className: "flex items-center gap-5 text-white/90", children: [_jsx("a", { href: telHref(), className: "font-bold hover:text-gold", children: company.phoneDisplay }), _jsx("span", { className: "text-white/40", children: "|" }), _jsx("span", { children: company.hours })] })] }) }), _jsxs("div", { className: "shell flex items-center justify-between gap-3 py-3", children: [_jsx(Logo, {}), _jsxs("nav", { className: "hidden items-center xl:flex", "aria-label": copy.nav.main, children: [_jsx(NavLink, { to: "/", end: true, className: ({ isActive }) => itemClass(isActive), children: copy.nav.home }), _jsx(NavLink, { to: pages.about, className: ({ isActive }) => itemClass(isActive), children: copy.nav.about }), _jsx(NavLink, { to: pages.branches, className: ({ isActive }) => itemClass(isActive), children: copy.nav.branches }), _jsxs("div", { className: "group relative", children: [_jsxs(NavLink, { to: pages.services, className: ({ isActive }) => `inline-flex items-center gap-1 ${itemClass(isActive)}`, children: [copy.nav.services, _jsx(ChevronDown, { className: "size-3.5 opacity-60" })] }), _jsx("div", { className: "invisible absolute end-0 top-full z-30 w-[22rem] pt-3 opacity-0 transition group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100", children: _jsx("div", { className: "max-h-[70vh] overflow-auto rounded-2xl border border-black/5 bg-white p-2 shadow-2xl", children: services.map((service) => (_jsx(NavLink, { to: serviceHref(service.slug), className: "block rounded-xl px-3 py-2.5 text-sm font-semibold leading-6 text-ink hover:bg-mist", children: service.menu }, service.slug))) }) })] }), links.slice(3).map((link) => (_jsx(NavLink, { to: link.to, className: ({ isActive }) => itemClass(isActive), children: link.label }, link.to)))] }), _jsxs("div", { className: "flex items-center gap-2", children: [_jsx("div", { className: "hidden items-center gap-2 sm:flex", children: controls }), _jsx("a", { href: whatsappHref(copy.home.whatsapp), className: "btn btn-gold hidden px-4 py-2 text-sm lg:inline-flex", children: copy.actions.contact }), _jsx("a", { href: telHref(), className: "grid size-10 place-items-center rounded-full bg-ink text-white xl:hidden", "aria-label": copy.actions.call, children: _jsx(Phone, { className: "size-4" }) }), _jsx("button", { type: "button", className: "grid size-10 place-items-center rounded-full border border-black/10 text-ink xl:hidden", "aria-expanded": open, "aria-label": open ? copy.actions.closeMenu : copy.actions.openMenu, onClick: () => {
                                    if (headerRef.current)
                                        setHeaderHeight(headerRef.current.offsetHeight);
                                    setOpen((value) => !value);
                                }, children: open ? _jsx(X, { className: "size-5" }) : _jsx(Menu, { className: "size-5" }) })] })] }), open ? createPortal(_jsxs("div", { className: "fixed inset-x-0 bottom-0 z-50 overflow-auto bg-white px-4 py-5 xl:hidden", style: { top: headerHeight }, children: [_jsxs("div", { className: "mb-4 flex items-center justify-between gap-3", children: [_jsx("p", { className: "text-xs font-bold tracking-[0.18em] text-gold", children: company.english }), _jsx("div", { className: "flex items-center gap-2", children: controls })] }), _jsxs("nav", { className: "mx-auto grid max-w-lg gap-2", "aria-label": copy.nav.mobile, children: [links.slice(0, 3).map((link) => (_jsx(NavLink, { to: link.to, end: link.end, className: ({ isActive }) => `rounded-2xl px-4 py-3 font-bold ${isActive ? 'bg-ink text-white' : 'bg-mist text-ink'}`, children: link.label }, link.to))), _jsx("button", { type: "button", className: "rounded-2xl bg-mist px-4 py-3 text-start font-bold text-ink", onClick: () => setServicesOpen((value) => !value), children: copy.nav.services }), servicesOpen ? services.map((service) => (_jsx(NavLink, { to: serviceHref(service.slug), className: "rounded-2xl px-4 py-3 text-sm font-semibold text-ink ring-1 ring-black/5", children: service.menu }, service.slug))) : null, links.slice(3).map((link) => (_jsx(NavLink, { to: link.to, className: ({ isActive }) => `rounded-2xl px-4 py-3 font-bold ${isActive ? 'bg-ink text-white' : 'bg-mist text-ink'}`, children: link.label }, link.to))), _jsx(NavLink, { to: pages.contact, className: "btn btn-gold mt-2", children: copy.actions.contact })] })] }), document.body) : null] }));
}
function itemClass(active) {
    return `border-b-2 px-2.5 py-2 text-[13px] font-bold transition ${active ? 'border-gold text-gold-deep' : 'border-transparent text-ink/80 hover:text-ink'}`;
}
