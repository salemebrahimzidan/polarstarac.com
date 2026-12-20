import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { MessageCircle } from 'lucide-react';
import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { whatsappHref } from '../content/site.ts';
import { useCopy } from '../i18n/context.tsx';
import { Footer } from './Footer.tsx';
import { Header } from './Header.tsx';
export function Layout() {
    const { pathname } = useLocation();
    const copy = useCopy();
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname]);
    return (_jsxs("div", { className: "min-h-screen overflow-x-hidden", children: [_jsx(Header, {}), _jsx("main", { children: _jsx(Outlet, {}) }), _jsx(Footer, {}), _jsx("a", { href: whatsappHref(copy.home.whatsapp), className: "fixed bottom-4 end-4 z-40 grid size-12 place-items-center rounded-full bg-[#128C7E] text-white shadow-lg ring-2 ring-white", "aria-label": copy.actions.whatsapp, children: _jsx(MessageCircle, { className: "size-7" }) })] }));
}
