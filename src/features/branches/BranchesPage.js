import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { MapPin } from 'lucide-react';
import { pages } from '../../content/paths.ts';
import { PageHero } from '../../components/PageHero.tsx';
import { Seo } from '../../components/Seo.tsx';
import { mailHref, telHref, whatsappHref } from '../../content/site.ts';
import { photos } from '../../content/media.ts';
import { useCopy, useLocalized, usePreferences } from '../../i18n/context.tsx';
export default function BranchesPage() {
    const copy = useCopy();
    const { locale } = usePreferences();
    const { company, serviceAreas } = useLocalized();
    const crumbs = [{ name: copy.nav.home, path: '/' }, { name: copy.branches.title, path: pages.branches }];
    const join = locale === 'ar' ? '، ' : ', ';
    return (_jsxs(_Fragment, { children: [_jsx(Seo, { title: copy.branches.seoTitle, description: copy.branches.seoDescription, path: pages.branches, crumbs: crumbs }), _jsx(PageHero, { title: copy.branches.title, text: copy.branches.lead, image: photos.city, crumbs: crumbs }), _jsxs("section", { className: "mx-auto max-w-6xl px-4 py-16", children: [_jsxs("article", { className: "grid gap-6 rounded-3xl bg-white p-6 ring-1 ring-black/5 md:grid-cols-[1.2fr_0.8fr] md:p-8", children: [_jsxs("div", { children: [_jsx("p", { className: "text-sm font-bold text-gold", children: copy.branches.hq }), _jsx("h2", { className: "mt-2 text-3xl font-extrabold", children: company.address }), _jsx("p", { className: "mt-2 text-lg", children: company.addressDetail }), _jsx("p", { className: "mt-4 leading-8 text-muted", children: copy.branches.body }), _jsxs("ul", { className: "mt-5 space-y-2 font-semibold", children: [_jsx("li", { children: _jsxs("a", { href: telHref(), children: [company.phoneDisplay, " \u2014 ", company.phoneTel] }) }), _jsx("li", { children: _jsxs("a", { href: whatsappHref(), children: [copy.actions.whatsapp, " ", company.whatsapp] }) }), _jsx("li", { children: _jsx("a", { href: mailHref(), children: company.email }) }), _jsx("li", { children: company.hours }), _jsx("li", { children: copy.branches.support })] })] }), _jsxs("a", { href: company.maps, target: "_blank", rel: "noreferrer", className: "grid content-center rounded-3xl bg-ink p-6 text-white", children: [_jsx(MapPin, { className: "size-8 ice" }), _jsx("p", { className: "mt-3 text-xl font-extrabold", children: copy.branches.openMap }), _jsx("p", { className: "mt-2 text-sm text-white/75", children: copy.branches.rating.replace('{reviews}', String(company.googleReviews)) })] })] }), _jsx("h2", { className: "mt-14 text-2xl font-extrabold", children: copy.branches.coverage }), _jsx("div", { className: "mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3", children: serviceAreas.map((area) => (_jsxs("article", { className: "rounded-3xl bg-white p-5 ring-1 ring-black/5", children: [_jsx("h3", { className: "text-xl font-extrabold", children: area.title }), _jsx("p", { className: "text-sm text-gold", children: area.subtitle }), _jsx("p", { className: "mt-3 text-sm leading-7 text-muted", children: area.items.join(join) })] }, area.title))) })] })] }));
}
