export type Locale = 'ar' | 'en';

export const BUSINESS_INFO = {
  brandNameEn: 'GOODS',
  brandNameAr: 'بضائع',
  legalNameAr: 'جودز للتجارة والتوزيع',
  legalNameEn: 'Goods for Trading and Distribution (جودز للتجارة والتوزيع)',
  businessType: {
    ar: 'شركة مصرية مسجلة',
    en: 'Registered Egyptian Company',
  },
  businessModel: {
    ar: 'منصة تجارة إلكترونية بين الشركات (B2B)',
    en: 'B2B E-commerce Marketplace',
  },
  address: {
    ar: 'مدينة نصر، القاهرة، مصر',
    en: 'Nasr City, Cairo, Egypt',
  },
  // TODO(owner): Consider migrating to a custom domain email (e.g., support@goodseg.com)
  email: 'goodsforexchange@gmail.com',
  phone: '+20 100 565 0512',
  phoneHref: 'tel:+201005650512',
  whatsappHref: 'https://wa.me/201005650512',
  website: 'https://www.goodseg.com',
  appStoreUrl: 'https://apps.apple.com/app/id6763575394',
  googlePlayUrl: 'https://play.google.com/store/apps/details?id=com.planck.goodsclient',
  lastUpdated: {
    ar: 'نوفمبر ٢٠٢٦',
    en: 'November 2026',
  },
} as const;

export interface NavLinkItem {
  href: string;
  label: Record<Locale, string>;
}

export const COMPLIANCE_NAV_LINKS: NavLinkItem[] = [
  { href: '/', label: { ar: 'الرئيسية', en: 'Home' } },
  { href: '/about', label: { ar: 'من نحن', en: 'About Us' } },
  { href: '/contact', label: { ar: 'تواصل معنا', en: 'Contact Us' } },
  { href: '/privacy-policy', label: { ar: 'سياسة الخصوصية', en: 'Privacy Policy' } },
  { href: '/terms', label: { ar: 'شروط الخدمة', en: 'Terms of Service' } },
  { href: '/whatsapp-policy', label: { ar: 'سياسة واتساب', en: 'WhatsApp Policy' } },
  { href: '/delete-account', label: { ar: 'حذف الحساب', en: 'Delete Account' } },
];

export interface PolicySection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface PageContent {
  badge: string;
  title: string;
  subtitle: string;
  sections: PolicySection[];
}

