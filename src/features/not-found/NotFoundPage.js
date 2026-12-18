import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Link } from 'react-router-dom';
import { Seo } from '../../components/Seo.tsx';
import { useCopy } from '../../i18n/context.tsx';
export default function NotFoundPage() {
    const copy = useCopy();
    return (_jsxs("section", { className: "mx-auto max-w-xl px-4 py-24 text-center", children: [_jsx(Seo, { title: copy.notFound.title, description: copy.notFound.description, path: "/404" }), _jsx("p", { className: "text-sm font-bold text-gold", children: "404" }), _jsx("h1", { className: "mt-3 text-4xl font-extrabold", children: copy.notFound.heading }), _jsx("p", { className: "mt-4 leading-8 text-muted", children: copy.notFound.text }), _jsx(Link, { to: "/", className: "btn btn-ink mt-6", children: copy.actions.homeCta })] }));
}
