import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Link, useLocation, useParams } from 'react-router-dom';
import { ArticleBody } from '../../components/ArticleBody.tsx';
import { ContactForm } from '../../components/ContactForm.tsx';
import { PageHero } from '../../components/PageHero.tsx';
import { Seo } from '../../components/Seo.tsx';
import { pages, serviceHref } from '../../content/paths.ts';
import { getService } from '../../content/services.ts';
import { whatsappHref } from '../../content/site.ts';
import { useCopy, useLocalized } from '../../i18n/context.tsx';
export default function ServicePage() {
    const { slug = '' } = useParams();
    const { pathname } = useLocation();
    const copy = useCopy();
    const { company, services } = useLocalized();
    const found = getService(slug || pathname);
    const service = found ? services.find((item) => item.slug === found.slug) : undefined;
    if (!service) {
        return (_jsxs("section", { className: "mx-auto max-w-3xl px-4 py-20", children: [_jsx("h1", { className: "text-3xl font-extrabold", children: copy.actions.serviceMissing }), _jsx(Link, { to: pages.services, className: "mt-4 inline-flex font-bold text-gold-deep", children: copy.actions.backServices })] }));
    }
    const body = [service.lead, ...(service.points ? [`## ${copy.services.highlights}\n${service.points.map((point) => `- ${point}`).join('\n')}`] : []), ...service.blocks.map((block) => {
            const lines = [`## ${block.title}`];
            if (block.text)
                lines.push(block.text);
            if (block.items)
                lines.push(block.items.map((item) => `- ${item}`).join('\n'));
            return lines.join('\n\n');
        })].join('\n\n');
    const crumbs = [
        { name: copy.nav.home, path: '/' },
        { name: copy.nav.services, path: pages.services },
        { name: service.menu, path: serviceHref(service.slug) },
    ];
    return (_jsxs(_Fragment, { children: [_jsx(Seo, { title: `${service.title} - ${company.short}`, description: service.description, path: serviceHref(service.slug), image: service.image.jpg, crumbs: crumbs, jsonLd: {
                    '@context': 'https://schema.org',
                    '@type': 'Service',
                    name: service.title,
                    description: service.description,
                    provider: { '@type': 'HVACBusiness', name: company.name, telephone: company.phoneTel },
                    areaServed: 'Jeddah and Makkah',
                } }), _jsx(PageHero, { eyebrow: copy.services.eyebrow, title: service.title, text: service.summary, image: service.image, crumbs: crumbs }), _jsxs("section", { className: "mx-auto grid max-w-6xl gap-10 px-4 py-16 lg:grid-cols-[1.3fr_0.7fr]", children: [_jsxs("article", { className: "rounded-3xl bg-white p-6 ring-1 ring-black/5 md:p-8", children: [_jsx(ArticleBody, { text: body }), service.faqs ? (_jsxs("div", { className: "mt-10 space-y-3", children: [_jsx("h2", { className: "text-2xl font-extrabold", children: copy.services.faqs }), service.faqs.map((item) => (_jsxs("details", { className: "rounded-2xl bg-paper p-4", children: [_jsx("summary", { className: "cursor-pointer font-bold", children: item.q }), _jsx("p", { className: "mt-2 leading-8 text-muted", children: item.a })] }, item.q)))] })) : null] }), _jsxs("aside", { className: "space-y-4", children: [_jsxs("div", { className: "rounded-3xl bg-ink p-6 text-white", children: [_jsx("p", { className: "text-sm ice", children: copy.services.ask }), _jsx("p", { className: "mt-2 text-2xl font-extrabold", children: company.phoneDisplay }), _jsx("a", { href: whatsappHref(`${copy.services.ask}: ${service.title}`), className: "mt-4 inline-flex rounded-full bg-gold px-4 py-2 font-extrabold text-white", children: copy.actions.whatsapp })] }), _jsx(ContactForm, { presetService: service.title }), _jsxs("div", { className: "rounded-3xl bg-white p-5 ring-1 ring-black/5", children: [_jsx("h2", { className: "font-extrabold", children: copy.actions.otherServices }), _jsx("ul", { className: "mt-3 space-y-2 text-sm", children: services.filter((item) => item.slug !== service.slug).slice(0, 5).map((item) => (_jsx("li", { children: _jsx(Link, { to: serviceHref(item.slug), className: "font-semibold hover:text-gold-deep", children: item.menu }) }, item.slug))) })] })] })] })] }));
}