export const ABOUT_CONTENT: Record<Locale, PageContent> = {
  ar: {
    badge: 'نبذة عن الشركة',
    title: 'من نحن — بضائع (GOODS)',
    subtitle:
      'منصة تجارة إلكترونية بين الشركات (B2B) مملوكة ومُدارة بواسطة جودز للتجارة والتوزيع، شركة مصرية مسجلة مقرها مدينة نصر، القاهرة، مصر.',
    sections: [
      {
        id: 'overview',
        heading: 'نظرة عامة على المنصة',
        paragraphs: [
          'بضائع (GOODS) هي منصة تجارة إلكترونية بين الشركات (B2B) تربط الموردين بتجار التجزئة والسوبر ماركت ومحلات البقالة والمقاهي والمطاعم، بهدف تبسيط استكشاف وشراء منتجات الجملة.',
          'تعمل المنصة من خلال تطبيقات الهواتف الذكية (iOS وAndroid) والموقع الإلكتروني الرسمي لتسهيل تصفح كتالوجات الموردين ومقارنة العروض التجارية وإدارة طلبات التوريد.',
        ],
      },
      {
        id: 'who-we-serve',
        heading: 'من نخدم',
        paragraphs: [
          'صُممت منصة بضائع لخدمة قطاع الأعمال التجارية في مصر، وتشمل:',
        ],
        bullets: [
          'تجار التجزئة ومحلات البقالة والسوبر ماركت الباحثين عن توريد منتظم بأسعار الجملة.',
          'المقاهي والمطاعم والمشروعات التجارية التي تحتاج إلى شراء مستلزماتها ومنتجاتها من موردين معتمدين.',
          'الموردون وشركات التوزيع الراغبة في عرض منتجاتها وإدارة طلبات التجار رقميًا.',
        ],
      },
      {
        id: 'how-it-works',
        heading: 'كيف تعمل منصة بضائع',
        paragraphs: [
          'تربط المنصة الحسابات التجارية المسجلة بالموردين المتاحين في نطاقهم الجغرافي، مما يتيح للمستخدمين:',
        ],
        bullets: [
          'إنشاء حساب تجاري وتأكيد رقم الهاتف عبر رمز التحقق لمرة واحدة (OTP).',
          'استعراض المنتجات والأسعار والعروض المتاحة من الموردين.',
          'إضافة المنتجات إلى عربة التسوق وتقديم طلبات الشراء بالجملة ومتابعة حالتها.',
          'التواصل مع فريق الدعم الفني عند الحاجة للمساعدة في الحساب أو الطلبات.',
        ],
      },
      {
        id: 'company-identity',
        heading: 'بيانات الشركة الرسمية',
        paragraphs: [
          'تُدار منصة بضائع بواسطة شركة جودز للتجارة والتوزيع وفق المعلومات الرسمية التالية:',
        ],
        bullets: [
          'الاسم التجاري: GOODS (بضائع)',
          'الاسم القانوني: جودز للتجارة والتوزيع',
          'الصفة القانونية: شركة مصرية مسجلة',
          'نموذج العمل: منصة تجارة إلكترونية بين الشركات (B2B)',
          'العنوان: مدينة نصر، القاهرة، مصر',
          'البريد الإلكتروني: goodsforexchange@gmail.com',
          'رقم الهاتف: 0512 565 100 20+',
          'الموقع الإلكتروني: https://www.goodseg.com',
        ],
      },
    ],
  },
  en: {
    badge: 'Company Overview',
    title: 'About Us — GOODS',
    subtitle:
      'A B2B e-commerce marketplace operated by جودز للتجارة والتوزيع (Goods for Trading and Distribution), a registered Egyptian company based in Nasr City, Cairo, Egypt.',
    sections: [
      {
        id: 'overview',
        heading: 'Platform Overview',
        paragraphs: [
          'Goods is a B2B e-commerce marketplace connecting suppliers with retailers, supermarkets, grocery stores, cafés, and restaurants, simplifying wholesale product discovery and purchasing.',
          'Through our mobile applications (iOS and Android) and official website (https://www.goodseg.com), business buyers can browse supplier catalogs, review wholesale pricing and offers, and place supply orders directly.',
        ],
      },
      {
        id: 'who-we-serve',
        heading: 'Who We Serve',
        paragraphs: [
          'GOODS is built specifically for commercial buyers and suppliers in Egypt, including:',
        ],
        bullets: [
          'Retailers, supermarkets, and grocery stores seeking reliable wholesale replenishment.',
          'Cafés, restaurants, and hospitality businesses sourcing supplies from wholesale distributors.',
          'Suppliers and distributors looking to manage product catalogs and receive digital wholesale orders.',
        ],
      },
      {
        id: 'how-it-works',
        heading: 'How It Works',
        paragraphs: [
          'Our platform connects registered business accounts with active suppliers in their coverage areas:',
        ],
        bullets: [
          'Register a business account and verify your phone number via a one-time password (OTP).',
          'Browse wholesale product catalogs, pricing, and supplier offers.',
          'Add items to your cart, submit wholesale orders, and track order status updates.',
          'Reach our customer support team during business hours for account or order assistance.',
        ],
      },
      {
        id: 'company-identity',
        heading: 'Verified Business Information',
        paragraphs: [
          'GOODS is operated by جودز للتجارة والتوزيع under the following verified details:',
        ],
        bullets: [
          'Brand Name: GOODS (بضائع)',
          'Legal Business Name (Arabic): جودز للتجارة والتوزيع',
          'Business Type: Registered Egyptian Company',
          'Business Model: B2B E-commerce Marketplace',
          'Address: Nasr City, Cairo, Egypt',
          'Email: goodsforexchange@gmail.com',
          'Phone: +20 100 565 0512',
          'Website: https://www.goodseg.com',
        ],
      },
    ],
  },
};

