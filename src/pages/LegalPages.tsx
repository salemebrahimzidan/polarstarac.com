import { PageIntro } from '../components/PageIntro.tsx'
import { Seo } from '../components/Seo.tsx'
import { pages } from '../content/paths.ts'
import { company, privacySections, termsSections } from '../content/site.ts'

export function PrivacyPage() {
  return (
    <>
      <Seo title="سياسة الخصوصية - شركة بولار ستار للتكييف والمقاولات" description="كيف تتعامل بولار ستار مع بيانات التواصل وملفات تعريف الارتباط." path={pages.privacy} crumbs={[{ name: 'الرئيسية', path: '/' }, { name: 'سياسة الخصوصية', path: pages.privacy }]} />
      <PageIntro title="سياسة الخصوصية" text="باستخدامك لهذا الموقع فإنك توافق على سياسة الخصوصية التالية." />
      <article className="prose-page">
        <p>تلتزم {company.name} بحماية خصوصية الزوار والعملاء، والحفاظ على سرية البيانات الشخصية بما يتوافق مع الأنظمة المعمول بها في المملكة العربية السعودية.</p>
        {privacySections.map((section) => (
          <section key={section.title}>
            <h2>{section.title}</h2>
            <p>{section.text}</p>
          </section>
        ))}
        <h2>التواصل</h2>
        <p>الهاتف وواتساب: {company.phoneTel} — البريد: {company.email} — المقر: {company.address}. ساعات العمل: {company.hours}.</p>
      </article>
    </>
  )
}

export function TermsPage() {
  return (
    <>
      <Seo title="الشروط والأحكام - شركة بولار ستار للتكييف والمقاولات" description="شروط استخدام موقع بولار ستار وطلبات الخدمة والتركيب والضمان." path={pages.terms} crumbs={[{ name: 'الرئيسية', path: '/' }, { name: 'الشروط والأحكام', path: pages.terms }]} />
      <PageIntro title="الشروط والأحكام" text="باستخدامك للموقع أو طلب أي من خدماتنا فإنك توافق على الشروط التالية." />
      <article className="prose-page">
        {termsSections.map((section) => (
          <section key={section.title}>
            <h2>{section.title}</h2>
            <p>{section.text}</p>
          </section>
        ))}
      </article>
    </>
  )
}
