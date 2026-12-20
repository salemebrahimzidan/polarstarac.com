import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Layout } from '../components/Layout.tsx';
import { pages, postHref, postHrefs, serviceHrefs } from '../content/paths.ts';
import AboutPage from '../features/about/AboutPage.tsx';
import BlogPage from '../features/blog/BlogPage.tsx';
import BranchesPage from '../features/branches/BranchesPage.tsx';
import CertificatesPage from '../features/certificates/CertificatesPage.tsx';
import ContactPage from '../features/contact/ContactPage.tsx';
import FaqPage from '../features/faq/FaqPage.tsx';
import { PrivacyPage, TermsPage } from '../features/legal/LegalPages.tsx';
import NotFoundPage from '../features/not-found/NotFoundPage.tsx';
import PostPage from '../features/blog/PostPage.tsx';
import ProjectPage from '../features/projects/ProjectPage.tsx';
import ProjectsPage from '../features/projects/ProjectsPage.tsx';
import ServicePage from '../features/services/ServicePage.tsx';
import ServicesPage from '../features/services/ServicesPage.tsx';
import HomePage from '../features/home/HomePage.tsx';
import { PreferencesProvider } from '../i18n/context.tsx';
function segment(path) {
    return path.replace(/^\//, '');
}
export function AppRoutes() {
    return (_jsx(PreferencesProvider, { children: _jsx(Routes, { children: _jsxs(Route, { element: _jsx(Layout, {}), children: [_jsx(Route, { index: true, element: _jsx(HomePage, {}) }), _jsx(Route, { path: segment(pages.about), element: _jsx(AboutPage, {}) }), _jsx(Route, { path: segment(pages.branches), element: _jsx(BranchesPage, {}) }), _jsx(Route, { path: segment(pages.services), element: _jsx(ServicesPage, {}) }), _jsx(Route, { path: segment(pages.certificates), element: _jsx(CertificatesPage, {}) }), _jsx(Route, { path: segment(pages.contact), element: _jsx(ContactPage, {}) }), _jsx(Route, { path: segment(pages.blog), element: _jsx(BlogPage, {}) }), _jsx(Route, { path: segment(pages.faq), element: _jsx(FaqPage, {}) }), _jsx(Route, { path: segment(pages.privacy), element: _jsx(PrivacyPage, {}) }), _jsx(Route, { path: segment(pages.terms), element: _jsx(TermsPage, {}) }), _jsx(Route, { path: segment(pages.projects), element: _jsx(ProjectsPage, {}) }), _jsx(Route, { path: "projects/:slug", element: _jsx(ProjectPage, {}) }), Object.values(serviceHrefs).map((href) => (_jsx(Route, { path: segment(href), element: _jsx(ServicePage, {}) }, href))), Object.values(postHrefs).map((href) => (_jsx(Route, { path: segment(href), element: _jsx(PostPage, {}) }, href))), _jsx(Route, { path: "about", element: _jsx(Navigate, { to: pages.about, replace: true }) }), _jsx(Route, { path: "branches", element: _jsx(Navigate, { to: pages.branches, replace: true }) }), _jsx(Route, { path: "services", element: _jsx(Navigate, { to: pages.services, replace: true }) }), _jsx(Route, { path: "certificates", element: _jsx(Navigate, { to: pages.certificates, replace: true }) }), _jsx(Route, { path: "contact", element: _jsx(Navigate, { to: pages.contact, replace: true }) }), _jsx(Route, { path: "blog", element: _jsx(Navigate, { to: pages.blog, replace: true }) }), _jsx(Route, { path: "privacy", element: _jsx(Navigate, { to: pages.privacy, replace: true }) }), _jsx(Route, { path: "terms", element: _jsx(Navigate, { to: pages.terms, replace: true }) }), Object.entries(serviceHrefs).map(([slug, href]) => (href === `/services/${slug}` ? null : _jsx(Route, { path: `services/${slug}`, element: _jsx(Navigate, { to: href, replace: true }) }, `old-${slug}`))), Object.entries(postHrefs).map(([slug]) => (_jsx(Route, { path: `blog/${slug}`, element: _jsx(Navigate, { to: postHref(slug), replace: true }) }, `old-post-${slug}`))), _jsx(Route, { path: "*", element: _jsx(NotFoundPage, {}) })] }) }) }));
}
export default function App() {
    return (_jsx(BrowserRouter, { children: _jsx(AppRoutes, {}) }));
}
