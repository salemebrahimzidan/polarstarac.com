export const projectCategoriesEn = [
  { id: 'all' as const, label: 'All' },
  { id: 'jeddah' as const, label: 'Jeddah projects' },
  { id: 'makkah' as const, label: 'Makkah projects' },
  { id: 'towers' as const, label: 'Towers and compounds' },
  { id: 'villas' as const, label: 'Residential villas' },
  { id: 'government' as const, label: 'Government projects' },
  { id: 'featured' as const, label: 'Featured projects' },
]

export const areaEn: Record<string, string> = {
  'جدة': 'Jeddah',
  'مكة المكرمة': 'Makkah',
  'الفلل السكنية': 'Residential villas',
  'مخطط ولي العهد': 'Crown Prince plan',
  'مشاريع حكومية': 'Government projects',
  'مشاريع مميزة': 'Featured projects',
}

export const projectNameEn: Record<string, string> = {
  'حي البوادي': 'Al Bawadi district',
  'حي الزهراء': 'Al Zahra district',
  'حي النهضة': 'Al Nahda district',
  'حي السامر': 'Al Samer district',
  'حي الريان': 'Al Rayyan district',
  'حي الخمرة': 'Al Khumrah district',
  'حي السنابل': 'Al Sanabel district',
  'حي الصفا': 'Al Safa district',
  'حي الفيحاء': 'Al Fayha district',
  'حي الحمدانية': 'Al Hamdaniyah district',
  'مخطط الرياض': 'Al Riyadh plan',
  'الياقوت': 'Al Yaqout',
  'الزمرد': 'Al Zumorrud',
  'المرجان': 'Al Murjan',
  'الشراع': 'Al Shira',
  'حي الإسكان': 'Al Iskan district',
  'حي الخالدية': 'Al Khalidiyah district',
  'حي شاطئ مارينا': 'Marina Beach district',
  'حي الشاطئ': 'Al Shati district',
  'برج بيتش تاور': 'Beach Tower',
  'برج البلاتيني': 'Platinum Tower',
  'برج إعمار': 'Emaar Tower',
  'برج الساعة بمكة محلات تجارية': 'Makkah Clock Tower shops',
  'مدينة مكة': 'Makkah city',
  'حي الذايدي': 'Al Thaydi district',
  'حي العزيزية': 'Al Aziziyah district',
  'عمارة سكنية بمخطط ولي العهد 9': 'Residential building, Crown Prince Plan 9',
  '10 فلل سكنية - مخطط ولي العهد': '10 villas – Crown Prince plan',
  'فيلا الشيخ عماد حجازي': 'Sheikh Emad Hegazi villa',
  'فيلا الشيخ عثمان الغامدي': 'Sheikh Othman Al-Ghamdi villa',
  'فيلا الشيخ أحمد الزهراني': 'Sheikh Ahmed Al-Zahrani villa',
  'فيلا الشيخ محمد الغامدي': 'Sheikh Mohammed Al-Ghamdi villa',
  'فيلا المهندس توفيق أحمد': 'Engineer Tawfiq Ahmed villa',
  'فيلا الدكتور هاشم جوهرجي': 'Dr. Hashim Jawharji villa',
  'فيلا الشيخ سعيد المالكي': 'Sheikh Saeed Al-Maliki villa',
  'فيلا الشيخ مصطفى بن داوود': 'Sheikh Mustafa bin Dawood villa',
  'فيلا الدكتور أحمد المالكي': 'Dr. Ahmed Al-Maliki villa',
  'فيلا الدكتور وديع المنشئ بولي العهد': 'Dr. Wadie Al-Munshi villa, Crown Prince plan',
  'مستشفى ديم الطبي': 'Deem Medical Hospital',
  'مكتب مكافحة المخدرات': 'Anti-narcotics office',
  'حي جميل للموسيقى': 'Jameel Music district',
  'المركز السعودي للموسيقى': 'Saudi Music Hub',
  'قصر الدكتور محمد عباس وإخوانه': 'Dr. Mohammed Abbas palace',
  'مخطط ولي العهد 1-8-9': 'Crown Prince plans 1, 8, and 9',
}

export const projectDetailEn = {
  summary:
    'Polar Star air-conditioned a residential building in Makkah, Crown Prince Plan 9: 12 apartments and a rooftop duplex villa, 55 tons of cooling and 550 meters of copper pipe, using O General inverter units.',
  facts: [
    { label: 'Location', value: 'Makkah – Crown Prince Plan 9' },
    { label: 'Building', value: 'Residential block (12 apartments) plus a rooftop duplex villa' },
    { label: 'System', value: 'Concealed inverter units' },
    { label: 'Brand', value: 'O General' },
    { label: 'Cooling capacity', value: '55 tons' },
    { label: 'Copper pipe', value: '550 linear meters' },
    { label: 'Scope', value: 'Supply and installation' },
    { label: 'Warranty', value: '10 years on the completed work' },
  ],
  sections: [
    {
      title: 'Why concealed air conditioning?',
      text: 'The indoor unit sits above the false ceiling. Only the air outlets show. Apartments look cleaner, air is shared across rooms through ducts, and the system is quieter than a wall unit.',
    },
    {
      title: 'Why O General inverter?',
      text: 'Inverter compressors change speed with the room load. Power use drops, the temperature stays steadier, and the compressor lasts longer. Polar Star is an authorized O General distributor.',
    },
    {
      title: 'How the work was done',
      items: [
        'Survey and cooling-load calculation for each apartment by area, orientation, and room count.',
        'Copper, drain, and power installed before plaster and ceilings, with full insulation.',
        'Indoor units fixed above the ceilings and outdoor units arranged on the roof.',
        'Leak test, vacuum, refrigerant charge, and a trial run.',
        'Handover with a 10-year warranty on the completed work.',
      ],
    },
  ],
}

export const showcaseEn = [
  {
    tag: 'Central cooling',
    title: 'Installed in a large retail center so visitors stay comfortable',
    items: ['High cooling capacity', 'Conditioning for wide floors', 'Lower energy use'],
  },
  {
    tag: 'Maintenance and support',
    title: 'Upgrade and maintenance for a large office complex',
    items: ['Full system inspection', 'Replacement of failed parts', 'Better energy performance'],
  },
  {
    tag: 'Specialist cooling',
    title: 'Cooling for stores so goods stay at the right temperature',
    items: ['Custom design', 'Tight temperature control', 'Continuous monitoring'],
  },
  {
    tag: 'VRF / VRV',
    title: 'Variable refrigerant flow for higher efficiency',
    items: ['Quiet running', 'Independent control in each room', 'Long service life'],
  },
]

export const serviceAreasEn = [
  { title: 'Jeddah', subtitle: 'Jeddah residential districts' },
  { title: 'Towers and compounds', subtitle: 'Tower and compound projects' },
  { title: 'Makkah', subtitle: 'Makkah projects' },
  { title: 'Residential villas', subtitle: 'Villa projects' },
  { title: 'Government projects', subtitle: 'Government work' },
  { title: 'Featured projects', subtitle: 'Selected projects' },
]
