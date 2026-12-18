import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { PageHero } from '../../components/PageHero.tsx';
import { pages } from '../../content/paths.ts';
import { Seo } from '../../components/Seo.tsx';
import { photos } from '../../content/media.ts';
import { useCopy, useLocalized } from '../../i18n/context.tsx';
export function PrivacyPage() {
    const copy = useCopy();
    const { company, privacySections } = useLocalized();
    const crumbs = [{ name: copy.nav.home, path: '/' }, { name: copy.legal.privacyTitle, path: pages.privacy }];
    return (_jsxs(_Fragment, { children: [_jsx(Seo, { title: `${copy.legal.privacyTitle} - ${company.short}`, description: copy.legal.privacyDescription, path: pages.privacy, crumbs: crumbs }), _jsx(PageHero, { title: copy.legal.privacyTitle, text: copy.legal.privacyLead, image: photos.office, crumbs: crumbs }), _jsxs("article", { className: "prose-page", children: [_jsx("p", { children: copy.legal.privacyIntro }), privacySections.map((section) => (_jsxs("section", { children: [_jsx("h2", { children: section.title }), _jsx("p", { children: section.text })] }, section.title))), _jsx("h2", { children: copy.legal.contactTitle }), _jsxs("p", { children: [company.phoneTel, " \u2014 ", company.email, " \u2014 ", company.address, ". ", company.hours, "."] })] })] }));
}
export function TermsPage() {
    const copy = useCopy();
    const { company, termsSections } = useLocalized();
    const crumbs = [{ name: copy.nav.home, path: '/' }, { name: copy.legal.termsTitle, path: pages.terms }];
    return (_jsxs(_Fragment, { children: [_jsx(Seo, { title: `${copy.legal.termsTitle} - ${company.short}`, description: copy.legal.termsDescription, path: pages.terms, crumbs: crumbs }), _jsx(PageHero, { title: copy.legal.termsTitle, text: copy.legal.termsLead, image: photos.engineering, crumbs: crumbs }), _jsxs("article", { className: "prose-page", children: [termsSections.map((section) => (_jsxs("section", { children: [_jsx("h2", { children: section.title }), _jsx("p", { children: section.text })] }, section.title))), _jsx("p", { children: company.english })] })] }));
}
