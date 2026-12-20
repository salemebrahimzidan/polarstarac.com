import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { whatsappHref } from '../content/site.ts';
import { useCopy, useLocalized } from '../i18n/context.tsx';
export function ContactForm({ presetService = '' }) {
    const [sent, setSent] = useState(false);
    const [error, setError] = useState('');
    const copy = useCopy();
    const { company, services } = useLocalized();
    function onSubmit(event) {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        const name = String(data.get('name') ?? '').trim();
        const phone = String(data.get('phone') ?? '').trim();
        const email = String(data.get('email') ?? '').trim();
        const city = String(data.get('city') ?? '').trim();
        const service = String(data.get('service') ?? '').trim();
        const message = String(data.get('message') ?? '').trim();
        if (name.length < 2 || phone.length < 9) {
            setError(copy.form.error);
            return;
        }
        const text = [
            copy.form.intro,
            `${copy.form.nameLine}: ${name}`,
            `${copy.form.phoneLine}: ${phone}`,
            email ? `${copy.form.emailLine}: ${email}` : '',
            city ? `${copy.form.cityLine}: ${city}` : '',
            service ? `${copy.form.serviceLine}: ${service}` : '',
            message ? `${copy.form.detailsLine}: ${message}` : '',
        ].filter(Boolean).join('\n');
        setError('');
        setSent(true);
        window.open(whatsappHref(text), '_blank', 'noopener,noreferrer');
    }
    return (_jsxs("form", { onSubmit: onSubmit, className: "panel grid gap-4 p-6", children: [_jsxs("div", { children: [_jsx("h2", { className: "text-2xl font-extrabold text-ink", children: copy.form.title }), _jsx("p", { className: "mt-2 text-sm leading-7 text-muted", children: copy.form.note.replace('{phone}', company.phoneDisplay) })] }), _jsxs("label", { className: "grid gap-1 text-sm font-semibold", children: [copy.form.name, _jsx("input", { name: "name", required: true, autoComplete: "name", className: "field" })] }), _jsxs("div", { className: "grid gap-4 sm:grid-cols-2", children: [_jsxs("label", { className: "grid gap-1 text-sm font-semibold", children: [copy.form.phone, _jsx("input", { name: "phone", required: true, inputMode: "tel", autoComplete: "tel", className: "field", placeholder: "05xxxxxxxx" })] }), _jsxs("label", { className: "grid gap-1 text-sm font-semibold", children: [copy.form.email, _jsx("input", { name: "email", type: "email", autoComplete: "email", className: "field" })] })] }), _jsxs("div", { className: "grid gap-4 sm:grid-cols-2", children: [_jsxs("label", { className: "grid gap-1 text-sm font-semibold", children: [copy.form.city, _jsx("input", { name: "city", className: "field", placeholder: copy.form.cityHint })] }), _jsxs("label", { className: "grid gap-1 text-sm font-semibold", children: [copy.form.service, _jsxs("select", { name: "service", defaultValue: presetService, className: "field", children: [_jsx("option", { value: "", children: copy.form.choose }), services.map((service) => _jsx("option", { value: service.title, children: service.menu }, service.slug))] })] })] }), _jsxs("label", { className: "grid gap-1 text-sm font-semibold", children: [copy.form.message, _jsx("textarea", { name: "message", rows: 4, className: "field" })] }), error ? _jsx("p", { className: "text-sm font-bold text-red-700", children: error }) : null, _jsx("button", { type: "submit", className: "btn btn-gold", children: sent ? copy.form.sent : copy.form.send })] }));
}
