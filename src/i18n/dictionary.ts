export type Locale = 'ar' | 'en'
export type Theme = 'light' | 'dark'

export type Copy = {
  brand: string
  nav: {
    home: string
    about: string
    branches: string
    services: string
    certificates: string
    projects: string
    blog: string
    faq: string
    contact: string
    privacy: string
    terms: string
    main: string
    mobile: string
  }
  actions: {
    contact: string
    call: string
    callNow: string
    whatsapp: string
    sendMessage: string
    sendEmail: string
    details: string
    allArticles: string
    allProjects: string
    allServices: string
    quote: string
    openMenu: string
    closeMenu: string
    language: string
    arabic: string
    english: string
    themeLight: string
    themeDark: string
    map: string
    pages: string
    otherServices: string
    otherArticles: string
    article: string
    serviceMissing: string
    backServices: string
    postMissing: string
    backBlog: string
    projectMissing: string
    backProjects: string
    homeCta: string
    explore: string
  }
  form: {
    title: string
    note: string
    name: string
    phone: string
    email: string
    city: string
    cityHint: string
    service: string
    choose: string
    message: string
    error: string
    send: string
    sent: string
    intro: string
    nameLine: string
    phoneLine: string
    emailLine: string
    cityLine: string
    serviceLine: string
    detailsLine: string
  }
  home: {
    seoTitle: string
    seoDescription: string
    heroAlt: string
    eyebrow: string
    title: string
    lead: string
    cta: string
    whatsapp: string
    introTitle: string
    introText: string
    pills: string[]
    servicesEyebrow: string
    servicesTitle: string
    servicesText: string
    serviceTags: string[]
    specsEyebrow: string
    specsTitle: string
    copperEyebrow: string
    copperTitle: string
    copperText: string
    qualityEyebrow: string
    warrantyEyebrow: string
    warrantyTitle: string
    warrantyText: string
    rating: string
    coldKicker: string
    coldTitle: string
    coldText: string
    coldItems: string[]
    displayTitle: string
    displayText: string
    displayItems: string[]
    serviceLink: string
    footprintEyebrow: string
    footprintTitle: string
    footprintText: string
    projectsEyebrow: string
    projectsTitle: string
    projectsText: string
    extraEyebrow: string
    extraTitle: string
    extraText: string
    articlesEyebrow: string
    articlesTitle: string
    faqEyebrow: string
    faqTitle: string
    supportTitle: string
    callLabel: string
    emailLabel: string
  }
  about: {
    seoTitle: string
    seoDescription: string
    title: string
    mission: string
    vision: string
    timeline: string
  }
  services: {
    seoTitle: string
    seoDescription: string
    title: string
    lead: string
    how: string
    eyebrow: string
    ask: string
    highlights: string
    faqs: string
  }
  projects: {
    seoTitle: string
    seoDescription: string
    title: string
    lead: string
    ask: string
    read: string
  }
  blog: {
    seoTitle: string
    seoDescription: string
    title: string
    lead: string
  }
  contact: {
    seoTitle: string
    seoDescription: string
    eyebrow: string
    title: string
    lead: string
    call: string
    mail: string
    hq: string
  }
  faq: {
    seoTitle: string
    seoDescription: string
    title: string
    lead: string
  }
  branches: {
    seoTitle: string
    seoDescription: string
    title: string
    lead: string
    hq: string
    body: string
    support: string
    openMap: string
    rating: string
    coverage: string
  }
  certificates: {
    seoTitle: string
    seoDescription: string
    title: string
    lead: string
    materials: string
    materialsText: string
    logoAlt: string
    badge: string
    badgeTitle: string
    badgeText: string
    letterTitle: string
    letterText: string
    letterAlt: string
    warranties: string
  }
  legal: {
    privacyTitle: string
    privacyDescription: string
    privacyLead: string
    privacyIntro: string
    termsTitle: string
    termsDescription: string
    termsLead: string
    contactTitle: string
  }
  notFound: {
    title: string
    description: string
    heading: string
    text: string
  }
  partners: {
    eyebrow: string
    title: string
    alt: string
  }
  crumbs: string
  footer: {
    blurb: string
    google: string
    rights: string
    areas: string
    sites: string
  }
}

