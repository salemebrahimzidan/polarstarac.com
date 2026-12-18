import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { pages } from '../../content/paths.ts';
import { PageHero } from '../../components/PageHero.tsx';
import { Seo } from '../../components/Seo.tsx';
import { photos } from '../../content/media.ts';
import { useCopy, useLocalized } from '../../i18n/context.tsx';
export default function FaqPage() {
    const copy = useCopy();
    const { faqPageItems, homeFaqs } = useLocalized();
    const items = [...faqPageItems, ...homeFaqs];
    const crumbs = [{ name: copy.nav.home, path: '/' }, { name: copy.faq.title, path: pages.faq }];
    return (_jsxs(_Fragment, { children: [_jsx(Seo, { title: copy.faq.seoTitle, description: copy.faq.seoDescription, path: pages.faq, crumbs: crumbs, jsonLd: {
                    '@context': 'https://schema.org',
                    '@type': 'FAQPage',
                    mainEntity: items.map((item) => ({
                        '@type': 'Question',
                        name: item.q,
                        acceptedAnswer: { '@type': 'Answer', text: item.a },
                    })),
                } }), _jsx(PageHero, { title: copy.faq.title, text: copy.faq.lead, image: photos.office, crumbs: crumbs }), _jsx("section", { className: "mx-auto max-w-3xl space-y-3 px-4 py-16", children: items.map((item) => (_jsxs("details", { className: "rounded-2xl bg-white p-5 ring-1 ring-black/5", children: [_jsx("summary", { className: "cursor-pointer font-extrabold", children: item.q }), _jsx("p", { className: "mt-3 leading-8 text-muted", children: item.a })] }, item.q))) })] }));
}
