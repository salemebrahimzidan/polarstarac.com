import { Link } from 'react-router-dom'
import { Seo } from '../../components/Seo.tsx'

export default function NotFoundPage() {
  return (
    <section className="bg-paper py-24">
      <div className="shell max-w-xl text-center">
      <Seo title="الصفحة غير موجودة | بولار ستار" description="الصفحة المطلوبة غير متوفرة في موقع بولار ستار." path="/404" />
      <p className="eyebrow mx-auto">404</p>
      <h1 className="mt-5 text-4xl font-extrabold">الصفحة غير موجودة</h1>
      <p className="mt-4 leading-8 text-muted">تحقق من الرابط أو ارجع إلى الصفحة الرئيسية.</p>
      <Link to="/" className="btn btn-ink mt-6">الرئيسية</Link>
      </div>
    </section>
  )
}
