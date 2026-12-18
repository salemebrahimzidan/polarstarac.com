import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { ContactForm } from '../../components/ContactForm.tsx';
import { pages } from '../../content/paths.ts';
import { PageHero } from '../../components/PageHero.tsx';
import { Seo } from '../../components/Seo.tsx';
import { mailHref, telHref, whatsappHref } from '../../content/site.ts';
import { photos } from '../../content/media.ts';
import { useCopy, useLocalized } from '../../i18n/context.tsx';
export default function ContactPage() {
    const copy = useCopy();
    const { company } = useLocalized();
    const crumbs = [{ name: copy.nav.home, path: '/' }, { name: copy.contact.title, path: pages.contact }];
    const cards = [
        { icon: Phone, title: copy.contact.call.replace('{phone}', company.phoneTel), value: company.phoneDisplay, href: telHref() },
        { icon: MessageCircle, title: copy.actions.whatsapp, value: company.whatsapp, href: whatsappHref() },
        { icon: Mail, title: copy.contact.mail, value: company.email, href: mailHref() },
        { icon: MapPin, title: copy.contact.hq, value: `${company.address} — ${company.addressDetail}`, href: company.maps },
    ];
    return (_jsxs(_Fragment, { children: [_jsx(Seo, { title: copy.contact.seoTitle, description: copy.contact.seoDescription, path: pages.contact, crumbs: crumbs }), _jsx(PageHero, { eyebrow: copy.contact.eyebrow, title: copy.contact.title, text: copy.contact.lead, image: photos.office, crumbs: crumbs }), _jsxs("section", { className: "mx-auto grid max-w-6xl gap-8 px-4 py-16 lg:grid-cols-[0.85fr_1.15fr]", children: [_jsxs("div", { className: "grid gap-3", children: [cards.map((card) => (_jsxs("a", { href: card.href, target: card.href.startsWith('http') ? '_blank' : undefined, rel: "noreferrer", className: "flex gap-4 rounded-3xl bg-white p-5 ring-1 ring-black/5 hover:ring-gold", children: [_jsx(card.icon, { className: "size-6 shrink-0 text-gold" }), _jsxs("span", { children: [_jsx("span", { className: "block text-sm font-bold text-muted", children: card.title }), _jsx("span", { className: "mt-1 block font-extrabold", children: card.value })] })] }, card.title))), _jsxs("p", { className: "rounded-3xl bg-ink p-5 text-sm leading-7 text-white", children: [company.hours, _jsx("span", { className: "mt-1 block text-white/70", children: company.city })] })] }), _jsx(ContactForm, {})] })] }));
}
