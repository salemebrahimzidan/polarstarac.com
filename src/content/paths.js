export const pages = {
    about: '/من-نحن',
    branches: '/فروعنا',
    services: '/خدماتنا',
    certificates: '/الشهادات-و-الضمانات',
    contact: '/تواصل-معنا',
    blog: '/المدونة',
    faq: '/faq',
    privacy: '/سياسة-الخصوصية',
    terms: '/الشروط-والأحكام',
    projects: '/projects',
};
export const serviceHrefs = {
    'vrf-system': '/توريد-وتركيب-انظمه-vrf-سيستم-للمشاريع-في',
    'ac-supply-jeddah': '/توريد-وتركيب',
    'hvac-consulting': '/hvac-engineering-consulting',
    'periodic-maintenance': '/الصيانة-الدورية',
    'ac-repair': '/ac-repair-jeddah',
    'central-duct': '/central-ac-duct-installation',
    'ac-warranty': '/ضمان-شامل-للمكيفات-وأنظمة-التكييف',
    'central-jeddah-makkah': '/central-ac-jeddah',
    'jeddah-install-maintenance': '/شركه-تركيب-وصيانه-التكييف-بجدة',
    'cold-rooms': '/services/cold-rooms',
    'display-refrigerators': '/services/display-refrigerators',
};
export const postHrefs = {
    'makkah-residential-building-ac': '/makkah-residential-building-ac',
    'villa-ac-installation-tips-jeddah': '/villa-ac-installation-tips-jeddah',
    'contral-ac-maintenance-guide': '/contral-ac-maintenance-guide',
    'vrf-hvac-saudi': '/vrf-hvac-saudi',
    'central-vs-concealed': '/الفرق-بين-المكيف-المركزي-والمخفي',
    'polarstar-ducting-central-ac-jeddah': '/polarstar-ducting-central-ac-jeddah',
    'polarstar-central-jeddah-makkah': '/شركه-بولار-ستار-للتكييف-المركزي-والمق',
    'vrf-system-jeddah': '/نظام-تكييف-vrf',
    'vrv-hotel-maintenance': '/نظام-تكييف-vrv',
    'hvac-system-types': '/انواع-انظمة-التكييف',
    'central-ac-types': '/انواع-المكيف-المركزي',
};
export function serviceHref(slug) {
    return serviceHrefs[slug] ?? `/services/${slug}`;
}
export function postHref(slug) {
    return postHrefs[slug] ?? `/blog/${slug}`;
}
export const publicPaths = [
    '/',
    ...Object.values(pages),
    ...Object.values(serviceHrefs),
    ...Object.values(postHrefs),
    '/projects/makkah-wali-alahd-9',
];