export const PRIVACY_CONTENT: Record<Locale, PageContent> = {
  ar: {
    badge: 'الخصوصية وحماية البيانات',
    title: 'سياسة الخصوصية',
    subtitle:
      'توضح هذه السياسة كيفية جمع واستخدام وحماية البيانات الشخصية والتجارية على منصة بضائع (GOODS) المملوكة لشركة جودز للتجارة والتوزيع.',
    sections: [
      {
        id: 'data-collected',
        heading: '١. البيانات التي نجمعها',
        paragraphs: [
          'عند تسجيل حسابك أو استخدامك لمنصة بضائع، نقوم بجمع البيانات اللازمة لتشغيل الخدمة وتنفيذ طلبات الجملة، وتشمل:',
        ],
        bullets: [
          'بيانات الهوية والتواصل: الاسم الكامل للعميل، واسم النشاط التجاري، ورقم الهاتف الأساسي، ورقم الهاتف الثانوي (إن وُجد).',
          'بيانات الموقع والعنوان: المحافظة، والمدينة، والمنطقة، والعنوان المكتوب، وإحداثيات الموقع الجغرافي (عند تقديمها لتحديد نطاق التوصيل).',
          'بيانات الطلبات والمعاملات: المنتجات المطلوبة، والكميات، والأسعار، وقيمة الطلب، وملاحظات الطلب، وحالة التنفيذ، ورمز الطلب.',
          'بيانات الجلسة والعربة: رمز جلسة المصادقة (ملف تعريف ارتباط goods_session) وبيانات عربة التسوق المحفوظة مؤقتًا على المتصفح أو المرتبطة بحسابك.',
        ],
      },
      {
        id: 'registration-auth',
        heading: '٢. تسجيل الحساب والمصادقة',
        paragraphs: [
          'يتطلب الوصول إلى ميزات الطلب وإدارة الحساب تسجيل حساب مرتبط برقم هاتفك. نستخدم رموز التحقق لمرة واحدة (OTP) للتحقق من ملكية رقم الهاتف وتأمين عملية تسجيل الدخول والمصادقة.',
        ],
      },
      {
        id: 'how-we-use',
        heading: '٣. كيف نستخدم المعلومات الشخصية',
        paragraphs: [
          'نستخدم البيانات التي نجمعها للأغراض التشغيلية التالية فقط:',
        ],
        bullets: [
          'إنشاء الحسابات التجارية والتحقق من هوية المستخدمين عبر رموز التحقق (OTP).',
          'معالجة طلبات الشراء بالجملة وتمرير تفاصيل الطلب إلى المورد المعني للتجهيز والتوصيل.',
          'تقديم خدمة العملاء والرد على الاستفسارات والشكاوى عبر الهاتف أو البريد الإلكتروني أو واتساب.',
          'إدارة الجلسات وحفظ عربة التسوق ومزامنتها عند تسجيل الدخول.',
          'الالتزام بالمتطلبات القانونية والتنظيمية المعمول بها في جمهورية مصر العربية.',
        ],
      },
      {
        id: 'third-party-sharing',
        heading: '٤. مشاركة البيانات مع مزودي الخدمات والأطراف الثالثة',
        paragraphs: [
          'لا نبيع بياناتك الشخصية لأي طرف ثالث. قد تتم مشاركة البيانات الضرورية فقط مع الفئات التالية لتشغيل المنصة:',
        ],
        bullets: [
          'الموردون المشاركون في المنصة: يتم تزويد المورد الذي تطلب منه ببيانات نشاطك التجاري ورقم هاتفك وعنوان التوصيل وتفاصيل الطلب لإتمام التنفيذ والتسليم.',
          'خدمات البنية التحتية والمصادقة السحابية (Google Firebase): نستخدم Firebase لإدارة مصادقة المستخدمين وتخزين بيانات الحسابات والطلبات وعربة التسوق والملفات.',
          'منصة واتساب للأعمال (Meta WhatsApp Business Platform): تُستخدم لإرسال رموز التحقق (OTP) المطلوبة من المستخدم والتواصل مع دعم العملاء.',
          'متاجر التطبيقات (Apple App Store وGoogle Play): عند تحميل التطبيق عبر متاجر التطبيقات الرسمية، تخضع عملية التحميل لسياسات المتجر المعني.',
        ],
      },
      {
        id: 'security-retention',
        heading: '٥. أمن البيانات والاحتفاظ بها',
        paragraphs: [
          'نتخذ إجراءات تقنية وتنظيمية معقولة لحماية بيانات المستخدمين من الوصول غير المصرح به أو التعديل أو الفقدان، بما في ذلك الاعتماد على ضوابط المصادقة وقواعد الوصول في البنية السحابية المستخدمة.',
          'نحتفظ ببيانات الحساب والطلبات طالما كان حسابك نشطًا أو بالقدر اللازم لتقديم الخدمات، والوفاء بالالتزامات التجارية والقانونية، وحل النزاعات.',
        ],
      },
      {
        id: 'user-rights',
        heading: '٦. حقوق المستخدم وطلبات حذف البيانات',
        paragraphs: [
          'يحق لك طلب الوصول إلى بياناتك الشخصية المسجلة لدينا، أو طلب تصحيحها، أو طلب حذف حسابك وبياناتك الشخصية (مع مراعاة أي التزامات قانونية أو سجلات معاملات يتطلب القانون الاحتفاظ بها).',
          'لتقديم طلب حذف الحساب، يمكنك زيارة صفحة حذف الحساب (/delete-account) أو التواصل معنا عبر البريد الإلكتروني أو الهاتف الموضحين أدناه مع ذكر رقم الهاتف المسجل في الحساب.',
        ],
      },
      {
        id: 'privacy-contact',
        heading: '٧. التواصل بخصوص الخصوصية',
        paragraphs: [
          'لأي استفسارات تتعلق بسياسة الخصوصية أو طلبات حماية وحذف البيانات، يرجى التواصل مع شركة جودز للتجارة والتوزيع عبر:',
        ],
        bullets: [
          'البريد الإلكتروني: goodsforexchange@gmail.com',
          'الهاتف: 0512 565 100 20+',
          'العنوان: مدينة نصر، القاهرة، مصر',
        ],
      },
    ],
  },
  en: {
    badge: 'Privacy & Data Protection',
    title: 'Privacy Policy',
    subtitle:
      'This Privacy Policy explains how جودز للتجارة والتوزيع (GOODS) collects, uses, shares, and protects personal and business information across our B2B e-commerce marketplace.',
    sections: [
      {
        id: 'data-collected',
        heading: '1. Information We Collect',
        paragraphs: [
          'When you register an account or use the GOODS platform, we collect information necessary to operate the marketplace and fulfill wholesale orders, including:',
        ],
        bullets: [
          'Identity and Contact Information: Your name, business name, business category, primary phone number, and optional secondary phone number.',
          'Location and Address Information: Governorate, city/town, area, typed delivery address, and geographic coordinates when provided for delivery coverage.',
          'Order and Transaction Information: Ordered products, quantities, prices, promotional totals, order notes, order status, and order reference codes.',
          'Session and Cart Data: Authentication session token cookie (goods_session) and shopping cart items stored locally prior to sign-in or synced to your account.',
        ],
      },
      {
        id: 'registration-auth',
        heading: '2. Account Registration and Authentication',
        paragraphs: [
          'Accessing ordering and account management features requires registering an account linked to your phone number. We use one-time passwords (OTP) to verify phone number ownership and authenticate your account securely.',
        ],
      },
      {
        id: 'how-we-use',
        heading: '3. How We Use Personal Information',
        paragraphs: [
          'We use the collected information strictly for legitimate operational purposes, including:',
        ],
        bullets: [
          'Creating and managing business accounts and authenticating users via OTP verification.',
          'Processing wholesale orders and transmitting order details to the relevant supplier for fulfillment and delivery.',
          'Providing customer support and responding to inquiries via phone, email, or WhatsApp.',
          'Maintaining user sessions and synchronizing shopping cart items across devices.',
          'Complying with applicable legal and regulatory requirements in Egypt.',
        ],
      },
      {
        id: 'third-party-sharing',
        heading: '4. Data Sharing with Third-Party Service Providers',
        paragraphs: [
          'We do not sell your personal information. We share only the information necessary to operate the service with the following parties:',
        ],
        bullets: [
          'Marketplace Suppliers: When you place an order, your business name, contact phone number, delivery address, and order details are shared with the fulfilling supplier.',
          'Cloud Infrastructure & Authentication (Google Firebase): We use Firebase for authentication, Firestore database storage, and cloud file storage.',
          'WhatsApp Business Platform (Meta): Used to deliver user-requested OTP verification messages and handle customer support communications.',
          'Mobile App Stores (Apple App Store and Google Play): Downloading our mobile applications is subject to the respective app store platform terms and privacy policies.',
        ],
      },
      {
        id: 'security-retention',
        heading: '5. Data Security and Retention',
        paragraphs: [
          'We implement reasonable technical and organizational measures—including authenticated access controls and cloud security rules—to protect your data against unauthorized access, alteration, or loss. However, no electronic transmission or storage system is 100% secure, and we do not claim third-party security certifications.',
          'We retain your account and order information for as long as your account remains active or as needed to provide services, resolve disputes, and comply with applicable legal obligations.',
        ],
      },
      {
        id: 'user-rights',
        heading: '6. User Rights and Data Deletion Requests',
        paragraphs: [
          'You have the right to request access to, correction of, or deletion of your personal data held by GOODS, subject to any legal or transactional record-keeping obligations.',
          'To request account or data deletion, please visit our Delete Account page (/delete-account) or contact us using the details below and include the phone number associated with your account.',
        ],
      },
      {
        id: 'privacy-contact',
        heading: '7. Privacy Contact Information',
        paragraphs: [
          'For privacy questions or data deletion requests, please contact جودز للتجارة والتوزيع (GOODS) at:',
        ],
        bullets: [
          'Email: goodsforexchange@gmail.com',
          'Phone: +20 100 565 0512',
          'Address: Nasr City, Cairo, Egypt',
        ],
      },
    ],
  },
};

