import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Link } from 'react-router-dom';
import { useCopy, usePreferences } from '../i18n/context.tsx';
import { SmartImage } from './SmartImage.tsx';
export function PageHero({ title, eyebrow, text, image, crumbs, }) {
    const copy = useCopy();
    const { locale } = usePreferences();
    return (_jsxs("section", { className: "relative overflow-hidden bg-ink text-white", children: [_jsx(SmartImage, { image: image, alt: "", className: "absolute inset-0 h-full w-full object-cover", width: 1600, height: 700 }), _jsx("div", { className: `absolute inset-0 ${locale === 'ar' ? 'bg-gradient-to-l' : 'bg-gradient-to-r'} from-ink/95 via-ink/80 to-ink/50` }), _jsxs("div", { className: "shell relative py-16 md:py-20", children: [_jsx("nav", { "aria-label": copy.crumbs, className: "mb-6 flex flex-wrap items-center gap-2 text-sm text-white/75", children: crumbs.map((crumb, index) => (_jsxs("span", { className: "flex items-center gap-2", children: [index > 0 ? _jsx("span", { "aria-hidden": "true", children: "/" }) : null, index === crumbs.length - 1 ? (_jsx("span", { className: "ice", children: crumb.name })) : (_jsx(Link, { to: crumb.path, className: "hover:text-white", children: crumb.name }))] }, crumb.path))) }), eyebrow ? _jsx("p", { className: "eyebrow mb-4 ice", children: eyebrow }) : null, _jsx("h1", { className: "max-w-4xl text-3xl font-extrabold leading-snug break-words md:text-4xl", children: title }), text ? _jsx("p", { className: "mt-5 max-w-3xl text-base leading-8 text-white/85 md:text-lg", children: text }) : null] })] }));
}
