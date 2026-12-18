import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { PageHero } from '../../components/PageHero.tsx';
import { Seo } from '../../components/Seo.tsx';
import { photos } from '../../content/media.ts';
import { useCopy, useLocalized } from '../../i18n/context.tsx';
export default function ProjectsPage() {
    const copy = useCopy();
    const { projects, projectCategories } = useLocalized();
    const [filter, setFilter] = useState('all');
    const visible = useMemo(() => projects.filter((project) => filter === 'all' || project.category === filter), [filter, projects]);
    const crumbs = [{ name: copy.nav.home, path: '/' }, { name: copy.projects.title, path: '/projects' }];
    return (_jsxs(_Fragment, { children: [_jsx(Seo, { title: copy.projects.seoTitle, description: copy.projects.seoDescription, path: "/projects", crumbs: crumbs }), _jsx(PageHero, { title: copy.projects.title, text: copy.projects.lead, image: photos.tower, crumbs: crumbs }), _jsxs("section", { className: "shell py-16", children: [_jsx("div", { className: "flex gap-2 overflow-x-auto pb-2", children: projectCategories.map((category) => (_jsx("button", { type: "button", onClick: () => setFilter(category.id), className: `shrink-0 rounded-full px-4 py-2 text-sm font-bold ${filter === category.id ? 'bg-ink text-white' : 'bg-white ring-1 ring-black/10'}`, children: category.label }, category.id))) }), _jsx("ul", { className: "mt-6 divide-y divide-line overflow-hidden rounded-2xl bg-white ring-1 ring-black/5", children: visible.map((project) => {
                            const row = (_jsxs("span", { className: "flex items-center justify-between gap-4 px-5 py-4", children: [_jsx("span", { className: "font-extrabold text-ink", children: project.name }), _jsxs("span", { className: "flex shrink-0 items-center gap-3", children: [project.slug ? _jsx("span", { className: "text-xs font-bold text-gold-deep", children: copy.actions.details }) : null, _jsx("span", { className: "text-sm font-bold text-gold", children: project.area })] })] }));
                            return project.slug ? (_jsx("li", { children: _jsx(Link, { to: `/projects/${project.slug}`, className: "block hover:bg-mist", children: row }) }, project.name)) : (_jsx("li", { children: row }, `${project.category}-${project.name}`));
                        }) })] })] }));
}
