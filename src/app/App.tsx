import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { Layout } from '../components/Layout.tsx'
import { pages, postHref, postHrefs, serviceHrefs } from '../content/paths.ts'
import AboutPage from '../features/about/AboutPage.tsx'
import BlogPage from '../features/blog/BlogPage.tsx'
import BranchesPage from '../features/branches/BranchesPage.tsx'
import CertificatesPage from '../features/certificates/CertificatesPage.tsx'
import ContactPage from '../features/contact/ContactPage.tsx'
import FaqPage from '../features/faq/FaqPage.tsx'
import { PrivacyPage, TermsPage } from '../features/legal/LegalPages.tsx'
import NotFoundPage from '../features/not-found/NotFoundPage.tsx'
import PostPage from '../features/blog/PostPage.tsx'
import ProjectPage from '../features/projects/ProjectPage.tsx'
import ProjectsPage from '../features/projects/ProjectsPage.tsx'
import ServicePage from '../features/services/ServicePage.tsx'
import ServicesPage from '../features/services/ServicesPage.tsx'
import HomePage from '../features/home/HomePage.tsx'
import { PreferencesProvider } from '../i18n/context.tsx'

function segment(path: string) {
  return path.replace(/^\//, '')
}

export function AppRoutes() {
  return (
    <PreferencesProvider>
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path={segment(pages.about)} element={<AboutPage />} />
        <Route path={segment(pages.branches)} element={<BranchesPage />} />
        <Route path={segment(pages.services)} element={<ServicesPage />} />
        <Route path={segment(pages.certificates)} element={<CertificatesPage />} />
        <Route path={segment(pages.contact)} element={<ContactPage />} />
        <Route path={segment(pages.blog)} element={<BlogPage />} />
        <Route path={segment(pages.faq)} element={<FaqPage />} />
        <Route path={segment(pages.privacy)} element={<PrivacyPage />} />
        <Route path={segment(pages.terms)} element={<TermsPage />} />
        <Route path={segment(pages.projects)} element={<ProjectsPage />} />
        <Route path="projects/:slug" element={<ProjectPage />} />
        {Object.values(serviceHrefs).map((href) => (
          <Route key={href} path={segment(href)} element={<ServicePage />} />
        ))}
        {Object.values(postHrefs).map((href) => (
          <Route key={href} path={segment(href)} element={<PostPage />} />
        ))}
        <Route path="about" element={<Navigate to={pages.about} replace />} />
        <Route path="branches" element={<Navigate to={pages.branches} replace />} />
        <Route path="services" element={<Navigate to={pages.services} replace />} />
        <Route path="certificates" element={<Navigate to={pages.certificates} replace />} />
        <Route path="contact" element={<Navigate to={pages.contact} replace />} />
        <Route path="blog" element={<Navigate to={pages.blog} replace />} />
        <Route path="privacy" element={<Navigate to={pages.privacy} replace />} />
        <Route path="terms" element={<Navigate to={pages.terms} replace />} />
        {Object.entries(serviceHrefs).map(([slug, href]) => (
          href === `/services/${slug}` ? null : <Route key={`old-${slug}`} path={`services/${slug}`} element={<Navigate to={href} replace />} />
        ))}
        {Object.entries(postHrefs).map(([slug]) => (
          <Route key={`old-post-${slug}`} path={`blog/${slug}`} element={<Navigate to={postHref(slug)} replace />} />
        ))}
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
    </PreferencesProvider>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  )
}
