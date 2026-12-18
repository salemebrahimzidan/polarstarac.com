import { Link } from 'react-router-dom'
import { Seo } from '../components/Seo.tsx'

export default function NotFoundPage() {
  return (
    <>
      <Seo title="الصفحة غير موجودة | بولار ستار" description="الصفحة المطلوبة غير موجودة في موقع بولار ستار." path="/404" />
      <section className="shell py-24">
        <h1 className="text-4xl font-extrabold">الصفحة غير موجودة</h1>
        <p className="mt-3 text-muted">تحقق من الرابط أو ارجع إلى الصفحة الرئيسية.</p>
        <Link to="/" className="btn btn-ink mt-6">الرئيسية</Link>
      </section>
    </>
  )
}
