import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export function PageIntro({ title, text }) {
    return (_jsx("header", { className: "bg-ink text-white", children: _jsxs("div", { className: "shell py-12 md:py-16", children: [_jsx("h1", { className: "max-w-4xl text-3xl font-extrabold leading-snug md:text-4xl", children: title }), text ? _jsx("p", { className: "mt-4 max-w-3xl text-lg leading-8 text-white/80", children: text }) : null] }) }));
}