export const WHATSAPP_CONTENT: Record<Locale, PageContent> = {
  ar: {
    badge: 'سياسة المراسلات الرسمية',
    title: 'سياسة التواصل عبر واتساب',
    subtitle:
      'توضح هذه السياسة كيف تستخدم منصة بضائع (GOODS) — جودز للتجارة والتوزيع — منصة واتساب للأعمال للتواصل مع المستخدمين.',
    sections: [
      {
        id: 'purpose',
        heading: '١. أغراض استخدام واتساب للأعمال',
        paragraphs: [
          'تستخدم منصة بضائع خدمة واتساب للأعمال (WhatsApp Business) للأغراض التشغيلية والخدمية التالية:',
        ],
        bullets: [
          'إرسال رموز التحقق لمرة واحدة (OTP) التي يطلبها المستخدمون للتحقق من رقم الهاتف وتأمين تسجيل الدخول والمصادقة على الحساب.',
          'تقديم خدمة العملاء والرد على استفسارات التجار والعملاء ومشكلات الطلبات والدعم الفني.',
        ],
      },
      {
        id: 'transactional-otp',
        heading: '٢. طبيعة رسائل رموز التحقق (OTP)',
        paragraphs: [
          'تُعد رسائل رموز التحقق (OTP) المرسلة عبر واتساب رسائل معاملاتية (Transactional Messages) بحتة يتم إرسالها فقط استجابةً لطلب مباشر من المستخدم أثناء تسجيل الحساب أو تسجيل الدخول.',
          'لا تُستخدم رسائل رموز التحقق كرسائل ترويجية أو إعلانية.',
        ],
      },
      {
        id: 'support-comms',
        heading: '٣. رسائل دعم العملاء والتواصل التجاري',
        paragraphs: [
          'عند تواصلك مع فريق دعم العملاء عبر واتساب أو عند طلب المساعدة بخصوص حسابك أو طلباتك، نستخدم قناتنا الرسمية للرد على استفساراتك وتقديم الدعم اللازم خلال ساعات العمل.',
          'في حال إرسال أي رسائل أخرى خارج نطاق رموز التحقق أو الرد على استفسارات الدعم، يتم ذلك فقط وفقًا لموافقة المستخدم وسياسات منصة واتساب للأعمال المعمول بها.',
        ],
      },
      {
        id: 'opt-out',
        heading: '٤. إدارة التواصل وطلب المساعدة',
        paragraphs: [
          'تتلقى رموز التحقق (OTP) فقط عند قيامك بطلب تسجيل الدخول أو التحقق من رقمك. إذا تلقيت أي رسالة غير متوقعة أو كانت لديك أي أسئلة حول رسائل واتساب الصادرة عن بضائع، يمكنك التواصل معنا فورًا:',
        ],
        bullets: [
          'البريد الإلكتروني: goodsforexchange@gmail.com',
          'الهاتف: 0512 565 100 20+',
          'الشركة: جودز للتجارة والتوزيع — مدينة نصر، القاهرة، مصر',
        ],
      },
    ],
  },
  en: {
    badge: 'Messaging Transparency',
    title: 'WhatsApp Communication Policy',
    subtitle:
      'This policy explains how GOODS (جودز للتجارة والتوزيع) uses WhatsApp Business to communicate with users on our B2B marketplace.',
    sections: [
      {
        id: 'purpose',
        heading: '1. How GOODS Uses WhatsApp Business',
        paragraphs: [
          'GOODS uses WhatsApp Business for the following purposes:',
        ],
        bullets: [
          'One-Time Passwords (OTP): Delivering verification codes requested directly by users for account verification, phone number confirmation, and authentication.',
          'Customer Support: Responding to customer inquiries, assisting with account issues, and providing order-related support.',
        ],
      },
      {
        id: 'transactional-otp',
        heading: '2. Transactional Nature of OTP Messages',
        paragraphs: [
          'OTP messages sent by GOODS via WhatsApp are strictly transactional messages triggered solely by a user’s explicit action during registration or sign-in.',
          'OTP messages are not promotional messages and do not contain marketing content.',
        ],
      },
      {
        id: 'support-comms',
        heading: '3. Customer Support & Platform Compliance',
        paragraphs: [
          'When you initiate a support conversation or request assistance regarding your account or wholesale orders, our team responds via WhatsApp Business during business hours.',
          'Any communications outside user-initiated support or requested OTP verification are governed by applicable user consent and Meta WhatsApp Business Platform policies.',
        ],
      },
      {
        id: 'contact-whatsapp',
        heading: '4. Questions or Support',
        paragraphs: [
          'If you have questions about WhatsApp messages from GOODS or wish to report an issue, please contact us:',
        ],
        bullets: [
          'Email: goodsforexchange@gmail.com',
          'Phone: +20 100 565 0512',
          'Company: جودز للتجارة والتوزيع — Nasr City, Cairo, Egypt',
        ],
      },
    ],
  },
};

