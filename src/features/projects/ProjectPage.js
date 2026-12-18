import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Link, useParams } from 'react-router-dom';
import { PageHero } from '../../components/PageHero.tsx';
import { Seo } from '../../components/Seo.tsx';
import { getProject } from '../../content/projects.ts';
import { whatsappHref } from '../../content/site.ts';
import { photos } from '../../content/media.ts';
import { useCopy, useLocalized } from '../../i18n/context.tsx';
export default function ProjectPage() {
    const { slug = '' } = useParams();
    const copy = useCopy();
    const { company, projects } = useLocalized();
    const found = getProject(slug);
    const project = found ? projects.find((item) => item.slug === found.slug) : undefined;
    if (!project || !project.summary) {
        return (_jsxs("section", { className: "mx-auto max-w-3xl px-4 py-20", children: [_jsx("h1", { className: "text-3xl font-extrabold", children: copy.actions.projectMissing }), _jsx(Link, { to: "/projects", className: "mt-4 inline-flex font-bold text-gold-deep", children: copy.actions.backProjects })] }));
    }
    const crumbs = [
        { name: copy.nav.home, path: '/' },
        { name: copy.nav.projects, path: '/projects' },
        { name: project.name, path: `/projects/${project.slug}` },
    ];
    return (_jsxs(_Fragment, { children: [_jsx(Seo, { title: `${project.name} | ${company.short}`, description: project.summary, path: `/projects/${project.slug}`, crumbs: crumbs }), _jsx(PageHero, { title: project.name, text: project.summary, image: project.image ?? photos.makkah, crumbs: crumbs }), _jsxs("section", { className: "mx-auto grid max-w-6xl gap-8 px-4 py-16 lg:grid-cols-[0.8fr_1.2fr]", children: [_jsx("dl", { className: "rounded-3xl bg-white p-6 ring-1 ring-black/5", children: project.facts?.map((fact) => (_jsxs("div", { className: "border-b border-line py-3 last:border-0", children: [_jsx("dt", { className: "text-sm text-muted", children: fact.label }), _jsx("dd", { className: "font-extrabold", children: fact.value })] }, fact.label))) }), _jsxs("div", { className: "space-y-6", children: [project.sections?.map((section) => (_jsxs("article", { className: "rounded-3xl bg-white p-6 ring-1 ring-black/5", children: [_jsx("h2", { className: "text-2xl font-extrabold", children: section.title }), section.text ? _jsx("p", { className: "mt-3 leading-8", children: section.text }) : null, section.items ? _jsx("ol", { className: "mt-3 list-decimal space-y-2 ps-5 leading-8", children: section.items.map((item) => _jsx("li", { children: item }, item)) }) : null] }, section.title))), _jsx("a", { href: whatsappHref(`${copy.projects.ask}: ${project.name}`), className: "inline-flex rounded-full bg-gold px-5 py-3 font-extrabold text-white", children: copy.projects.ask }), _jsx("p", { children: _jsx(Link, { to: "/makkah-residential-building-ac", className: "font-bold text-gold-deep", children: copy.projects.read }) })] })] })] }));
}
