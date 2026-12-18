import { Link } from 'react-router-dom'
import { Seo } from '../../components/Seo.tsx'
import { useCopy } from '../../i18n/context.tsx'

export default function NotFoundPage() {
  const copy = useCopy()
  return (
    <section className="mx-auto max-w-xl px-4 py-24 text-center">
      <Seo title={copy.notFound.title} description={copy.notFound.description} path="/404" />
      <p className="text-sm font-bold text-gold">404</p>
      <h1 className="mt-3 text-4xl font-extrabold">{copy.notFound.heading}</h1>
      <p className="mt-4 leading-8 text-muted">{copy.notFound.text}</p>
      <Link to="/" className="btn btn-ink mt-6">{copy.actions.homeCta}</Link>
    </section>
  )
}
