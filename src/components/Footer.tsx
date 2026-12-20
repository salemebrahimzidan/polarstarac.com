import { Link } from 'react-router-dom'
import { pages, serviceHref } from '../content/paths.ts'
import { company, mailHref, socials, telHref } from '../content/site.ts'
import { services } from '../content/services.ts'
import { Logo } from './Logo.tsx'
import { RatingStars } from './RatingStars.tsx'
import { socialIcons } from './SocialIcons.tsx'

export function Footer() {
  return (
    <footer className="mt-6 bg-ink text-white">
      <div className="shell grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Logo light />
          <p className="mt-5 max-w-sm text-sm leading-8 text-white/70">
            تصميم وتوريد وتنفيذ أنظمة التكييف المركزي والدكت وأنظمة VRF للفلل والمشاريع التجارية في جدة ومكة، بضمان 10 سنوات على الأعمال المنفذة.
          </p>
          <a href={company.maps} target="_blank" rel="noreferrer" className="mt-5 inline-flex flex-col gap-2 text-sm font-bold ice">
            <RatingStars value={company.googleRating} label={company.googleRating} />
            5.0 على جوجل — {company.googleReviews} تقييم
          </a>
        </div>
        <div className="lg:col-span-2">
          <h2 className="text-sm font-extrabold tracking-wide ice">الصفحات</h2>
          <ul className="mt-4 space-y-2.5 text-sm text-white/75">
            <li><Link to={pages.about} className="hover:text-white">من نحن</Link></li>
            <li><Link to={pages.branches} className="hover:text-white">فروعنا</Link></li>
            <li><Link to={pages.services} className="hover:text-white">خدماتنا</Link></li>
            <li><Link to={pages.projects} className="hover:text-white">المشاريع</Link></li>
            <li><Link to={pages.certificates} className="hover:text-white">الشهادات والضمانات</Link></li>
            <li><Link to={pages.blog} className="hover:text-white">المدونة</Link></li>
            <li><Link to={pages.faq} className="hover:text-white">الأسئلة الشائعة</Link></li>
          </ul>
        </div>
        <div className="lg:col-span-3">
          <h2 className="text-sm font-extrabold tracking-wide ice">الخدمات</h2>
          <ul className="mt-4 space-y-2.5 text-sm leading-6 text-white/75">
            {services.slice(0, 6).map((service) => (
              <li key={service.slug}>
                <Link to={serviceHref(service.slug)} className="hover:text-white">{service.menu}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-3">
          <h2 className="text-sm font-extrabold tracking-wide ice">تواصل معنا</h2>
          <ul className="mt-4 space-y-3 text-sm leading-7 text-white/75">
            <li>
              <a href={company.maps} target="_blank" rel="noreferrer" className="hover:text-white">
                {company.address}
                <span className="block text-white/50">{company.addressDetail}</span>
              </a>
            </li>
            <li><a href={telHref()} className="font-bold text-white hover:text-gold">{company.phoneDisplay}</a></li>
            <li>{company.hours}</li>
            <li>
              <a href={mailHref()} className="hover:text-white">{company.email}</a>
              <span className="block text-white/50">{company.reply}</span>
            </li>
          </ul>
          <div className="mt-5 flex flex-nowrap gap-1">
            {socials.map((item) => {
              const Icon = socialIcons[item.name]
              return (
                <a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={item.name}
                  className="grid size-8 shrink-0 place-items-center overflow-hidden rounded-lg transition hover:opacity-80"
                >
                  <Icon className="size-8" />
                </a>
              )
            })}
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="shell flex flex-col gap-3 py-5 pb-20 text-xs text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p>جميع الحقوق محفوظة © {new Date().getFullYear()} {company.name}</p>
          <div className="flex gap-4">
            <Link to={pages.privacy} className="hover:text-gold">سياسة الخصوصية</Link>
            <Link to={pages.terms} className="hover:text-gold">الشروط والأحكام</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
