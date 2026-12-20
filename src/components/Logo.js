import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Link } from 'react-router-dom';
import { useLocalized } from '../i18n/context.tsx';
export function Logo({ light = false }) {
    const { company } = useLocalized();
    return (_jsxs(Link, { to: "/", className: "flex min-w-0 items-center gap-3", children: [_jsx("img", { src: "/logo.png", alt: "", width: 520, height: 520, className: "size-12 shrink-0 rounded-lg" }), _jsxs("span", { className: "min-w-0", children: [_jsx("span", { className: `block truncate text-sm font-extrabold leading-5 ${light ? 'text-white' : 'text-ink'}`, children: company.short }), _jsx("span", { className: `block text-[11px] font-semibold tracking-[0.08em] ${light ? 'ice' : 'text-gold'}`, children: company.english })] })] }));
}
