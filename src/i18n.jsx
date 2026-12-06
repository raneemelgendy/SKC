import { createContext, useContext, useEffect, useState } from 'react';

export const CONTACT = {
  phone: '0559362202',
  phoneIntl: '966559362202',
  email: 'info@skc-services.com',
  web: 'www.skc-services.com',
};

// Every translatable string lives here as [English, Arabic]
export const T = {
  topPhone: ['0559362202', '0559362202'],
  nav: {
    home: ['Home', 'الرئيسية'],
    about: ['About Us', 'من نحن'],
    services: ['Our Services', 'خدماتنا'],
    packages: ['Packages', 'باقاتنا'],
    industries: ['Industries', 'القطاعات'],
    why: ['Why SKC', 'لماذا SKC'],
    how: ['How We Work', 'آلية العمل'],
    contact: ['Contact Us', 'تواصل معنا'],
  },
  brand: ['BUSINESS SOLUTIONS', 'لحلول الأعمال SKC'],
  searchPlaceholder: ['Search the site…', 'ابحث في الموقع…'],
  home: {
    heroTitle: ['Your Trusted Partner for Business Growth', 'شريكك الموثوق لنمو أعمالك'],
    heroText: [
      'We provide integrated accounting, tax, procurement, and business management solutions that help companies operate efficiently, control costs, and achieve sustainable growth.',
      'نقدم حلولاً متكاملة في المحاسبة والضرائب والمشتريات وإدارة الأعمال تساعد الشركات على العمل بكفاءة وضبط التكاليف وتحقيق نمو مستدام.',
    ],
    explore: ['Explore Our Services', 'استكشف خدماتنا'],
    coreTitle: ['Our Core Services', 'خدماتنا الأساسية'],
    coreSub: ['Integrated solutions to support your business success', 'حلول متكاملة لدعم نجاح أعمالك'],
    packagesTitle: ['Our Packages', 'باقاتنا'],
    packagesSub: ['Flexible Business Solutions. Packages Designed Around Your Needs.', 'حلول أعمال مرنة. باقات مصممة حسب احتياجاتك.'],
    compare: ['Compare Packages', 'قارن الباقات'],
    whyTitle: ['Why Choose SKC?', 'لماذا تختار SKC؟'],
    whySub: ['More Than a Service Provider. A Business Partner.', 'أكثر من مقدم خدمة. شريك أعمال.'],
    learnMore: ['Learn More', 'اعرف المزيد'],
    touchTitle: ['Get in Touch Today', 'تواصل معنا اليوم'],
    touchText: ["Let's discuss how SKC can support your business.", 'دعنا نناقش كيف يمكن لـ SKC دعم أعمالك.'],
  },
  pillars: [
    ['Integrity and Trust', 'النزاهة والثقة'],
    ['Accuracy and Professionalism', 'الدقة والاحترافية'],
    ['Client Commitment', 'الالتزام بالعملاء'],
    ['Your Success Our Priority', 'نجاحك أولويتنا'],
  ],
  services: {
    title: ['Our Services', 'خدماتنا'],
    sub: ['Integrated Business Solutions for Your Success', 'حلول متكاملة لدعم نجاح أعمالك'],
    items: [
      { id: 'accounting', icon: 'calculator', img: 'svc-accounting', t: ['Accounting & Bookkeeping', 'المحاسبة ومسك الدفاتر'], d: ['Reliable accounting services to help you maintain accurate financial records.', 'خدمات محاسبية موثوقة تساعدك على الحفاظ على سجلات مالية دقيقة.'] },
      { id: 'tax', icon: 'percent', img: 'svc-tax', t: ['Tax & VAT Services', 'الخدمات الضريبية وضريبة القيمة المضافة'], d: ['Practical tax support and VAT services for full compliance.', 'دعم ضريبي عملي وخدمات ضريبة القيمة المضافة للامتثال الكامل.'] },
      { id: 'procurement', icon: 'cart', img: 'svc-procurement', t: ['Procurement Management', 'إدارة المشتريات'], d: ['Professional procurement support to optimize purchasing and costs.', 'دعم احترافي للمشتريات لتحسين عمليات الشراء والتكاليف.'] },
      { id: 'financial', icon: 'chart', img: 'svc-financial', t: ['Financial Management', 'الإدارة المالية'], d: ['Financial management solutions to support better decision making.', 'حلول للإدارة المالية تدعم اتخاذ قرارات أفضل.'] },
      { id: 'project', icon: 'helmet', img: 'svc-project', t: ['Project Cost Control', 'مراقبة تكاليف المشاريع'], d: ['Cost monitoring and reporting for construction and development projects.', 'متابعة التكاليف وإعداد التقارير لمشاريع الإنشاء والتطوير.'] },
      { id: 'support', icon: 'headset', img: 'svc-support', t: ['Business Support Services', 'خدمات دعم الأعمال'], d: ['Flexible support services to streamline your business operations.', 'خدمات دعم مرنة لتبسيط عمليات أعمالك.'] },
    ],
    ctaTitle: ["Let's Work Together", 'لنعمل معاً'],
    ctaText: ['Get in touch today to discuss your business needs.', 'تواصل معنا اليوم لمناقشة احتياجات أعمالك.'],
    badges: [['Integrated Solutions', 'حلول متكاملة'], ['Professional & Reliable', 'احترافية وموثوقة'], ['Focused on Your Success', 'نركز على نجاحك']],
    detailBack: ['Back to services', 'العودة إلى الخدمات'],
  },
  packages: {
    title: ['Our Packages', 'باقاتنا'],
    sub: ['Flexible Business Solutions. Packages Designed Around Your Needs.', 'باقات مرنة وحلول مصممة حسب احتياجات أعمالك.'],
    popular: ['Most Popular', 'الأكثر طلباً'],
    quote: ['Request a Quote', 'اطلب عرض سعر'],
    discuss: ['Discuss Your Requirements', 'ناقش متطلباتك'],
    essential: {
      badge: ['Essential Package', 'الباقة الأساسية'], name: ['ESSENTIAL', 'الأساسية'],
      tag: ['Reliable Accounting Support for Small Businesses', 'دعم محاسبي موثوق للأعمال الصغيرة'],
      items: [
        ['Daily accounting records and bookkeeping', 'القيود المحاسبية اليومية ومسك الدفاتر'],
        ['Sales and purchase invoice recording', 'تسجيل فواتير المبيعات والمشتريات'],
        ['Accounts payable and receivable tracking', 'متابعة الذمم الدائنة والمدينة'],
        ['VAT transaction review', 'مراجعة معاملات ضريبة القيمة المضافة'],
        ['Monthly basic financial reporting', 'تقارير مالية شهرية أساسية'],
      ],
      optional: ['Optional: VAT refund reports preparation', 'اختياري: إعداد تقارير استرداد الضريبة'],
    },
    growth: {
      name: ['BUSINESS GROWTH', 'نمو الأعمال'],
      tag: ['More Control. Better Financial Visibility.', 'تحكم أكبر. رؤية مالية أوضح.'],
      lead: ['All Essential Services, plus:', 'جميع خدمات الباقة الأساسية، بالإضافة إلى:'],
      items: [
        ['Detailed Financial Reports', 'تقارير مالية تفصيلية'],
        ['Profit & Loss Analysis', 'تحليل الأرباح والخسائر'],
        ['Cash Flow Monitoring', 'متابعة التدفقات النقدية'],
        ['VAT Refund Reports & Supporting Documents', 'تقارير استرداد الضريبة والمستندات الداعمة'],
      ],
    },
    partner: {
      name: ['BUSINESS PARTNER', 'شريك الأعمال'],
      tag: ['Integrated Financial & Operational Support', 'دعم مالي وتشغيلي متكامل'],
      lead: ['All Business Growth Services, plus:', 'جميع خدمات باقة نمو الأعمال، بالإضافة إلى:'],
      items: [
        ['Financial Management Support', 'دعم الإدارة المالية'],
        ['Budgeting & Cost Control', 'إعداد الموازنات وضبط التكاليف'],
        ['Procurement Management', 'إدارة المشتريات'],
        ['Project Cost Monitoring', 'متابعة تكاليف المشاريع'],
        ['Comprehensive VAT Refund Support', 'دعم شامل لاسترداد ضريبة القيمة المضافة'],
      ],
    },
    customTitle: ['Customized Business Solutions', 'حلول أعمال مخصصة'],
    customText: ['Need a package tailored to your specific business needs? We can design a custom solution for you.', 'هل تحتاج إلى باقة مخصصة تناسب طبيعة نشاطك؟ يمكننا تصميم حل مخصص لك.'],
    custom: ['Build Your Custom Package', 'ابنِ باقتك المخصصة'],
    pricingTitle: ['How Our Pricing Works', 'كيف يتم تحديد الأسعار'],
    pricingText: ['Our packages are quotation-based to ensure the right fit for your business.', 'تعتمد أسعار باقاتنا على نطاق العمل الفعلي واحتياجات كل شركة.'],
    factors: [
      ['Number of Projects', 'عدد المشاريع وطبيعتها'],
      ['Procurement Volume', 'حجم عمليات المشتريات'],
      ['Number of Employees', 'عدد الموظفين'],
      ['Number of Bank Accounts', 'عدد الحسابات البنكية'],
      ['Reporting Frequency', 'مستوى وتكرار التقارير'],
      ['VAT Refund Complexity', 'حجم وتعقيد مستندات الاسترداد'],
    ],
    startTitle: ["Let's Get Started", 'لنبدأ معاً'],
    startText: ['Contact our team for a tailored quotation.', 'تواصل مع فريقنا للحصول على عرض سعر مخصص.'],
  },
  industries: {
    title: ['Industries We Serve', 'القطاعات التي نخدمها'],
    sub: ['We understand that every industry has different financial and operational requirements. Our services are designed to support businesses across multiple sectors.', 'نفهم أن لكل قطاع متطلبات مالية وتشغيلية مختلفة. صُممت خدماتنا لدعم الأعمال في قطاعات متعددة.'],
    items: [
      { id: 'construction', icon: 'helmet', img: 'ind-construction', t: ['Construction & Contracting Companies', 'شركات المقاولات والإنشاءات'], d: ['Financial and operational support for construction businesses.', 'دعم مالي وتشغيلي لشركات الإنشاءات.'] },
      { id: 'realestate', icon: 'home', img: 'ind-realestate', t: ['Real Estate Development Companies', 'شركات التطوير العقاري'], d: ['Integrated solutions for real estate developers.', 'حلول متكاملة للمطورين العقاريين.'] },
      { id: 'materials', icon: 'bricks', img: 'ind-materials', t: ['Building Materials Suppliers', 'موردي مواد البناء'], d: ['Procurement and financial support for suppliers.', 'دعم المشتريات والدعم المالي للموردين.'] },
      { id: 'trading', icon: 'ship', img: 'ind-trading', t: ['Trading & Distribution Companies', 'شركات التجارة والتوزيع'], d: ['Business support for trading and distribution businesses.', 'دعم الأعمال لشركات التجارة والتوزيع.'] },
      { id: 'fitout', icon: 'tools', img: 'ind-fitout', t: ['Fit-Out & Finishing Contractors', 'شركات التشطيبات والتجهيزات'], d: ['Cost control and financial support for fit-out projects.', 'ضبط التكاليف والدعم المالي لمشاريع التجهيز.'] },
      { id: 'sme', icon: 'store', img: 'ind-sme', t: ['Small and Medium-Sized Enterprises (SMEs)', 'المنشآت الصغيرة والمتوسطة'], d: ['Flexible solutions for growing businesses.', 'حلول مرنة للأعمال النامية.'] },
    ],
    ctaTitle: ['Your Success is Our Priority', 'نجاحك أولويتنا'],
    ctaText: ['No matter your industry, SKC is ready to support your business.', 'مهما كان قطاعك، SKC جاهزة لدعم أعمالك.'],
    badges: [['Integrated Solutions', 'حلول متكاملة'], ['Reliable Partner', 'شريك موثوق'], ['Business Growth', 'نمو الأعمال']],
  },
  about: {
    title: ['About Us', 'من نحن'],
    sub: ['Your Trusted Business Partner in Riyadh and Beyond.', 'شريك أعمالك الموثوق في الرياض وخارجها.'],
    intro: ['At SKC Business Solutions, we are committed to delivering professional, reliable and integrated business services to help our clients achieve sustainable growth.', 'في SKC لحلول الأعمال، نلتزم بتقديم خدمات أعمال احترافية وموثوقة ومتكاملة تساعد عملاءنا على تحقيق نمو مستدام.'],
    aboutTitle: ['About SKC', 'عن SKC'],
    aboutText: ['SKC Business Solutions is a Riyadh-based company dedicated to providing comprehensive financial, operational and procurement solutions for businesses of all sizes. We combine local market knowledge with professional expertise to support your business journey.', 'SKC لحلول الأعمال شركة مقرها الرياض، متخصصة في تقديم حلول مالية وتشغيلية وحلول مشتريات شاملة للأعمال بمختلف أحجامها. نجمع بين معرفة السوق المحلي والخبرة المهنية لدعم مسيرة أعمالك.'],
    vision: ['Our Vision', 'رؤيتنا'],
    visionText: ['To be the leading business solutions partner in Saudi Arabia.', 'أن نكون شريك حلول الأعمال الرائد في المملكة العربية السعودية.'],
    mission: ['Our Mission', 'رسالتنا'],
    missionText: ['Deliver innovative, reliable, and value-driven services that empower our clients.', 'تقديم خدمات مبتكرة وموثوقة ذات قيمة تمكّن عملاءنا.'],
    values: ['Our Values', 'قيمنا'],
    valueItems: [['Integrity', 'النزاهة'], ['Professionalism', 'الاحترافية'], ['Commitment', 'الالتزام'], ['Collaboration', 'التعاون'], ['Excellence', 'التميز']],
    whyTitle: ['Why SKC?', 'لماذا SKC؟'],
    whyTag: ['Experience. Expertise. Commitment.', 'خبرة. كفاءة. التزام.'],
    whyText: ['With a dedicated team and a client-first approach, SKC Business Solutions is your reliable partner for accounting, tax, procurement and business management services.', 'بفريق متخصص ونهج يضع العميل أولاً، تُعد SKC شريكك الموثوق في خدمات المحاسبة والضرائب والمشتريات وإدارة الأعمال.'],
    touch: ['Get in Touch', 'تواصل معنا'],
    teamTitle: ['Our Team', 'فريقنا'],
    teamText: ['Our team consists of experienced professionals in accounting, finance, procurement and business consulting, committed to your success.', 'يتكون فريقنا من متخصصين ذوي خبرة في المحاسبة والمالية والمشتريات واستشارات الأعمال، ملتزمين بنجاحك.'],
    meet: ['Meet Our Team', 'تعرف على فريقنا'],
  },
  why: {
    title: ['Why Choose SKC?', 'لماذا تختارنا؟'],
    heading: ['More Than a Service Provider. A Business Partner.', 'أكثر من مقدم خدمة. شريك في نجاح أعمالك.'],
    sub: ['At SKC, we focus on understanding your business and providing practical solutions that drive efficiency and growth.', 'في SKC، نركز على فهم طبيعة أعمالك وتقديم حلول عملية تعزز الكفاءة والنمو.'],
    cards: [
      { icon: 'handshake', t: ['Integrated Solutions', 'حلول متكاملة'], d: ['Accounting, tax, procurement and financial support.', 'دعم المحاسبة والضرائب والمشتريات والمالية.'] },
      { icon: 'shield', t: ['Practical Experience', 'خبرة عملية'], d: ['Deep experience in accounting and procurement.', 'خبرة عميقة في المحاسبة والمشتريات.'] },
      { icon: 'map', t: ['Local Market Knowledge', 'فهم للسوق'], d: ['Understanding the Saudi business environment.', 'فهم بيئة الأعمال السعودية.'] },
      { icon: 'target', t: ['Industry Focus', 'تركيز على القطاعات'], d: ['Tailored solutions for contractors and suppliers.', 'حلول مخصصة للمقاولين والموردين.'] },
      { icon: 'chart', t: ['Reliable Reporting', 'تقارير منظمة'], d: ['Clear and accurate business insights.', 'رؤى أعمال واضحة ودقيقة.'] },
      { icon: 'people', t: ['Client Commitment', 'الالتزام بالعملاء'], d: ['Dedicated support and ongoing partnership.', 'دعم مخصص وشراكة مستمرة.'] },
    ],
    valuesTitle: ['Our Values', 'قيمنا'],
    valuesSub: ['The Principles That Guide Our Work', 'المبادئ التي توجه عملنا'],
    values: [
      { icon: 'scale', t: ['Integrity & Transparency', 'النزاهة والشفافية'] },
      { icon: 'award', t: ['Accuracy & Professionalism', 'الدقة والاحترافية'] },
      { icon: 'shield', t: ['Reliability & Commitment', 'الموثوقية والالتزام'] },
      { icon: 'gear', t: ['Efficiency & Continuous Improvement', 'الكفاءة والتطوير المستمر'] },
      { icon: 'trophy', t: ['Your Success', 'نجاحك'] },
    ],
    ctaTitle: ["Let's Build a More Efficient Business Together", 'دعنا نبني معاً أعمالاً أكثر كفاءة'],
    ctaText: ['Partner with SKC for reliable, practical and integrated business solutions.', 'كن شريكاً مع SKC لحلول أعمال موثوقة وعملية ومتكاملة.'],
  },
  how: {
    title: ['How We Work', 'آلية العمل'],
    sub: ['A simple, transparent process from first conversation to ongoing support.', 'عملية بسيطة وشفافة من أول تواصل حتى الدعم المستمر.'],
    steps: [
      { t: ['Discuss Your Needs', 'مناقشة احتياجاتك'], d: ['We start by listening: your business, your projects, your reporting needs and your challenges.', 'نبدأ بالاستماع إلى طبيعة أعمالك ومشاريعك واحتياجات التقارير والتحديات.'] },
      { t: ['Scope & Quotation', 'نطاق العمل وعرض السعر'], d: ['We define the scope and prepare a clear quotation based on your actual workload.', 'نحدد نطاق العمل ونعد عرض سعر واضحاً بناءً على حجم العمل الفعلي.'] },
      { t: ['Onboarding', 'البدء والتهيئة'], d: ['We set up your accounting structure, collect documents and agree on timelines.', 'نهيّئ الهيكل المحاسبي ونجمع المستندات ونتفق على الجدول الزمني.'] },
      { t: ['Ongoing Delivery', 'التنفيذ المستمر'], d: ['Our team handles day-to-day work and delivers regular, accurate reports.', 'يتولى فريقنا العمل اليومي ويقدم تقارير منتظمة ودقيقة.'] },
      { t: ['Review & Improve', 'المراجعة والتحسين'], d: ['We review results with you and keep improving the service as your business grows.', 'نراجع النتائج معك ونطور الخدمة باستمرار مع نمو أعمالك.'] },
    ],
    stepWord: ['Step', 'الخطوة'],
  },
  contact: {
    title: ['Contact Us', 'تواصل معنا'],
    sub: ['We are here to help. Get in touch with our team for inquiries, support or a customized solution.', 'نحن هنا للمساعدة. تواصل مع فريقنا للاستفسارات أو الدعم أو الحصول على حل مخصص.'],
    detailsTitle: ['Our Contact Details', 'بيانات التواصل'],
    phone: ['Phone', 'الهاتف'],
    email: ['Email', 'البريد الإلكتروني'],
    office: ['Our Office', 'مقر الشركة'],
    address: ['Riyadh, Saudi Arabia', 'الرياض، المملكة العربية السعودية'],
    address2: ['8063 King Abdullah District, Othman Road', '8063 حي الملك عبدالله، طريق عثمان'],
    zip: ['Zip Code: 12451', 'الرمز البريدي: 12451'],
    hours: ['Working Hours', 'ساعات العمل'],
    hoursText: ['Sunday – Thursday: 8:00 AM – 5:00 PM', 'الأحد – الخميس: 8:00 ص – 5:00 م'],
    formTitle: ['Send Us a Message', 'أرسل لنا رسالة'],
    name: ['Full Name', 'الاسم الكامل'],
    phoneF: ['Phone', 'الجوال'],
    emailF: ['Email', 'البريد الإلكتروني'],
    serviceType: ['Service Type', 'نوع الخدمة'],
    message: ['Your Message', 'رسالتك'],
    send: ['Send Message', 'إرسال الرسالة'],
    sent: ['Thank you! Your message has been sent. We will contact you soon.', 'شكراً لك! تم إرسال رسالتك. سنتواصل معك قريباً.'],
    sentHint: ['A confirmation email is on its way to your inbox.', 'تم إرسال رسالة تأكيد إلى بريدك الإلكتروني.'],
    sending: ['Sending your message…', 'جارٍ إرسال رسالتك…'],
    sendingBtn: ['Sending…', 'جارٍ الإرسال…'],
    invalid: ['Please check the highlighted fields.', 'يرجى مراجعة الحقول المحددة.'],
    failed: ['Sorry, we could not send your message. Please try again, or call us on 0559362202.', 'عذراً، تعذّر إرسال رسالتك. يرجى المحاولة مرة أخرى أو الاتصال بنا على 0559362202.'],
    tooMany: ['Too many attempts. Please wait a few minutes and try again.', 'محاولات كثيرة. يرجى الانتظار بضع دقائق ثم المحاولة مرة أخرى.'],
    required: ['Please fill in your name, email and message.', 'يرجى إدخال الاسم والبريد الإلكتروني والرسالة.'],
    options: [['Accounting & Bookkeeping', 'المحاسبة ومسك الدفاتر'], ['Tax & VAT Services', 'الخدمات الضريبية'], ['Procurement Management', 'إدارة المشتريات'], ['Financial Management', 'الإدارة المالية'], ['Project Cost Control', 'مراقبة تكاليف المشاريع'], ['Business Support Services', 'خدمات دعم الأعمال'], ['Packages / Quotation', 'الباقات / عرض سعر'], ['Other', 'أخرى']],
    band: [['Let’s Build a Stronger Business Together', 'لنبنِ أعمالاً أقوى معاً'], ['Your success is our priority.', 'نجاحك أولويتنا.']],
    trusted: [['Trusted Partner', 'شريك موثوق'], ['in Business Solutions', 'في حلول الأعمال']],
    expert: [['Expert Support', 'دعم متخصص'], ['for Sustainable Growth', 'لنمو مستدام']],
    whatsapp: ['Chat on WhatsApp', 'تواصل عبر واتساب'],
  },
  footer: {
    partner: ['Your Trusted Partner for Business Growth', 'شريكك الموثوق لنمو أعمالك'],
    privacy: ['Privacy Policy', 'سياسة الخصوصية'],
    terms: ['Terms & Conditions', 'الشروط والأحكام'],
    industriesWeServe: ['Industries We Serve', 'القطاعات التي نخدمها'],
    disclaimer: ['SKC Business Solutions is a business services company based in Riyadh. The content on this website is for general awareness only and is not professional, accounting, tax or zakat advice. The scope and fees of any service are set out in a written service agreement between SKC and the client.', 'SKC لحلول الأعمال شركة خدمات أعمال مقرّها الرياض. المحتوى المعروض في هذا الموقع للتوعية العامة فقط ولا يُعد استشارة مهنية أو محاسبية أو ضريبية أو زكوية. يُحدَّد نطاق أي خدمة وأتعابها بموجب اتفاقية خدمة مكتوبة بين SKC والعميل.'],
    rights: ['© SKC Business Solutions 2026. All Rights Reserved.', '© SKC لحلول الأعمال 2026. جميع الحقوق محفوظة.'],
  },
  legal: {
    privacyTitle: ['Privacy Policy', 'سياسة الخصوصية'],
    termsTitle: ['Terms & Conditions', 'الشروط والأحكام'],
    placeholder: ['This is placeholder text. Replace it with your approved legal wording before launch.', 'هذا نص مؤقت. يرجى استبداله بالصياغة القانونية المعتمدة قبل الإطلاق.'],
    privacySections: [
      [['Information we collect', 'المعلومات التي نجمعها'], ['We collect the information you provide through our contact form and communications, such as your name, email, phone number and message.', 'نجمع المعلومات التي تقدمها عبر نموذج التواصل والمراسلات، مثل الاسم والبريد الإلكتروني ورقم الهاتف والرسالة.']],
      [['How we use it', 'كيف نستخدمها'], ['We use your information only to respond to inquiries, prepare quotations and deliver our services.', 'نستخدم معلوماتك فقط للرد على الاستفسارات وإعداد عروض الأسعار وتقديم خدماتنا.']],
      [['Contact', 'التواصل'], ['For any privacy questions, contact us at info@skc-services.com.', 'لأي استفسار حول الخصوصية، تواصل معنا عبر info@skc-services.com.']],
    ],
    termsSections: [
      [['Use of this website', 'استخدام الموقع'], ['The content of this website is provided for general information about SKC Business Solutions and its services.', 'يقدم محتوى هذا الموقع لأغراض المعلومات العامة حول SKC لحلول الأعمال وخدماتها.']],
      [['Quotations', 'عروض الأسعار'], ['Package pricing is quotation-based and depends on the actual scope of work agreed with each client.', 'تعتمد أسعار الباقات على عرض سعر ونطاق العمل الفعلي المتفق عليه مع كل عميل.']],
      [['Liability', 'المسؤولية'], ['Information on this site does not constitute professional, tax or legal advice.', 'لا تُعد المعلومات الواردة في هذا الموقع استشارة مهنية أو ضريبية أو قانونية.']],
    ],
  },
  common: { profile: ['Company Profile', 'الملف التعريفي'], more: ['Learn More', 'معرفة المزيد'], contact: ['Contact Us', 'تواصل معنا'], notFound: ['Page not found', 'الصفحة غير موجودة'], backHome: ['Back to Home', 'العودة للرئيسية'] },
};

