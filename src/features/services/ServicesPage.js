import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Link } from 'react-router-dom';
import { PageHero } from '../../components/PageHero.tsx';
import { Seo } from '../../components/Seo.tsx';
import { pages, serviceHref } from '../../content/paths.ts';
import { photos } from '../../content/media.ts';
import { useCopy, useLocalized } from '../../i18n/context.tsx';
export default function ServicesPage() {
    const copy = useCopy();
    const { services, workSteps } = useLocalized();
    const crumbs = [{ name: copy.nav.home, path: '/' }, { name: copy.services.title, path: pages.services }];
    return (_jsxs(_Fragment, { children: [_jsx(Seo, { title: copy.services.seoTitle, description: copy.services.seoDescription, path: pages.services, crumbs: crumbs }), _jsx(PageHero, { title: copy.services.title, text: copy.services.lead, image: photos.industrial, crumbs: crumbs }), _jsxs("section", { className: "shell py-16", children: [_jsx("div", { className: "grid gap-4 md:grid-cols-2", children: services.map((service, index) => (_jsxs(Link, { to: serviceHref(service.slug), className: "panel p-6 transition hover:-translate-y-1 hover:shadow-xl", children: [_jsx("p", { className: "text-sm font-extrabold text-gold", children: String(index + 1).padStart(2, '0') }), _jsx("h2", { className: "mt-2 text-xl font-extrabold", children: service.title }), _jsx("p", { className: "mt-2 leading-7 text-muted", children: service.summary })] }, service.slug))) }), _jsx("h2", { className: "mt-14 text-2xl font-extrabold", children: copy.services.how }), _jsx("div", { className: "mt-6 grid gap-4 md:grid-cols-3", children: workSteps.map((step, index) => (_jsxs("article", { className: "rounded-3xl bg-ink p-6 text-white", children: [_jsx("p", { className: "ice", children: index + 1 }), _jsx("h3", { className: "mt-2 text-xl font-extrabold", children: step.title }), _jsx("p", { className: "mt-2 leading-7 text-white/75", children: step.text })] }, step.title))) })] })] }));
}
