import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Link, useLocation, useParams } from 'react-router-dom';
import { ArticleBody } from '../ui/ArticleBody.tsx';
import { ContactForm } from '../components/ContactForm.tsx';
import { PageIntro } from '../components/PageIntro.tsx';
import { Seo } from '../components/Seo.tsx';
import { pages, serviceHref } from '../content/paths.ts';
import { getService } from '../content/services.ts';
import { company } from '../content/site.ts';
export default function ServicePage() {
    const { slug = '' } = useParams();
    const { pathname } = useLocation();
    const service = getService(slug || pathname);
    if (!service) {
        return (_jsxs("section", { className: "shell py-20", children: [_jsx("h1", { className: "text-3xl font-extrabold", children: "\u0627\u0644\u062E\u062F\u0645\u0629 \u063A\u064A\u0631 \u0645\u0648\u062C\u0648\u062F\u0629" }), _jsx(Link, { to: pages.services, className: "mt-4 inline-flex font-bold text-gold", children: "\u0627\u0644\u0639\u0648\u062F\u0629 \u0625\u0644\u0649 \u0627\u0644\u062E\u062F\u0645\u0627\u062A" })] }));
    }
    const body = [
        service.lead,
        service.points ? `## أبرز ما تشمله الخدمة\n${service.points.map((point) => `- ${point}`).join('\n')}` : '',
        ...service.blocks.map((block) => [`## ${block.title}`, block.text, block.items?.map((item) => `- ${item}`).join('\n')].filter(Boolean).join('\n\n')),
    ].filter(Boolean).join('\n\n');
    return (_jsxs(_Fragment, { children: [_jsx(Seo, { title: `${service.title} - ${company.short}`, description: service.description, path: serviceHref(service.slug), image: service.image.jpg, crumbs: [{ name: 'الرئيسية', path: '/' }, { name: 'خدماتنا', path: pages.services }, { name: service.title, path: serviceHref(service.slug) }] }), _jsx(PageIntro, { title: service.title, text: service.summary }), _jsxs("section", { className: "shell grid gap-10 py-14 lg:grid-cols-[1.2fr_0.8fr]", children: [_jsx(ArticleBody, { text: body }), _jsx(ContactForm, { presetService: service.title })] }), service.faqs?.length ? (_jsxs("section", { className: "shell max-w-3xl pb-14", children: [_jsx("h2", { className: "text-2xl font-extrabold", children: "\u0623\u0633\u0626\u0644\u0629 \u0639\u0646 \u0627\u0644\u062E\u062F\u0645\u0629" }), _jsx("div", { className: "mt-4 space-y-3", children: service.faqs.map((item) => (_jsxs("details", { className: "panel p-4", children: [_jsx("summary", { className: "cursor-pointer font-extrabold", children: item.q }), _jsx("p", { className: "mt-3 leading-8 text-muted", children: item.a })] }, item.q))) })] })) : null] }));
}
