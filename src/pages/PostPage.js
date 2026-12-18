import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Link, useLocation, useParams } from 'react-router-dom';
import { ArticleBody } from '../ui/ArticleBody.tsx';
import { PageIntro } from '../components/PageIntro.tsx';
import { Seo } from '../components/Seo.tsx';
import { pages, postHref } from '../content/paths.ts';
import { getPost } from '../content/posts.ts';
import { company } from '../content/site.ts';
export default function PostPage() {
    const { slug = '' } = useParams();
    const { pathname } = useLocation();
    const post = getPost(slug || pathname);
    if (!post) {
        return (_jsxs("section", { className: "shell py-20", children: [_jsx("h1", { className: "text-3xl font-extrabold", children: "\u0627\u0644\u0645\u0642\u0627\u0644 \u063A\u064A\u0631 \u0645\u0648\u062C\u0648\u062F" }), _jsx(Link, { to: pages.blog, className: "mt-4 inline-flex font-bold text-gold", children: "\u0627\u0644\u0639\u0648\u062F\u0629 \u0625\u0644\u0649 \u0627\u0644\u0645\u062F\u0648\u0646\u0629" })] }));
    }
    return (_jsxs(_Fragment, { children: [_jsx(Seo, { title: `${post.title} | ${company.short}`, description: post.description, path: postHref(post.slug), image: post.image.jpg, type: "article", crumbs: [{ name: 'الرئيسية', path: '/' }, { name: 'المدونة', path: pages.blog }, { name: post.title, path: postHref(post.slug) }], jsonLd: {
                    '@context': 'https://schema.org',
                    '@type': 'Article',
                    headline: post.title,
                    datePublished: post.date,
                    author: { '@type': 'Organization', name: company.name },
                    description: post.description,
                } }), _jsx(PageIntro, { title: post.title, text: post.description }), _jsxs("article", { className: "shell max-w-3xl py-14", children: [_jsx("time", { dateTime: post.date, className: "text-sm text-muted", children: post.date }), _jsx("div", { className: "mt-6", children: _jsx(ArticleBody, { text: post.body }) })] })] }));
}