export const TERMS_CONTENT: Record<Locale, PageContent> = {
  ar: {
    badge: 'الشروط والأحكام',
    title: 'شروط الخدمة',
    subtitle:
      'تنظم هذه الشروط استخدامك لمنصة بضائع (GOODS) المملوكة لشركة جودز للتجارة والتوزيع. باستخدامك للمنصة فإنك توافق على الالتزام بهذه الشروط.',
    sections: [
      {
        id: 'account-registration',
        heading: '١. تسجيل الحساب',
        paragraphs: [
          'للاستفادة من خدمات الطلب عبر منصة بضائع، يجب إنشاء حساب تجاري وتقديم معلومات دقيقة وحديثة تشمل الاسم، واسم النشاط التجاري، ورقم الهاتف، وعنوان التوصيل.',
          'يتم التحقق من رقم الهاتف عبر رمز تحقق لمرة واحدة (OTP) للحفاظ على أمان الحساب.',
        ],
      },
      {
        id: 'user-responsibilities',
        heading: '٢. مسؤوليات المستخدم',
        paragraphs: [
          'يلتزم المستخدم بما يلي عند استخدام المنصة:',
        ],
        bullets: [
          'تقديم بيانات صحيحة وكاملة عن النشاط التجاري وموقع التوصيل.',
          'الحفاظ على سرية بيانات الدخول ورموز التحقق وعدم مشاركتها مع أطراف غير مصرح لها.',
          'إخطارنا فورًا عند الاشتباه في أي استخدام غير مصرح به للحساب.',
        ],
      },
      {
        id: 'b2b-usage',
        heading: '٣. استخدام المنصة في التجارة بين الشركات (B2B)',
        paragraphs: [
          'بضائع هي منصة تجارة إلكترونية بين الشركات (B2B) مخصصة للأنشطة التجارية مثل تجار التجزئة والسوبر ماركت ومحلات البقالة والمقاهي والمطاعم.',
          'يقر المستخدم بأن استخدامه للمنصة يتم لأغراض تجارية مرتبطة بنشاطه التجاري.',
        ],
      },
      {
        id: 'suppliers-customers',
        heading: '٤. الموردون والعملاء',
        paragraphs: [
          'تعمل منصة بضائع كوسيط تقني يربط بين الموردين والعملاء التجاريين لتسهيل استكشاف المنتجات وتقديم طلبات الشراء بالجملة.',
          'يعرض الموردون منتجاتهم وأسعارهم ونطاقات التغطية والحد الأدنى للطلب وفق سياساتهم التجارية المعلنة داخل التطبيق.',
        ],
      },
      {
        id: 'products-orders',
        heading: '٥. المنتجات والطلبات',
        paragraphs: [
          'تخضع جميع الطلبات المقدمة عبر المنصة لتوفر المنتجات لدى المورد والحد الأدنى لقيمة الطلب أو عدد المنتجات المحدد من قِبل المورد.',
          'يتم تسجيل كل طلب برمز طلب وحالة متابعة (مثل قيد الانتظار، مقبول، تم التوصيل، أو ملغى) ويمكن للمورد تأكيد أو تحديث حالة الطلب وفق التوفر الفعلي.',
        ],
      },
      {
        id: 'payments',
        heading: '٦. المدفوعات',
        paragraphs: [
          'تُعرض أسعار المنتجات بالجنيه المصري (EGP) شاملةً أي عروض مفعّلة على المنتج وقت تقديم الطلب.',
          'تتم آلية السداد وطرق الدفع المقبولة وفق ما يتم تأكيده عند إتمام الطلب أو بالاتفاق المباشر مع المورد (لا تتم معالجة بطاقات ائتمان إلكترونية عبر الموقع الإلكتروني الحالي).',
        ],
      },
      {
        id: 'delivery',
        heading: '٧. التوصيل والتنفيذ',
        paragraphs: [
          'يتم توصيل الطلبات إلى العنوان المسجل في حساب العميل ضمن مناطق التغطية الجغرافية التي يخدمها المورد.',
          'تختلف مواعيد التوصيل والترتيبات اللوجستية حسب المورد والمنطقة الجغرافية، ويتم التنسيق بشأنها عند تأكيد الطلب.',
        ],
      },
      {
        id: 'cancellation-refunds',
        heading: '٨. الإلغاء والاسترجاع والاسترداد',
        paragraphs: [
          'تخضع طلبات الإلغاء أو التعديل أو الاسترجاع لحالة الطلب وما إذا كان المورد قد بدأ في تجهيزه أو شحنه، وذلك وفق السياسة التجارية المتفق عليها مع المورد.',
          'في حال وجود أي مشكلة في الطلب أو الرغبة في الإلغاء أو الاسترداد، يرجى التواصل مع دعم العملاء لتنسيق المعالجة مع المورد المعني.',
        ],
      },
      {
        id: 'prohibited-activities',
        heading: '٩. الأنشطة المحظورة',
        paragraphs: [
          'يُحظر على المستخدمين القيام بأي من الأنشطة التالية:',
        ],
        bullets: [
          'تقديم معلومات مزيفة أو انتحال صفة نشاط تجاري أو شخص آخر.',
          'تقديم طلبات وهمية أو إساءة استخدام النظام أو محاولة تعطيل المنصة تقنيًا.',
          'استخدام المنصة في أي غرض غير مشروع أو مخالف للقوانين المصرية.',
        ],
      },
      {
        id: 'account-suspension',
        heading: '١٠. تعليق أو إنهاء الحساب',
        paragraphs: [
          'تحتفظ شركة جودز للتجارة والتوزيع بالحق في تعليق أو إنهاء أي حساب يخالف شروط الخدمة هذه، أو يثبت تقديمه لبيانات مضللة، أو يسيء استخدام المنصة أو قنوات التواصل.',
        ],
      },
      {
        id: 'terms-contact',
        heading: '١١. معلومات التواصل',
        paragraphs: [
          'للاستفسارات المتعلقة بشروط الخدمة أو أي نزاع تجاري، يرجى التواصل معنا عبر:',
        ],
        bullets: [
          'الشركة: جودز للتجارة والتوزيع (GOODS)',
          'البريد الإلكتروني: goodsforexchange@gmail.com',
          'الهاتف: 0512 565 100 20+',
          'العنوان: مدينة نصر، القاهرة، مصر',
        ],
      },
    ],
  },
  en: {
    badge: 'Legal Terms',
    title: 'Terms of Service',
    subtitle:
      'These Terms of Service govern your access to and use of the GOODS B2B marketplace operated by جودز للتجارة والتوزيع. By using our platform, you agree to these terms.',
    sections: [
      {
        id: 'account-registration',
        heading: '1. Account Registration',
        paragraphs: [
          'To place wholesale orders on GOODS, you must register a business account and provide accurate, up-to-date information including your name, business name, phone number, and delivery address.',
          'Phone numbers are verified via a one-time password (OTP) to protect account security.',
        ],
      },
      {
        id: 'user-responsibilities',
        heading: '2. User Responsibilities',
        paragraphs: [
          'By using GOODS, you agree to:',
        ],
        bullets: [
          'Provide truthful and accurate business and delivery information.',
          'Keep your account credentials and OTP verification codes confidential.',
          'Notify us promptly if you suspect unauthorized access to your account.',
        ],
      },
      {
        id: 'b2b-usage',
        heading: '3. Business-to-Business (B2B) Marketplace Usage',
        paragraphs: [
          'GOODS is a B2B e-commerce marketplace designed for commercial entities, including retailers, supermarkets, grocery stores, cafés, and restaurants.',
          'You represent that you are using the platform for legitimate commercial purchasing or supply activities.',
        ],
      },
      {
        id: 'suppliers-customers',
        heading: '4. Suppliers and Customers',
        paragraphs: [
          'GOODS acts as a marketplace platform connecting wholesale suppliers with business buyers to simplify product discovery and ordering.',
          'Suppliers manage their product listings, pricing, coverage areas, and minimum order requirements within the platform.',
        ],
      },
      {
        id: 'products-orders',
        heading: '5. Products and Orders',
        paragraphs: [
          'All orders are subject to product availability with the fulfilling supplier and any applicable minimum order value or item count requirements.',
          'Each order is assigned a reference code and status (such as pending, accepted, delivered, or cancelled) as processed by the supplier.',
        ],
      },
      {
        id: 'payments',
        heading: '6. Payments',
        paragraphs: [
          'Product prices are displayed in Egyptian Pounds (EGP), reflecting any active promotional pricing at the time of order submission.',
          'Accepted payment methods and settlement terms are confirmed during order placement or directly with the fulfilling supplier. This website does not currently process online credit card payments.',
        ],
      },
      {
        id: 'delivery',
        heading: '7. Delivery and Fulfillment',
        paragraphs: [
          'Orders are delivered to the address registered on your account within the fulfilling supplier’s designated coverage areas.',
          'Delivery schedules and logistics depend on the supplier and delivery location and are coordinated upon order confirmation.',
        ],
      },
      {
        id: 'cancellation-refunds',
        heading: '8. Cancellation and Refunds',
        paragraphs: [
          'Order cancellation, modification, return, and refund eligibility depend on the order’s processing status and the fulfilling supplier’s commercial policies.',
          'If you need to cancel an order or resolve a delivery or refund issue, please contact customer support so we can assist with the supplier.',
        ],
      },
      {
        id: 'prohibited-activities',
        heading: '9. Prohibited Activities',
        paragraphs: [
          'Users must not:',
        ],
        bullets: [
          'Submit false information or impersonate another business or individual.',
          'Place fraudulent orders, abuse platform features, or attempt to disrupt service operations.',
          'Use the marketplace for any unlawful purpose under Egyptian law.',
        ],
      },
      {
        id: 'account-suspension',
        heading: '10. Account Suspension',
        paragraphs: [
          'جودز للتجارة والتوزيع reserves the right to suspend or terminate accounts that violate these Terms of Service, provide misleading information, or misuse the platform or communication channels.',
        ],
      },
      {
        id: 'terms-contact',
        heading: '11. Contact Information',
        paragraphs: [
          'For questions regarding these Terms of Service, please contact us:',
        ],
        bullets: [
          'Company: جودز للتجارة والتوزيع (GOODS)',
          'Email: goodsforexchange@gmail.com',
          'Phone: +20 100 565 0512',
          'Address: Nasr City, Cairo, Egypt',
        ],
      },
    ],
  },
};