const LangContext = createContext(null);

export const WA_MESSAGE = [
  'Hello SKC Business Solutions, I would like to inquire about your services.',
  'السلام عليكم، أرغب في الاستفسار عن خدمات SKC لحلول الأعمال.',
];
export const whatsappLink = (lang, pair = WA_MESSAGE) => `https://wa.me/${CONTACT.phoneIntl}?text=${encodeURIComponent(lang === 'ar' ? pair[1] : pair[0])}`;

// Plan-specific WhatsApp message, e.g. planMessage(T.packages.growth.name, 'quote')
export const planMessage = (name, kind = 'quote') => kind === 'discuss'
  ? [`Hello SKC Business Solutions, I would like to discuss my requirements for the ${name[0]} package.`, `السلام عليكم، أرغب في مناقشة احتياجات شركتي بخصوص باقة «${name[1]}» من SKC لحلول الأعمال.`]
  : [`Hello SKC Business Solutions, I would like to request a quote for the ${name[0]} package.`, `السلام عليكم، أرغب في طلب عرض سعر لباقة «${name[1]}» من SKC لحلول الأعمال.`];
export const CUSTOM_PLAN_MESSAGE = ['Hello SKC Business Solutions, I would like to build a custom package for my business.', 'السلام عليكم، أرغب في تصميم باقة خاصة تناسب شركتي من SKC لحلول الأعمال.'];

export function LangProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try { return localStorage.getItem('skc-lang') === 'en' ? 'en' : 'ar'; } catch { return 'ar'; }
  });
  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = lang === 'ar' ? 'SKC لحلول الأعمال | الرياض' : 'SKC Business Solutions | Riyadh';
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    try { localStorage.setItem('skc-lang', lang); } catch {}
  }, [lang]);
  const idx = lang === 'ar' ? 1 : 0;
  const t = (pair) => (Array.isArray(pair) ? pair[idx] : pair);
  return <LangContext.Provider value={{ lang, setLang, t, isAr: lang === 'ar' }}>{children}</LangContext.Provider>;
}

export const useLang = () => useContext(LangContext);
