import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Link, useParams } from 'react-router-dom';
import { PageIntro } from '../components/PageIntro.tsx';
import { Seo } from '../components/Seo.tsx';
import { pages } from '../content/paths.ts';
import { getProject } from '../content/projects.ts';
import { company, whatsappHref } from '../content/site.ts';
export default function ProjectPage() {
    const { slug = '' } = useParams();
    const project = getProject(slug);
    if (!project?.summary || !project.slug) {
        return (_jsxs("section", { className: "shell py-20", children: [_jsx("h1", { className: "text-3xl font-extrabold", children: "\u0644\u0627 \u062A\u062A\u0648\u0641\u0631 \u062A\u0641\u0627\u0635\u064A\u0644 \u0645\u0646\u0634\u0648\u0631\u0629 \u0644\u0647\u0630\u0627 \u0627\u0644\u0645\u0634\u0631\u0648\u0639" }), _jsx(Link, { to: pages.projects, className: "mt-4 inline-flex font-bold text-gold", children: "\u0627\u0644\u0639\u0648\u062F\u0629 \u0625\u0644\u0649 \u0627\u0644\u0645\u0634\u0627\u0631\u064A\u0639" })] }));
    }
    return (_jsxs(_Fragment, { children: [_jsx(Seo, { title: `${project.name} | ${company.short}`, description: project.summary, path: `/projects/${project.slug}`, crumbs: [{ name: 'الرئيسية', path: '/' }, { name: 'المشاريع', path: pages.projects }, { name: project.name, path: `/projects/${project.slug}` }] }), _jsx(PageIntro, { title: project.name, text: project.summary }), _jsxs("section", { className: "shell grid gap-8 py-14 lg:grid-cols-[0.8fr_1.2fr]", children: [_jsx("dl", { className: "panel p-6", children: project.facts?.map((fact) => (_jsxs("div", { className: "border-b border-line py-3 last:border-0", children: [_jsx("dt", { className: "text-sm text-muted", children: fact.label }), _jsx("dd", { className: "font-extrabold", children: fact.value })] }, fact.label))) }), _jsxs("div", { className: "space-y-6", children: [project.sections?.map((section) => (_jsxs("article", { children: [_jsx("h2", { className: "text-2xl font-extrabold", children: section.title }), section.text ? _jsx("p", { className: "mt-2 leading-8 text-muted", children: section.text }) : null, section.items ? _jsx("ul", { className: "mt-3 list-disc space-y-1 pe-5 text-muted", children: section.items.map((item) => _jsx("li", { children: item }, item)) }) : null] }, section.title))), _jsx("a", { href: whatsappHref(`مرحبًا، أرغب بالاستفسار عن مشروع ${project.name}`), className: "btn btn-gold", children: "\u0627\u0633\u062A\u0641\u0633\u0631 \u0639\u0646 \u0645\u0634\u0631\u0648\u0639 \u0645\u0634\u0627\u0628\u0647" })] })] })] }));
}
