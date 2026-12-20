import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Link } from 'react-router-dom';
import { SmartImage } from '../../components/SmartImage.tsx';
import { PageHero } from '../../components/PageHero.tsx';
import { Seo } from '../../components/Seo.tsx';
import { pages, postHref } from '../../content/paths.ts';
import { photos } from '../../content/media.ts';
import { useCopy, useLocalized } from '../../i18n/context.tsx';
export default function BlogPage() {
    const copy = useCopy();
    const { posts } = useLocalized();
    const crumbs = [{ name: copy.nav.home, path: '/' }, { name: copy.blog.title, path: pages.blog }];
    return (_jsxs(_Fragment, { children: [_jsx(Seo, { title: copy.blog.seoTitle, description: copy.blog.seoDescription, path: pages.blog, crumbs: crumbs }), _jsx(PageHero, { title: copy.blog.title, text: copy.blog.lead, image: photos.engineering, crumbs: crumbs }), _jsx("section", { className: "mx-auto grid max-w-6xl gap-5 px-4 py-16 md:grid-cols-2", children: posts.map((post) => (_jsxs(Link, { to: postHref(post.slug), className: "overflow-hidden rounded-3xl bg-white ring-1 ring-black/5 transition hover:-translate-y-1", children: [_jsx("div", { className: "relative h-48 bg-ink", children: _jsx(SmartImage, { image: post.image, alt: "", className: "h-full w-full object-cover" }) }), _jsxs("div", { className: "p-5", children: [_jsx("time", { dateTime: post.date, className: "text-xs text-muted", children: post.date }), _jsx("h2", { className: "mt-2 text-xl font-extrabold leading-8", children: post.title }), _jsx("p", { className: "mt-2 text-sm leading-7 text-muted", children: post.description })] })] }, post.slug))) })] }));
}