export const copy: Record<Locale, Copy> = {
  ar: {
    brand: 'بولار ستار',
    nav: {
      home: 'الرئيسية',
      about: 'من نحن',
      branches: 'فروعنا',
      services: 'خدماتنا',
      certificates: 'الضمانات',
      projects: 'المشاريع',
      blog: 'المدونة',
      faq: 'الأسئلة',
      contact: 'تواصل معنا',
      privacy: 'سياسة الخصوصية',
      terms: 'الشروط والأحكام',
      main: 'القائمة الرئيسية',
      mobile: 'قائمة الجوال',
    },
    actions: {
      contact: 'تواصل معنا',
      call: 'اتصال',
      callNow: 'اتصل الآن',
      whatsapp: 'واتساب',
      sendMessage: 'أرسل رسالة',
      sendEmail: 'أرسل بريداً',
      details: 'التفاصيل',
      allArticles: 'كل المقالات',
      allProjects: 'كل المشاريع والمناطق',
      allServices: 'كل الخدمات',
      quote: 'اطلب عرض سعر',
      openMenu: 'فتح القائمة',
      closeMenu: 'إغلاق القائمة',
      language: 'اللغة',
      arabic: 'العربية',
      english: 'English',
      themeLight: 'الوضع الفاتح',
      themeDark: 'الوضع الداكن',
      map: 'الخريطة',
      pages: 'الصفحات',
      otherServices: 'خدمات أخرى',
      otherArticles: 'مقالات أخرى',
      article: 'المقال',
      serviceMissing: 'الخدمة غير موجودة',
      backServices: 'العودة إلى الخدمات',
      postMissing: 'المقال غير موجود',
      backBlog: 'العودة إلى المدونة',
      projectMissing: 'لا تتوفر تفاصيل منشورة لهذا المشروع',
      backProjects: 'العودة إلى المشاريع',
      homeCta: 'الرئيسية',
      explore: 'استكشف',
    },
    form: {
      title: 'اطلب عرض سعر',
      note: 'يجهّز النموذج رسالة واتساب إلى {phone}. لا يُحفظ الطلب في قاعدة بيانات.',
      name: 'الاسم',
      phone: 'الجوال',
      email: 'البريد',
      city: 'المدينة',
      cityHint: 'جدة أو مكة',
      service: 'الخدمة',
      choose: 'اختر الخدمة',
      message: 'تفاصيل الطلب',
      error: 'أدخل الاسم ورقم الجوال لنجهّز رسالة واتساب.',
      send: 'إرسال عبر واتساب',
      sent: 'تم تجهيز الرسالة في واتساب. أكمل الإرسال من التطبيق.',
      intro: 'طلب من موقع بولار ستار',
      nameLine: 'الاسم',
      phoneLine: 'الجوال',
      emailLine: 'البريد',
      cityLine: 'المدينة',
      serviceLine: 'الخدمة',
      detailsLine: 'التفاصيل',
    },
    home: {
      seoTitle: 'شركة تكييف ومقاولات في جدة ومكة | بولار ستار',
      seoDescription: 'بولار ستار للتكييف والمقاولات في جدة: تصميم وتركيب التكييف المركزي وVRF وVRV والدكت، مع الصيانة والضمان للمشاريع السكنية والتجارية.',
      heroAlt: 'وحدات تكييف مركزية على سطح مبنى',
      eyebrow: 'جدة ومكة',
      title: 'بولار ستار للتكييف المركزي وأنظمة VRF في جدة ومكة',
      lead: 'نحرص على تلبية جميع احتياجاتكم بأعلى معايير الجودة والكفاءة. تشمل خدماتنا تصميم وتنفيذ أنظمة التكييف المركزية والمنزلية، وتقنيات VRF وVRV، والدكت، وغرف التبريد.',
      cta: 'اتصل بنا الان',
      whatsapp: 'مرحبًا، أرغب بطلب خدمة من بولار ستار',
      introTitle: 'وجهتك الاولي في تصميم انظمه التكييف المركزي للمشاريع',
      introText: 'نقدم تقنيات مثل VRF وVRV، مع فريق فني متخصص وخدمات شاملة للمشاريع السكنية والتجارية.',
      pills: ['انظمة تكييف متطورة', 'فريق فني متخصص', 'احدث التقنيات', 'خدمات شاملة'],
      servicesEyebrow: 'خدماتنا',
      servicesTitle: 'نقدم في جدة حلولًا متكاملة',
      servicesText: 'خدمات احترافية في أنظمة التكييف المركزي، بجودة عالية وأسعار تنافسية تناسب الجميع.',
      serviceTags: ['تنفيذ أنظمة التكييف المركزي', 'صيانة دورية شاملة', 'دعم فني 24/7'],
      specsEyebrow: 'مواصفات التنفيذ',
      specsTitle: 'تضمن أداءً مثاليًا ومتانة فائقة لأنظمة التكييف الخاصة بك',
      copperEyebrow: 'النحاس والتمديدات',
      copperTitle: 'نوعية النحاس المعتمد ومواصفاته',
      copperText: 'مجموعة متكاملة من المواصفات لضمان الأداء في أنظمة التكييف والتمديدات الكهربائية.',
      qualityEyebrow: 'الجودة',
      warrantyEyebrow: 'الضمانات',
      warrantyTitle: 'ضمان شامل يمتد لـ 10 سنوات',
      warrantyText: 'نقدم أفضل ضمان في السوق لنؤكد ثقتنا في جودة خدماتنا ونسعى دائمًا لتحقيق رضاكم التام.',
      rating: '4.9 / 5 — 98% من عملائنا يوصون بنا، و5.0 على جوجل من {reviews} تقييمًا.',
      coldKicker: 'توريد وتركيب غرف التبريد وثلاجات العرض',
      coldTitle: 'غرف التبريد والتجميد',
      coldText: 'نقدم حلولاً متكاملة لغرف التبريد والتجميد بمواصفات عالمية تناسب الاحتياجات التجارية والصناعية.',
      coldItems: ['تصميم حسب الطلب', 'أنظمة موفرة للطاقة', 'عزل حراري عالي', 'ضمان شامل'],
      displayTitle: 'ثلاجات العرض التجارية',
      displayText: 'تشكيلة من ثلاجات وعربات العرض المناسبة للمطاعم والمقاهي والمتاجر.',
      displayItems: ['تصاميم عصرية وجذابة', 'زجاج أمان عالي الجودة', 'تبريد متطور وهادئ', 'إضاءة LED موفرة'],
      serviceLink: 'تفاصيل الخدمة',
      footprintEyebrow: 'بصمتنا',
      footprintTitle: 'مشاريع نفخر بها في جدة والمملكة',
      footprintText: 'نقدم خدمات احترافية في تصميم وتنفيذ أنظمة التبريد والتكييف لكافة البيئات التجارية والسكنية.',
      projectsEyebrow: 'المشاريع',
      projectsTitle: 'الأماكن والمشاريع التي نفخر بها',
      projectsText: 'نفتخر بخدمة عملائنا في أبرز الأحياء والمشاريع في جدة ومكة المكرمة.',
      extraEyebrow: 'خدمات إضافية',
      extraTitle: 'نفتخر بثقة عملائنا',
      extraText: 'خدمات صيانة دورية وشاملة لضمان استمرارية عمل أنظمة التبريد بكفاءة عالية، إلى جانب توريد وتركيب غرف التبريد وثلاجات العرض.',
      articlesEyebrow: 'مقالات',
      articlesTitle: 'المدونة',
      faqEyebrow: 'أسئلة شائعة',
      faqTitle: 'إجابات على أكثر الأسئلة شيوعًا حول تركيب وصيانة المكيفات في جدة',
      supportTitle: 'فريق الدعم الفني لدينا جاهز للإجابة على جميع استفساراتك',
      callLabel: 'اتصل بنا ({phone})',
      emailLabel: 'البريد الإلكتروني',
    },
    about: {
      seoTitle: 'من نحن | شركة بولار ستار للتكييف والمقاولات بجدة',
      seoDescription: 'تعرّف على بولار ستار: شركة هندسية في جدة لتصميم وتنفيذ أنظمة التكييف والتبريد للقطاعات السكنية والتجارية والصناعية في السعودية.',
      title: 'من نحن',
      mission: 'رسالتنا',
      vision: 'رؤيتنا',
      timeline: 'مسيرتنا عبر السنوات',
    },
    services: {
      seoTitle: 'خدمات التكييف المركزي وVRF في جدة | بولار ستار',
      seoDescription: 'خدمات بولار ستار في جدة ومكة: توريد وتركيب VRF والتكييف المركزي، الصيانة، إصلاح الأعطال، الاستشارات الهندسية، وغرف التبريد.',
      title: 'خدماتنا',
      lead: 'حلول هندسية متكاملة للتكييف والتبريد. باقة شاملة من الخدمات المتخصصة لتلبية احتياجات القطاعات بأعلى معايير الجودة والكفاءة.',
      how: 'كيف نعمل معك',
      eyebrow: 'خدماتنا',
      ask: 'اطلب هذه الخدمة',
      highlights: 'أبرز ما تشمله الخدمة',
      faqs: 'أسئلة شائعة',
    },
    projects: {
      seoTitle: 'مشاريع التكييف في جدة ومكة | بولار ستار',
      seoDescription: 'مشاريع بولار ستار في أحياء جدة ومكة والأبراج والفلل والمشاريع الحكومية، بما فيها تكييف العمارة السكنية في مخطط ولي العهد 9.',
      title: 'المشاريع',
      lead: 'أحياء ومشاريع جدة ومكة والأبراج والفلل والمشاريع الحكومية التي تخدمها بولار ستار.',
      ask: 'اطلب معاينة عبر واتساب',
      read: 'اقرأ المقال الكامل للمشروع',
    },
    blog: {
      seoTitle: 'مقالات التكييف المركزي وVRF | مدونة بولار ستار',
      seoDescription: 'مقالات عربية من بولار ستار عن التكييف المركزي والمخفي وVRF وVRV والدكت وصيانة المكيفات في جدة ومكة المكرمة.',
      title: 'المدونة',
      lead: 'أرشيف المقالات المنشورة عن أنظمة التكييف والمشاريع في جدة ومكة.',
    },
    contact: {
      seoTitle: 'تواصل مع شركة تكييف في جدة | بولار ستار',
      seoDescription: 'تواصل مع بولار ستار في جدة لطلب استشارة أو عرض سعر عبر الهاتف أو واتساب أو البريد، من المقر في شارع التحلية حي الأندلس.',
      eyebrow: 'GET IN TOUCH',
      title: 'تواصل معنا',
      lead: 'فريقنا جاهز للإجابة على استفساراتك وتقديم الاستشارة الفنية. سواء كنت تخطط لمشروع جديد أو تحتاج استشارة، نحن هنا.',
      call: 'اتصل بنا ({phone})',
      mail: 'البريد الرسمي للشركة',
      hq: 'المقر الرئيسي',
    },
    faq: {
      seoTitle: 'أسئلة شائعة عن التكييف في جدة ومكة | بولار ستار',
      seoDescription: 'إجابات بولار ستار عن توريد VRF وصيانة التكييف المركزي واختيار النظام المناسب للفلل والمشاريع في جدة ومكة.',
      title: 'الأسئلة الشائعة',
      lead: 'إجابات منشورة حول خدمات التكييف المركزي وVRF في جدة ومكة.',
    },
    branches: {
      seoTitle: 'فرع بولار ستار في جدة | شارع التحلية حي الأندلس',
      seoDescription: 'المقر الرئيسي لبولار ستار في جدة: شارع التحلية، حي الأندلس، مكاتب إليت مبنى لوشاتو، مع خدمة المشاريع في جدة ومكة المكرمة.',
      title: 'فروعنا',
      lead: 'شبكة تغطية لخدمتك في جدة ومكة. أينما كنت ضمن نطاق أعمالنا، تواصل معنا وابدأ مشروعك بثقة.',
      hq: 'المقر الرئيسي',
      body: 'هذا هو العنوان المنشور للشركة. تغطي الأعمال أحياء ومشاريع جدة ومكة المكرمة.',
      support: 'دعم فني 24/7',
      openMap: 'افتح الموقع على الخريطة',
      rating: 'خرائط جوجل — تقييم 5.0 من {reviews} عميلًا',
      coverage: 'نطاق الخدمة المنشور',
    },
    certificates: {
      seoTitle: 'شهادات وضمانات التكييف حتى 10 سنوات | بولار ستار',
      seoDescription: 'خامات وموردو بولار ستار، شهادة التوزيع المعتمد لمكيفات أو جنرال، وضمان أعمال الدكت والنحاس حتى 10 سنوات.',
      title: 'الشهادات و الضمانات',
      lead: 'حلول هندسية متكاملة للتكييف والتبريد، مع خامات وموردين معتمدين وضمان على الأعمال.',
      materials: 'الخامات و الموردين',
      materialsText: 'شركاء النجاح: سابك، الفنار، كاريير، مولر، إس كي إم، أو جنرال، ويورك. بولار ستار موزع معتمد لمكيفات أو جنرال.',
      logoAlt: 'شعار {name}',
      badge: 'شهادة توزيع',
      badgeTitle: 'شهادة توزيع معتمد لدى مكيفات أو جنرال',
      badgeText: 'الوحدات الأصلية من الوكيل، ويظهر ذلك في مشروع العمارة السكنية بمكة حيث اعتُمدت مكيفات أو جنرال الإنفرتر.',
      letterTitle: 'خطاب ضمان للمراوح',
      letterText: 'الصفحات المنشورة لخطاب الضمان الخاص بالمراوح لشركة الكهرباء.',
      letterAlt: 'خطاب ضمان للمراوح، صفحة {page}',
      warranties: 'الضمانات',
    },
    legal: {
      privacyTitle: 'سياسة الخصوصية',
      privacyDescription: 'سياسة خصوصية موقع بولار ستار: كيف تُحفظ بيانات التواصل وملفات تعريف الارتباط وفق الأنظمة المعمول بها في السعودية.',
      privacyLead: 'باستخدامك لهذا الموقع فإنك توافق على سياسة الخصوصية التالية.',
      privacyIntro: 'تلتزم POLAR STAR بحماية خصوصية الزوار والعملاء، والحفاظ على سرية البيانات الشخصية بما يتوافق مع الأنظمة المعمول بها في المملكة العربية السعودية.',
      termsTitle: 'الشروط والأحكام',
      termsDescription: 'شروط استخدام موقع بولار ستار وطلبات الخدمة والتركيب والضمان لعملاء التكييف والمقاولات في السعودية.',
      termsLead: 'باستخدامك للموقع أو طلب أي من خدماتنا فإنك توافق على الشروط التالية.',
      contactTitle: 'التواصل',
    },
    notFound: {
      title: 'الصفحة غير موجودة | بولار ستار',
      description: 'الصفحة المطلوبة غير متوفرة في موقع بولار ستار.',
      heading: 'الصفحة غير موجودة',
      text: 'تحقق من الرابط أو ارجع إلى الصفحة الرئيسية.',
    },
    partners: {
      eyebrow: 'شركاء النجاح والخامات',
      title: 'نعتزّ بشراكاتنا الاستراتيجية التي تعكس رؤيتنا للنمو والتعاون المستدام',
      alt: 'شعار شريك منشور في موقع بولار ستار',
    },
    crumbs: 'مسار التنقل',
    footer: {
      blurb: 'تصميم وتوريد وتنفيذ أنظمة التكييف المركزي والدكت وأنظمة VRF للفلل والمشاريع التجارية في جدة ومكة، بضمان 10 سنوات على الأعمال المنفذة.',
      google: '5.0 على جوجل — {reviews} تقييم',
      rights: 'جميع الحقوق محفوظة © {year} {name}',
      areas: 'تصنيف المشاريع',
      sites: '{count} موقع',
    },
  },
  en: {
    brand: 'Polar Star',
    nav: {
      home: 'Home',
      about: 'About',
      branches: 'Branches',
      services: 'Services',
      certificates: 'Warranties',
      projects: 'Projects',
      blog: 'Blog',
      faq: 'FAQ',
      contact: 'Contact',
      privacy: 'Privacy policy',
      terms: 'Terms and conditions',
      main: 'Main menu',
      mobile: 'Mobile menu',
    },
    actions: {
      contact: 'Contact us',
      call: 'Call',
      callNow: 'Call now',
      whatsapp: 'WhatsApp',
      sendMessage: 'Send message',
      sendEmail: 'Send email',
      details: 'Details',
      allArticles: 'All articles',
      allProjects: 'All projects and areas',
      allServices: 'All services',
      quote: 'Request a quote',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      language: 'Language',
      arabic: 'العربية',
      english: 'English',
      themeLight: 'Light mode',
      themeDark: 'Dark mode',
      map: 'Map',
      pages: 'Pages',
      otherServices: 'Other services',
      otherArticles: 'More articles',
      article: 'Article',
      serviceMissing: 'Service not found',
      backServices: 'Back to services',
      postMissing: 'Article not found',
      backBlog: 'Back to the blog',
      projectMissing: 'No published details for this project',
      backProjects: 'Back to projects',
      homeCta: 'Home',
      explore: 'Explore',
    },
    form: {
      title: 'Request a quote',
      note: 'This form prepares a WhatsApp message to {phone}. The request is not stored in a database.',
      name: 'Name',
      phone: 'Mobile',
      email: 'Email',
      city: 'City',
      cityHint: 'Jeddah or Makkah',
      service: 'Service',
      choose: 'Choose a service',
      message: 'Request details',
      error: 'Enter your name and mobile number so we can prepare the WhatsApp message.',
      send: 'Send via WhatsApp',
      sent: 'The WhatsApp message is ready. Finish sending it in the app.',
      intro: 'Request from the Polar Star website',
      nameLine: 'Name',
      phoneLine: 'Mobile',
      emailLine: 'Email',
      cityLine: 'City',
      serviceLine: 'Service',
      detailsLine: 'Details',
    },
    home: {
      seoTitle: 'HVAC contractor in Jeddah and Makkah | Polar Star',
      seoDescription: 'Polar Star Air Conditioning and Contracting in Jeddah: central AC, VRF, VRV, and duct design and installation, plus maintenance and warranty.',
      heroAlt: 'Central air-conditioning units on a rooftop',
      eyebrow: 'Jeddah & Makkah',
      title: 'Polar Star for central air conditioning and VRF systems in Jeddah and Makkah',
      lead: 'We deliver design and installation to a high standard: central and home systems, VRF and VRV, ductwork, and cold rooms.',
      cta: 'Call us now',
      whatsapp: 'Hello, I would like to request a service from Polar Star',
      introTitle: 'Your first stop for central air-conditioning design',
      introText: 'We deliver VRF and VRV with a specialist technical team and full services for residential and commercial projects.',
      pills: ['Advanced AC systems', 'Specialist team', 'Current technology', 'Full service'],
      servicesEyebrow: 'Services',
      servicesTitle: 'Complete solutions in Jeddah',
      servicesText: 'Professional central air-conditioning work, with solid quality and competitive pricing.',
      serviceTags: ['Central system installation', 'Full preventive maintenance', '24/7 technical support'],
      specsEyebrow: 'Installation standard',
      specsTitle: 'Built for reliable performance and long service life',
      copperEyebrow: 'Copper and piping',
      copperTitle: 'Approved copper and how we install it',
      copperText: 'A complete specification set for air-conditioning piping and electrical runs.',
      qualityEyebrow: 'Quality',
      warrantyEyebrow: 'Warranties',
      warrantyTitle: 'Coverage that extends to 10 years',
      warrantyText: 'A strong warranty is how we stand behind the work and keep clients confident after handover.',
      rating: '4.9 / 5 — 98% of clients recommend us, and 5.0 on Google from {reviews} reviews.',
      coldKicker: 'Cold rooms and display refrigerators',
      coldTitle: 'Cold and freezer rooms',
      coldText: 'Complete cold-room and freezer-room solutions for commercial and industrial use.',
      coldItems: ['Designed to order', 'Energy-efficient plant', 'High-performance insulation', 'Full warranty'],
      displayTitle: 'Commercial display refrigerators',
      displayText: 'Display fridges and carts for restaurants, cafés, and shops.',
      displayItems: ['Clean contemporary design', 'Safety glass', 'Quiet cooling', 'Efficient LED lighting'],
      serviceLink: 'Service details',
      footprintEyebrow: 'Our work',
      footprintTitle: 'Projects across Jeddah and the Kingdom',
      footprintText: 'Design and installation of cooling and air conditioning for commercial and residential buildings.',
      projectsEyebrow: 'Projects',
      projectsTitle: 'Places and projects we are proud of',
      projectsText: 'We work across major districts and developments in Jeddah and Makkah.',
      extraEyebrow: 'More services',
      extraTitle: 'Clients stay with us',
      extraText: 'Scheduled maintenance keeps cooling systems running, alongside supply and installation of cold rooms and display refrigerators.',
      articlesEyebrow: 'Articles',
      articlesTitle: 'Blog',
      faqEyebrow: 'FAQ',
      faqTitle: 'Answers to common questions about AC installation and maintenance in Jeddah',
      supportTitle: 'Our technical team is ready to answer your questions',
      callLabel: 'Call us ({phone})',
      emailLabel: 'Email',
    },
    about: {
      seoTitle: 'About Polar Star HVAC contractor in Jeddah',
      seoDescription: 'Polar Star is a Jeddah engineering company designing and installing air conditioning and refrigeration for homes, businesses, and industry in Saudi Arabia.',
      title: 'About us',
      mission: 'Our mission',
      vision: 'Our vision',
      timeline: 'How we grew',
    },
    services: {
      seoTitle: 'Central AC and VRF services in Jeddah | Polar Star',
      seoDescription: 'Polar Star services in Jeddah and Makkah: VRF and central AC supply and installation, maintenance, repairs, engineering advice, and cold rooms.',
      title: 'Services',
      lead: 'Engineering for air conditioning and refrigeration, with a full set of specialist services.',
      how: 'How we work with you',
      eyebrow: 'Services',
      ask: 'Request this service',
      highlights: 'What the service includes',
      faqs: 'Frequently asked questions',
    },
    projects: {
      seoTitle: 'HVAC projects in Jeddah and Makkah | Polar Star',
      seoDescription: 'Polar Star projects across Jeddah and Makkah districts, towers, villas, and government sites, including the Crown Prince Plan 9 residential building.',
      title: 'Projects',
      lead: 'Districts and projects in Jeddah and Makkah, plus towers, villas, and government work.',
      ask: 'Request a site visit on WhatsApp',
      read: 'Read the full project article',
    },
    blog: {
      seoTitle: 'Central AC and VRF articles | Polar Star blog',
      seoDescription: 'Polar Star articles on central and concealed AC, VRF, VRV, ductwork, and maintenance in Jeddah and Makkah.',
      title: 'Blog',
      lead: 'Published articles on air-conditioning systems and projects in Jeddah and Makkah.',
    },
    contact: {
      seoTitle: 'Contact an HVAC company in Jeddah | Polar Star',
      seoDescription: 'Contact Polar Star in Jeddah for advice or a quote by phone, WhatsApp, or email from the Tahlia Street office in Al Andalus.',
      eyebrow: 'GET IN TOUCH',
      title: 'Contact us',
      lead: 'The team can answer technical questions whether you are planning a project or need advice.',
      call: 'Call us ({phone})',
      mail: 'Company email',
      hq: 'Head office',
    },
    faq: {
      seoTitle: 'Air conditioning FAQ for Jeddah and Makkah | Polar Star',
      seoDescription: 'Polar Star answers on VRF supply, central AC maintenance, and choosing a system for villas and projects in Jeddah and Makkah.',
      title: 'Frequently asked questions',
      lead: 'Published answers about central air conditioning and VRF in Jeddah and Makkah.',
    },
    branches: {
      seoTitle: 'Polar Star Jeddah office | Tahlia Street, Al Andalus',
      seoDescription: 'Polar Star head office in Jeddah on Tahlia Street, Al Andalus, Elite offices, Le Chateau building, serving projects in Jeddah and Makkah.',
      title: 'Branches',
      lead: 'Coverage across Jeddah and Makkah. If your site is in our area, contact us and start with a clear scope.',
      hq: 'Head office',
      body: 'This is the published company address. The work itself covers districts and projects in Jeddah and Makkah.',
      support: '24/7 technical support',
      openMap: 'Open the location in Maps',
      rating: 'Google Maps — 5.0 from {reviews} clients',
      coverage: 'Published service area',
    },
    certificates: {
      seoTitle: 'HVAC certificates and 10-year warranty | Polar Star',
      seoDescription: 'Polar Star materials and suppliers, authorized O General distribution, and duct and copper workmanship warranty up to 10 years.',
      title: 'Certificates and warranties',
      lead: 'Air conditioning and refrigeration work with approved materials, named suppliers, and a warranty on the installation.',
      materials: 'Materials and suppliers',
      materialsText: 'Named partners: SABIC, Alfanar, Carrier, Mueller, SKM, O General, and York. Polar Star is an authorized O General distributor.',
      logoAlt: '{name} logo',
      badge: 'Distribution certificate',
      badgeTitle: 'Authorized distributor for O General air conditioners',
      badgeText: 'Units come through the agent. The Makkah residential building used O General inverter units.',
      letterTitle: 'Fan warranty letter',
      letterText: 'Published pages of the fan warranty letter for the electricity company.',
      letterAlt: 'Fan warranty letter, page {page}',
      warranties: 'Warranties',
    },
    legal: {
      privacyTitle: 'Privacy policy',
      privacyDescription: 'Polar Star website privacy policy: how contact details and cookies are handled under applicable rules in Saudi Arabia.',
      privacyLead: 'By using this website you agree to the privacy policy below.',
      privacyIntro: 'POLAR STAR protects visitor and client privacy and keeps personal data confidential in line with the rules in force in Saudi Arabia.',
      termsTitle: 'Terms and conditions',
      termsDescription: 'Terms for using the Polar Star website and for service requests, installation, and warranty in Saudi Arabia.',
      termsLead: 'By using the site or requesting a service you agree to the terms below.',
      contactTitle: 'Contact',
    },
    notFound: {
      title: 'Page not found | Polar Star',
      description: 'The page you requested is not available on the Polar Star website.',
      heading: 'Page not found',
      text: 'Check the link or return to the home page.',
    },
    partners: {
      eyebrow: 'Partners and materials',
      title: 'We value partnerships that support steady growth and reliable work',
      alt: 'Partner logo published on the Polar Star website',
    },
    crumbs: 'Breadcrumb',
    footer: {
      blurb: 'Design, supply, and installation of central air conditioning, ductwork, and VRF for villas and commercial projects in Jeddah and Makkah, with a 10-year warranty on completed work.',
      google: '5.0 on Google — {reviews} reviews',
      rights: 'All rights reserved © {year} {name}',
      areas: 'Project categories',
      sites: '{count} sites',
    },
  },
}
