import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { partnerLogos } from '../../content/media.ts';
import { useCopy } from '../../i18n/context.tsx';
export function PartnerStrip() {
    const copy = useCopy();
    return (_jsx("section", { className: "border-y border-line bg-paper py-16", children: _jsxs("div", { className: "shell text-center", children: [_jsx("p", { className: "eyebrow justify-center", children: copy.partners.eyebrow }), _jsx("h2", { className: "mx-auto mt-3 max-w-2xl text-2xl font-extrabold leading-snug text-ink md:text-3xl", children: copy.partners.title }), _jsx("ul", { className: "mt-10 flex flex-wrap items-center justify-center gap-x-5 gap-y-6", children: partnerLogos.map((src) => (_jsx("li", { children: _jsx("img", { src: src, alt: copy.partners.alt, width: "112", height: "112", loading: "lazy", className: "keep-light size-16 rounded-full bg-white object-cover ring-1 ring-black/10 sm:size-20" }) }, src))) })] }) }));
}
