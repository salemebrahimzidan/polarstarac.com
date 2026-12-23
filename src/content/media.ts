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
  industrial: local('Group-1707480453.webp'),
  technician: local('Rectangle-28.opt.webp'),
  site: local('Group-1707480543.webp'),
  office: local('Group-1707480550-1.webp'),
  living: local('Group-1707480548-1.opt.webp'),
  house: local('Group-1707480541-scaled.opt.webp'),
  warehouse: local('Group-1707480540-scaled.webp'),
  cold: local('OverlayBorderShadow.opt.webp'),
  retail: local('Group-1707480549-1.webp'),
  restaurant: local('silk.opt.webp'),
  hotel: local('Group-1707480544.webp'),
  pipes: local('silk.opt.webp'),
  city: local('DIV-18.opt.webp'),
  tower: local('Group-1707480542.webp'),
  makkah: local('Group-1707480543.webp'),
  vrf: local('Group-1707480453.webp'),
  cassette: local('Group-1707480544.webp'),
  repair: local('Group-1707480543.webp'),
  install: local('أعمال-أنظمة-التكييف-المركزي-المتكاملة.webp'),
  floor: local('Group-1707480551-1.webp'),
  ceiling: local('Group-1707480550-1.webp'),
  copper: local('Group-1707480549-1.webp'),
}

export const partnerLogos = [
  'partner-1-10.webp',
  'partner-3-8.webp',
  'partner-8-2.webp',
  'partner-9-2.webp',
  'partner-10-1.webp',
  'partner-12-1.webp',
  'partner-13-1.webp',
  'partner-14-2.webp',
  'partner-15-2.webp',
  'partner-16-2.webp',
  'partner-17-2.webp',
  'partner-18-2.webp',
  'partner-20-2.webp',
  'partner-21-1.webp',
  'partner-23-1.webp',
  'partner-24-1.webp',
  'partner-25-1.webp',
  'partner-28-1.webp',
  'partner-29-1.webp',
  'partner-31-2.webp',
  'partner-32-1.webp',
  'partner-37-1.webp',
].map((file) => local(file).jpg)

export const warrantyLetters = [
  'خطاب-ضمان-للمراوح-لشركه-الكهرباء_page-0001-scaled.opt.webp',
  'خطاب-ضمان-للمراوح-لشركه-الكهرباء_page-0002-scaled.opt.webp',
  'خطاب-ضمان-للمراوح-لشركه-الكهرباء_page-0003-scaled.webp',
].map((file) => local(file).jpg)
