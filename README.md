# بولار ستار للتكييف والمقاولات

موقع تعريفي ثابت لشركة بولار ستار. الدومين المعتمد `https://polarstarac.com` والبريد `info@polarstarac.com`.

## تشغيل محلي

```bash
npm install
npm run dev
```

المعاينة بعد البناء:

```bash
npm run build
npm run preview
```

## تعديل المحتوى

- بيانات الشركة والتواصل والضمانات: `src/content/site.ts`
- الخدمات: `src/content/services.ts`
- المقالات: `src/content/posts.ts`
- المشاريع: `src/content/projects.ts`
- روابط الصفحات المطابقة للموقع السابق: `src/content/paths.ts`
- الصور المحلية: `public/images/` وتُربَط من `src/content/media.ts`
- صفحات كل قسم: `src/pages/`
- المكوّنات المشتركة: `src/components/` و `src/ui/`
- تعريف المسارات: `src/app/App.tsx`

## النشر على Vercel

- Framework: Vite
- Build command: `npm run build`
- Output directory: `dist`

البناء يولّد HTML جاهز لكل صفحة عامة، وملف `sitemap.xml`، وتحويلات الروابط القديمة داخل `vercel.json`. لا يوجد لوحة إدارة أو قاعدة بيانات.

لا يُنشر الموقع قبل الموافقة.
