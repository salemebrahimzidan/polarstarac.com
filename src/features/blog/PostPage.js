import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Link, useLocation, useParams } from 'react-router-dom';
import { ArticleBody } from '../../components/ArticleBody.tsx';
import { PageHero } from '../../components/PageHero.tsx';
import { Seo } from '../../components/Seo.tsx';
import { pages, postHref } from '../../content/paths.ts';
import { getPost } from '../../content/posts.ts';
import { useCopy, useLocalized } from '../../i18n/context.tsx';
export default function PostPage() {
    const { slug = '' } = useParams();
    const { pathname } = useLocation();
    const copy = useCopy();
    const { company, posts } = useLocalized();
    const found = getPost(slug || pathname);
    const post = found ? posts.find((item) => item.slug === found.slug) : undefined;
    if (!post) {
        return (_jsxs("section", { className: "mx-auto max-w-3xl px-4 py-20", children: [_jsx("h1", { className: "text-3xl font-extrabold", children: copy.actions.postMissing }), _jsx(Link, { to: pages.blog, className: "mt-4 inline-flex font-bold text-gold-deep", children: copy.actions.backBlog })] }));
    }
    const crumbs = [
        { name: copy.nav.home, path: '/' },
        { name: copy.nav.blog, path: pages.blog },
        { name: copy.actions.article, path: postHref(post.slug) },
    ];
    return (_jsxs(_Fragment, { children: [_jsx(Seo, { title: `${post.title} | ${company.short}`, description: post.description, path: postHref(post.slug), image: post.image.jpg, type: "article", crumbs: [
                    { name: copy.nav.home, path: '/' },
                    { name: copy.nav.blog, path: pages.blog },
                    { name: post.title, path: postHref(post.slug) },
                ], jsonLd: {
                    '@context': 'https://schema.org',
                    '@type': 'Article',
                    headline: post.title,
                    datePublished: post.date,
                    author: { '@type': 'Organization', name: company.name },
                    description: post.description,
                } }), _jsx(PageHero, { title: post.title, text: post.description, image: post.image, crumbs: crumbs }), _jsxs("article", { className: "mx-auto max-w-3xl px-4 py-12", children: [_jsx("time", { dateTime: post.date, className: "text-sm text-muted", children: post.date }), _jsx("div", { className: "mt-6 rounded-3xl bg-white p-6 ring-1 ring-black/5 md:p-8", children: _jsx(ArticleBody, { text: post.body }) }), _jsx("h2", { className: "mt-10 text-xl font-extrabold", children: copy.actions.otherArticles }), _jsx("ul", { className: "mt-4 space-y-2", children: posts.filter((item) => item.slug !== post.slug).slice(0, 4).map((item) => (_jsx("li", { children: _jsx(Link, { to: postHref(item.slug), className: "font-semibold hover:text-gold-deep", children: item.title }) }, item.slug))) })] })] }));
}