export const CONTACT_CONTENT = {
  ar: {
    badge: 'الدعم والتواصل',
    title: 'تواصل معنا',
    subtitle:
      'يسعد فريق جودز للتجارة والتوزيع (GOODS) بالرد على استفساراتكم وطلبات الدعم الخاصة بالتجار والموردين خلال ساعات العمل.',
    cards: [
      {
        label: 'الشركة',
        value: 'جودز للتجارة والتوزيع (GOODS)',
        note: 'شركة مصرية مسجلة — منصة تجارة إلكترونية B2B',
      },
      {
        label: 'البريد الإلكتروني',
        value: 'goodsforexchange@gmail.com',
        href: 'mailto:goodsforexchange@gmail.com',
        note: 'للاستفسارات التجارية والخصوصية والدعم',
      },
      {
        label: 'رقم الهاتف',
        value: '+20 100 565 0512',
        href: 'tel:+201005650512',
        note: 'متاح خلال ساعات العمل الرسمية',
        ltr: true,
      },
      {
        label: 'المقر',
        value: 'مدينة نصر، القاهرة، مصر',
        note: 'جمهورية مصر العربية',
      },
    ],
    supportTitle: 'ساعات عمل دعم العملاء',
    supportBody:
      'فريق دعم العملاء متاح للرد على استفساراتكم ومساعدتكم في الحسابات والطلبات خلال ساعات العمل الرسمية عبر الهاتف أو البريد الإلكتروني أو واتساب.',
    whatsappCta: 'تواصل عبر واتساب للأعمال',
    emailCta: 'أرسل بريدًا إلكترونيًا',
  },
  en: {
    badge: 'Support & Inquiries',
    title: 'Contact Us',
    subtitle:
      'The جودز للتجارة والتوزيع (GOODS) team is here to assist retailers, supermarkets, cafés, restaurants, and suppliers during business hours.',
    cards: [
      {
        label: 'Company',
        value: 'جودز للتجارة والتوزيع (GOODS)',
        note: 'Registered Egyptian Company — B2B E-commerce Marketplace',
      },
      {
        label: 'Email',
        value: 'goodsforexchange@gmail.com',
        href: 'mailto:goodsforexchange@gmail.com',
        note: 'For business, privacy, and support inquiries',
      },
      {
        label: 'Phone',
        value: '+20 100 565 0512',
        href: 'tel:+201005650512',
        note: 'Available during business hours',
        ltr: true,
      },
      {
        label: 'Location',
        value: 'Nasr City, Cairo, Egypt',
        note: 'Arab Republic of Egypt',
      },
    ],
    supportTitle: 'Customer Support Availability',
    supportBody:
      'Our customer support team is available during business hours to assist with account verification, order inquiries, and general marketplace support via phone, email, or WhatsApp.',
    whatsappCta: 'Contact via WhatsApp Business',
    emailCta: 'Send an Email',
  },
} as const;

