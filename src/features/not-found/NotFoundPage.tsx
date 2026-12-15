import { Link } from 'react-router-dom'
import { Seo } from '../../components/Seo.tsx'

export default function NotFoundPage() {
  return (
    <section className="mx-auto max-w-xl px-4 py-24 text-center">
      <Seo title="الصفحة غير موجودة | بولار ستار" description="الصفحة المطلوبة غير متوفرة في موقع بولار ستار." path="/404" />
      <p className="text-sm font-bold text-gold">404</p>
      <h1 className="mt-3 text-4xl font-extrabold">الصفحة غير موجودة</h1>
      <p className="mt-4 leading-8 text-muted">تحقق من الرابط أو ارجع إلى الصفحة الرئيسية.</p>
      <Link to="/" className="btn btn-ink mt-6">الرئيسية</Link>
    </section>
  )
}
