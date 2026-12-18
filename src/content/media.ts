export type PictureSource = {
  avif?: string
  webp: string
  jpg: string
  srcSet?: string
  sizes?: string
}

function local(file: string): PictureSource {
  const src = `/images/${encodeURI(file)}`
  return { webp: src, jpg: src }
}

export const photos = {
  hero: {
    ...local('DIV-18.opt.webp'),
    srcSet: '/images/DIV-18-640.opt.webp 640w, /images/DIV-18-960.opt.webp 960w, /images/DIV-18-1280.opt.webp 1280w, /images/DIV-18.opt.webp 1579w',
    sizes: '100vw',
  },
  villa: local('Group-1707480546.webp'),
  interior: local('Group-1707480545.opt.webp'),
  engineering: local('Group-1707480554-scaled.opt.webp'),
  industrial: local('DIV-18.opt.webp'),
  technician: local('Rectangle-28.opt.webp'),
  site: local('DIV-18.opt.webp'),
  office: local('Group-1707480542.webp'),
  living: local('Group-1707480548-1.opt.webp'),
  house: local('Group-1707480541-scaled.opt.webp'),
  warehouse: local('Group-1707480540-scaled.webp'),
  cold: local('OverlayBorderShadow.opt.webp'),
  retail: local('Group-1707480548-1.opt.webp'),
  restaurant: local('Group-1707480549-1.webp'),
  hotel: local('Group-1707480542.webp'),
  pipes: local('silk.opt.webp'),
  city: local('DIV-18.opt.webp'),
  tower: local('Group-1707480542.webp'),
  makkah: local('Group-1707480543.webp'),
}

export const partnerLogos = [
  { file: 'partners/partner-1-10.png', name: 'متجر بامكو', nameEn: 'Bamco Store' },
  { file: 'partners/partner-3-8.png', name: 'كويك ماركت', nameEn: 'Quick Market' },
  { file: 'partners/partner-9-2.png', name: 'بلاش الشاطئ', nameEn: 'Balash Al Shati' },
  { file: 'partners/partner-10-1.png', name: 'كورنيش', nameEn: 'Corenich' },
  { file: 'partners/partner-12-1.png', name: 'الركساتي', nameEn: 'Al Raksati' },
  { file: 'partners/partner-13-1.png', name: 'دخون الإماراتية', nameEn: 'Emirati Incense' },
  { file: 'partners/partner-14-2.png', name: 'زاجل', nameEn: 'Zajil' },
  { file: 'partners/partner-15-2.png', name: 'إم جي', nameEn: 'MG Motor' },
  { file: 'partners/partner-16-2.png', name: 'صيدلية العطاء', nameEn: 'Al Ataa Pharmacy' },
  { file: 'partners/partner-17-2.png', name: 'بيت هنية', nameEn: 'Bayt Hania' },
  { file: 'partners/partner-18-2.png', name: 'صحن بروست', nameEn: 'Sahn Broast' },
  { file: 'partners/partner-8-2.png', name: 'سلة الجمبري', nameEn: 'Sallat Al Jamri' },
  { file: 'partners/partner-21-1.png', name: 'إليت', nameEn: 'Elite Hotel Suites' },
  { file: 'partners/partner-23-1.png', name: 'كوايت دريمز', nameEn: 'Quiet Dreams' },
  { file: 'partners/partner-24-1.png', name: 'الهنداوية', nameEn: 'Al Hindawiyah' },
  { file: 'partners/partner-25-1.png', name: 'مجمع ديم الطبي', nameEn: 'Deem Medical Center' },
  { file: 'partners/partner-20-2.png', name: 'مجمع الملك عبدالله الطبي', nameEn: 'King Abdullah Medical Complex' },
  { file: 'partners/partner-28-1.png', name: 'ذا فلاور كب', nameEn: 'The Flower Cup' },
  { file: 'partners/partner-29-1.png', name: 'استكانة', nameEn: 'Istikanah' },
  { file: 'partners/partner-31-2.png', name: 'الشياكة', nameEn: 'Al Shiaka' },
  { file: 'partners/partner-32-1.png', name: 'مصدر', nameEn: 'Masdar' },
  { file: 'partners/partner-37-1.png', name: 'الناصرية', nameEn: 'Al Nasseriah' },
].map((item) => ({ ...item, src: local(item.file).jpg }))

export const warrantyLetters = [
  'خطاب-ضمان-للمراوح-لشركه-الكهرباء_page-0001-scaled.opt.webp',
  'خطاب-ضمان-للمراوح-لشركه-الكهرباء_page-0002-scaled.opt.webp',
  'خطاب-ضمان-للمراوح-لشركه-الكهرباء_page-0003-scaled.webp',
].map((file) => local(file).jpg)
