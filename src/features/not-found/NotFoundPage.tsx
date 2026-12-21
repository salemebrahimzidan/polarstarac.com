import { Link } from 'react-router-dom'
import { Seo } from '../../components/Seo.tsx'
import { useCopy } from '../../i18n/context.tsx'

export default function NotFoundPage() {
  const copy = useCopy()
  return (
    <section className="bg-paper py-24">
      <div className="shell max-w-xl text-center">
      <Seo title={copy.notFound.title} description={copy.notFound.description} path="/404" noindex />
      <p className="eyebrow mx-auto">404</p>
      <h1 className="mt-5 text-4xl font-extrabold">{copy.notFound.heading}</h1>
      <p className="mt-4 leading-8 text-muted">{copy.notFound.text}</p>
      <Link to="/" className="btn btn-ink mt-6">{copy.nav.home}</Link>
      </div>
    </section>
  )
}
