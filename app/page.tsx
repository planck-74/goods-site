import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'بضائع GOODS — تطبيق الجملة الأذكى في مصر',
  description:
    'بضائع منصة B2B لأصحاب المحلات والمطاعم والكافيهات والسوبر ماركت — اطلب بضائعك بالجملة بأسعار مباشرة من الموردين. متاح على App Store وGoogle Play.',
  keywords: ['تطبيق بضائع', 'بيع بالجملة', 'تجارة الجملة', 'توزيع مواد غذائية', 'goods app', 'B2B مصر'],
  openGraph: {
    title: 'بضائع GOODS — تطبيق الجملة الأذكى في مصر',
    description: 'اشتري بالجملة بسهولة — أسعار مباشرة من الموردين لمحلك أو مشروعك في مصر.',
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'تطبيق بضائع GOODS' }],
    locale: 'ar_EG',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'بضائع GOODS — تطبيق الجملة الأذكى في مصر',
    description: 'اشتري بالجملة بسهولة — أسعار مباشرة من الموردين لمحلك أو مشروعك في مصر.',
    images: ['/opengraph-image'],
  },
  alternates: { canonical: 'https://www.goodseg.com' },
};

const APP_STORE_URL = 'https://apps.apple.com/app/id6763575394';
const GOOGLE_PLAY_URL = 'https://play.google.com/store/apps/details?id=com.planck.goodsclient';
const WHATSAPP_URL = 'https://wa.me/201005650512';

/* ─── Download Buttons ─── */
function DownloadButtons({ dark = false }: { dark?: boolean }) {
  return (
    <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
      <a
        href={APP_STORE_URL}
        target="_blank"
        rel="noopener noreferrer"
        id="download-appstore"
        className="inline-flex items-center gap-3 rounded-2xl font-bold transition-all px-6 py-4 bg-white text-black hover:bg-neutral-100 hover:-translate-y-1 hover:shadow-xl hover:shadow-white/20 shadow-lg focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-2"
      >
        <Image src="/apple-logo.png" alt="App Store Logo" width={28} height={28} className="w-7 h-7 object-contain flex-shrink-0" />
        <span>
          <span className="block text-[10px] uppercase tracking-widest text-neutral-500 leading-none mb-0.5">تحميل من</span>
          <span className="block font-extrabold leading-none">App Store</span>
        </span>
      </a>

      <a
        href={GOOGLE_PLAY_URL}
        target="_blank"
        rel="noopener noreferrer"
        id="download-googleplay"
        className={`inline-flex items-center gap-3 rounded-2xl font-bold transition-all px-6 py-4 shadow-lg hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-2 ${
          dark
            ? 'bg-neutral-900 text-white border border-white/10 hover:bg-neutral-800 hover:shadow-xl'
            : 'bg-white/10 border border-white/20 text-white hover:bg-white/20 hover:shadow-xl hover:shadow-white/10 backdrop-blur-sm'
        }`}
      >
        <Image src="/google-play.png" alt="Google Play Logo" width={28} height={28} className="w-7 h-7 object-contain flex-shrink-0" />
        <span>
          <span className="block text-[10px] uppercase tracking-widest text-white/60 leading-none mb-0.5">تحميل من</span>
          <span className="block font-extrabold leading-none">Google Play</span>
        </span>
      </a>
    </div>
  );
}

/* ─── SVG icons for feature cards ─── */
const FeatureIcons = {
  catalog: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 text-brand-red-light" aria-hidden="true">
      <rect x="2" y="3" width="7" height="7" rx="1"/><rect x="15" y="3" width="7" height="7" rx="1"/>
      <rect x="2" y="14" width="7" height="7" rx="1"/><rect x="15" y="14" width="7" height="7" rx="1"/>
    </svg>
  ),
  price: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 text-brand-red-light" aria-hidden="true">
      <circle cx="12" cy="12" r="10"/><path d="M12 6v12M9 9h4.5a2.5 2.5 0 010 5H9a2.5 2.5 0 010-5z"/>
    </svg>
  ),
  delivery: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 text-brand-red-light" aria-hidden="true">
      <rect x="1" y="3" width="15" height="13" rx="1"/><path d="M16 8h4l3 5v3h-7V8zM5.5 21a1.5 1.5 0 100-3 1.5 1.5 0 000 3zM18.5 21a1.5 1.5 0 100-3 1.5 1.5 0 000 3z"/>
    </svg>
  ),
  mobile: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 text-brand-red-light" aria-hidden="true">
      <rect x="5" y="2" width="14" height="20" rx="2"/><path d="M12 18h.01"/>
    </svg>
  ),
};

const features = [
  {
    iconKey: 'catalog' as const,
    title: 'كتالوج كامل بالجملة',
    desc: 'تصفح منتجات من موردين موثوقين — مواد غذائية، تموينية، ومنتجات يومية بأسعار الجملة مباشرة.',
  },
  {
    iconKey: 'price' as const,
    title: 'أسعار مباشرة من المورد',
    // Goods is a marketplace — prices come from suppliers, no hidden costs added by Goods
    desc: 'أسعار الجملة مباشرة من الموردين بدون رسوم مخفية — قارن واختار الأنسب لمشروعك.',
  },
  {
    iconKey: 'delivery' as const,
    title: 'توصيل من المورد لبابك',
    // Delivery is fulfilled by suppliers, not Goods directly
    desc: 'اطلب وانت في المحل أو البيت — المورد يوصل طلبك في أسرع وقت ممكن لمنطقتك.',
  },
  {
    iconKey: 'mobile' as const,
    title: 'تجربة سهلة وبسيطة',
    desc: 'واجهة عربية بسيطة مصممة للتاجر المصري — اطلب بنقرات قليلة وتابع حالة طلبك.',
  },
];

const steps = [
  { num: '١', title: 'حمل التطبيق', desc: 'متاح مجانًا على App Store وGoogle Play' },
  { num: '٢', title: 'تصفح واختار', desc: 'ابحث عن المنتجات اللي محتاجها وأضفها للعربة' },
  {
    num: '٣',
    title: 'استلم طلبك',
    // TODO(owner): Confirm accepted payment methods before adding payment copy
    desc: 'أكد طلبك وانتظر التوصيل على بابك مباشرة من المورد',
  },
];

// TODO(owner): Confirm "+5 محافظة" and "+10K طلب مكتمل" figures before going live.
// "٢٤/٧" support claim removed — replaced with accurate "خلال ساعات العمل".
const stats = [
  { value: '+5', label: 'محافظة' },
  { value: '+10K', label: 'طلب مكتمل' },
  { value: 'متاح', label: 'دعم خلال ساعات العمل' },
];

// FAQ — factual, no invented data
const faqs = [
  {
    q: 'من يستفيد من تطبيق بضائع؟',
    a: 'بضائع مخصص لأصحاب المحلات، السوبر ماركت، المطاعم، والكافيهات اللي بيشتروا بضائع بالجملة. التطبيق يربطك مباشرة بالموردين.',
  },
  {
    q: 'إيه المنتجات المتاحة على بضائع؟',
    a: 'المواد الغذائية، المشروبات، المنتجات التموينية، والمنتجات اليومية — من موردين متنوعين.',
  },
  {
    q: 'إزاي بيتم التوصيل؟',
    a: 'بعد تأكيد الطلب، المورد المسؤول عن توصيل طلبك. ساعات وشروط التوصيل بتتحدد حسب كل مورد.',
  },
  {
    q: 'إيه خطوات إنشاء حساب؟',
    a: 'حمل التطبيق، أدخل رقم موبايلك، واستقبل كود التحقق (OTP) عبر واتساب أو SMS لتفعيل حسابك.',
  },
  {
    q: 'هل بضائع بيبعت رسائل إعلانية على واتساب؟',
    a: 'بضائع بيبعت كود التحقق (OTP) عبر واتساب كرسالة تشغيلية بس بناءً على طلبك. للاستفسار عن سياسة واتساب، راجع صفحة سياسة واتساب.',
  },
];

export default function HomePage() {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    'mainEntity': faqs.map((faq) => ({
      '@type': 'Question',
      'name': faq.q,
      'acceptedAnswer': {
        '@type': 'Answer',
        'text': faq.a,
      },
    })),
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#0d0d0d]" dir="rtl">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* ══ SKIP LINK ══ */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:right-4 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-brand-red focus:text-white focus:font-bold focus:shadow-lg"
      >
        تخطى للمحتوى الرئيسي
      </a>

      {/* ══ HOMEPAGE NAV ══ */}
      <nav
        aria-label="التنقل الرئيسي"
        className="fixed top-0 right-0 left-0 z-40 flex items-center justify-between gap-4 px-4 py-3 border-b border-white/5"
        style={{ background: 'rgba(13,13,13,0.85)', backdropFilter: 'blur(12px)' }}
      >
        {/* Logo */}
        <span className="text-xl font-black text-white select-none">
          بضائع<span className="text-brand-lime">.</span>
        </span>

        {/* Nav links — hidden on small screens */}
        <div className="hidden sm:flex items-center gap-5 text-sm text-white/60 font-medium">
          <a href="#features" className="hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-brand-red focus-visible:outline-offset-2 rounded">المميزات</a>
          <a href="#how-it-works" className="hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-brand-red focus-visible:outline-offset-2 rounded">كيف يعمل؟</a>
          <a href="#join-supplier" className="hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-brand-red focus-visible:outline-offset-2 rounded">انضم كمورد</a>
          <a href="#faq" className="hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-brand-red focus-visible:outline-offset-2 rounded">أسئلة شائعة</a>
        </div>

        {/* CTA */}
        <a
          href="#download"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-brand-red text-white text-sm font-bold hover:bg-brand-red-dark transition-colors shadow-lg shadow-brand-red/30 focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-2"
        >
          حمل التطبيق
        </a>
      </nav>

      {/* ══ HERO ══ */}
      <section
        id="main-content"
        className="hero-gradient hero-mesh relative min-h-screen flex flex-col items-center justify-center px-4 pt-32 pb-20 overflow-hidden"
        aria-label="قسم الترحيب والتحميل"
      >
        {/* Decorative blur orbs */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 -right-32 w-96 h-96 rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(190,30,19,0.25) 0%, transparent 70%)' }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-20 -left-20 w-72 h-72 rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(118,217,45,0.08) 0%, transparent 70%)' }}
        />

        {/* Badge */}
        <div className="animate-fade-in mb-8">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-brand-red/40 bg-brand-red/10 text-brand-red-light text-sm font-bold">
            <span className="inline-block w-2 h-2 rounded-full bg-brand-lime animate-pulse" aria-hidden="true" />
            متاح الآن على iOS &amp; Android
          </span>
        </div>

        {/* App Logo */}
        <div className="animate-scale-up mb-6">
          <div className="w-24 h-24 relative rounded-3xl overflow-hidden shadow-2xl animate-pulse-glow mx-auto border border-white/10">
            <Image
              src="/app_icon.png"
              alt="شعار تطبيق بضائع"
              fill
              sizes="96px"
              className="object-cover"
              priority
            />
          </div>
        </div>

        {/* Headline */}
        <h1 className="animate-slide-up text-center text-4xl sm:text-5xl md:text-6xl font-black text-white leading-tight max-w-2xl mx-auto mb-3">
          اطلب بضاعتك دلوقتي
          <span
            className="block"
            style={{
              background: 'linear-gradient(90deg, #BE1E13 0%, #e5483d 50%, #DAA520 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            أسرع أسهل أوفر
          </span>
        </h1>

        {/* Audience targeting */}
        <p
          className="animate-slide-up text-center text-brand-lime/80 text-sm font-bold mb-4 tracking-wide"
          style={{ animationDelay: '0.05s' }}
        >
          لأصحاب المحلات · المطاعم · الكافيهات · السوبر ماركت
        </p>

        {/* Sub-headline */}
        <p
          className="animate-slide-up text-center text-white/60 text-lg max-w-xl mx-auto mb-10 leading-relaxed"
          style={{ animationDelay: '0.1s' }}
        >
          اطلب منتجاتك دلوقتي من على بضائع — بأسعار تنافسية مباشرة من الموردين لمحلك أو مشروعك.
        </p>

        {/* CTA Buttons */}
        <div className="animate-slide-up mb-16" style={{ animationDelay: '0.2s' }}>
          <DownloadButtons />
        </div>

        {/* Real App Screens Showcase */}
        <div className="relative w-full max-w-6xl mx-auto my-12">
          {/* Ambient Glow */}
          <div
            aria-hidden="true"
            className="absolute inset-0 scale-95 blur-3xl rounded-full opacity-50 pointer-events-none"
            style={{ background: 'radial-gradient(ellipse, rgba(190,30,19,0.35) 0%, transparent 70%)' }}
          />

          {/* Desktop & Tablet Mockup Grid */}
          <div className="relative z-10 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 px-2">
            {/* Screen 1 */}
            <div className="flex flex-col items-center group">
              <div className="relative w-full aspect-[9/19.5] rounded-[2.5rem] border-[6px] border-neutral-800 bg-neutral-900 shadow-2xl overflow-hidden group-hover:-translate-y-2 transition-transform duration-300">
                <Image
                  src="/screen-home.jpg"
                  alt="شاشة التجار والموردين في تطبيق بضائع"
                  fill
                  sizes="(max-width: 640px) 45vw, (max-width: 1024px) 22vw, 240px"
                  className="object-cover"
                  priority
                />
              </div>
              <span className="mt-3 text-xs font-bold text-white/70 group-hover:text-brand-red-light transition-colors">اختيار المورد المناسب</span>
            </div>

            {/* Screen 2 */}
            <div className="flex flex-col items-center group md:mt-6">
              <div className="relative w-full aspect-[9/19.5] rounded-[2.5rem] border-[6px] border-neutral-800 bg-neutral-900 shadow-2xl overflow-hidden group-hover:-translate-y-2 transition-transform duration-300">
                <Image
                  src="/screen-products.jpg"
                  alt="شاشة تصفح المنتجات والأسعار في تطبيق بضائع"
                  fill
                  sizes="(max-width: 640px) 45vw, (max-width: 1024px) 22vw, 240px"
                  className="object-cover"
                />
              </div>
              <span className="mt-3 text-xs font-bold text-white/70 group-hover:text-brand-red-light transition-colors">كتالوج المنتجات والترند</span>
            </div>

            {/* Screen 3 */}
            <div className="flex flex-col items-center group">
              <div className="relative w-full aspect-[9/19.5] rounded-[2.5rem] border-[6px] border-neutral-800 bg-neutral-900 shadow-2xl overflow-hidden group-hover:-translate-y-2 transition-transform duration-300">
                <Image
                  src="/screen-cart.jpg"
                  alt="شاشة عربة التسوق وتفاصيل الطلب في تطبيق بضائع"
                  fill
                  sizes="(max-width: 640px) 45vw, (max-width: 1024px) 22vw, 240px"
                  className="object-cover"
                />
              </div>
              <span className="mt-3 text-xs font-bold text-white/70 group-hover:text-brand-red-light transition-colors">عربة التسوق وحساب التكلفة</span>
            </div>

            {/* Screen 4 */}
            <div className="flex flex-col items-center group md:mt-6">
              <div className="relative w-full aspect-[9/19.5] rounded-[2.5rem] border-[6px] border-neutral-800 bg-neutral-900 shadow-2xl overflow-hidden group-hover:-translate-y-2 transition-transform duration-300">
                <Image
                  src="/screen-profile.jpg"
                  alt="شاشة حساب التاجر وإدارة البيانات في تطبيق بضائع"
                  fill
                  sizes="(max-width: 640px) 45vw, (max-width: 1024px) 22vw, 240px"
                  className="object-cover"
                />
              </div>
              <span className="mt-3 text-xs font-bold text-white/70 group-hover:text-brand-red-light transition-colors">إدارة الحساب والتواصل</span>
            </div>
          </div>
        </div>

        {/* Scroll hint */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/30 text-xs" aria-hidden="true">
          <span>تمرر للأسفل</span>
          <div className="w-0.5 h-8 bg-gradient-to-b from-white/30 to-transparent rounded-full" />
        </div>
      </section>

      {/* ══ FEATURES ══ */}
      <section id="features" className="bg-[#0d0d0d] py-24 px-4" aria-labelledby="features-heading">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-brand-red text-sm font-bold uppercase tracking-widest mb-3 block">لماذا بضائع؟</span>
            <h2 id="features-heading" className="text-3xl sm:text-4xl font-black text-white mb-4">كل اللي محتاجه لمشروعك</h2>
            <p className="text-white/70 max-w-md mx-auto">صممنا التطبيق بشكل خاص للتاجر المصري — سهل، سريع، وبأسعار حقيقية.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {features.map((f, i) => (
              <div key={i} className="feature-card rounded-3xl p-8 flex gap-5 items-start">
                <div
                  className="flex-shrink-0 w-14 h-14 rounded-2xl flex items-center justify-center"
                  style={{ background: 'rgba(190,30,19,0.12)', border: '1px solid rgba(190,30,19,0.2)' }}
                >
                  {FeatureIcons[f.iconKey]}
                </div>
                <div>
                  <h3 className="text-white font-black text-lg mb-2">{f.title}</h3>
                  <p className="text-white/70 text-sm leading-relaxed">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="section-divider" aria-hidden="true" />

      {/* ══ HOW IT WORKS ══ */}
      <section id="how-it-works" className="bg-[#0a0a0a] py-24 px-4" aria-labelledby="how-heading">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-brand-lime text-sm font-bold uppercase tracking-widest mb-3 block">ازاي بيشتغل؟</span>
            <h2 id="how-heading" className="text-3xl sm:text-4xl font-black text-white">٣ خطوات بس وتطلب بضائعك</h2>
          </div>

          <div className="relative flex flex-col md:flex-row gap-8 md:gap-0">
            {/* Connector line on desktop */}
            <div
              aria-hidden="true"
              className="hidden md:block absolute top-14 right-[calc(33%+2rem)] left-[calc(33%+2rem)] h-0.5"
              style={{ background: 'linear-gradient(90deg, rgba(190,30,19,0.6), rgba(118,217,45,0.4))' }}
            />

            {steps.map((step, i) => (
              <div key={i} className="flex-1 flex flex-col items-center text-center px-4">
                <div
                  className="w-28 h-28 rounded-full flex items-center justify-center text-4xl font-black text-white mb-6 shadow-xl shadow-brand-red/20 relative z-10"
                  style={{
                    background: i === 1
                      ? 'linear-gradient(135deg, #BE1E13 0%, #9c180f 100%)'
                      : 'rgba(190,30,19,0.12)',
                    border: '2px solid rgba(190,30,19,0.4)',
                  }}
                >
                  {step.num}
                </div>
                <h3 className="text-white font-black text-xl mb-2">{step.title}</h3>
                <p className="text-white/70 text-sm leading-relaxed max-w-[200px]">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="section-divider" aria-hidden="true" />

      {/* ══ STATS ══ */}
      <section id="stats" className="bg-[#0d0d0d] py-20 px-4" aria-labelledby="stats-heading">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-14">
            <h2 id="stats-heading" className="text-3xl sm:text-4xl font-black text-white mb-3">أرقام بتتكلم عن نفسها</h2>
            <p className="text-white/70 text-sm">تطبيق بضائع يخدم التجار في كل مكان</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {stats.map((s, i) => (
              <div key={i} className="stat-card p-6 text-center">
                <div
                  className="text-4xl sm:text-5xl font-black mb-2"
                  style={{
                    background: 'linear-gradient(135deg, #e5483d 0%, #DAA520 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  {s.value}
                </div>
                <div className="text-white/60 text-sm font-medium">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="section-divider" aria-hidden="true" />

      {/* ══ JOIN AS SUPPLIER ══ */}
      <section
        id="join-supplier"
        className="bg-[#0a0a0a] py-24 px-4"
        aria-labelledby="supplier-heading"
      >
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-brand-lime text-sm font-bold uppercase tracking-widest mb-3 block">للموردين</span>
            <h2 id="supplier-heading" className="text-3xl sm:text-4xl font-black text-white mb-4">
              انضم كمورد على بضائع
            </h2>
            <p className="text-white/70 max-w-lg mx-auto leading-relaxed">
              وسّع قاعدة عملاءك وابيع لمئات التجار والمحلات في كل مكان — بدون تعقيد.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
            {[
              {
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 text-brand-lime" aria-hidden="true">
                    <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/>
                    <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/>
                  </svg>
                ),
                title: 'وصول لتجار حقيقيين',
                desc: 'تواصل مباشر مع أصحاب المحلات والمطاعم والكافيهات في مناطق متعددة.',
              },
              {
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 text-brand-lime" aria-hidden="true">
                    <rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>
                  </svg>
                ),
                title: 'عرض منتجاتك بسهولة',
                desc: 'أدر كتالوج منتجاتك وأسعارك من التطبيق بشكل بسيط وسريع.',
              },
              {
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 text-brand-lime" aria-hidden="true">
                    <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
                  </svg>
                ),
                title: 'تابع طلباتك',
                desc: 'استقبل الطلبات وتابع حالة التوصيل من لوحة تحكم واضحة.',
              },
            ].map((b, i) => (
              <div key={i} className="feature-card rounded-3xl p-6 flex flex-col items-center text-center gap-4">
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0"
                  style={{ background: 'rgba(118,217,45,0.1)', border: '1px solid rgba(118,217,45,0.2)' }}
                >
                  {b.icon}
                </div>
                <div>
                  <h3 className="text-white font-black text-base mb-1">{b.title}</h3>
                  <p className="text-white/70 text-sm leading-relaxed">{b.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Supplier CTA */}
          <div className="text-center">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl font-bold text-white transition-all hover:-translate-y-1 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-2"
              style={{ background: 'linear-gradient(135deg, #25D366 0%, #128C7E 100%)', boxShadow: '0 4px 24px rgba(37,211,102,0.3)' }}
            >
              {/* WhatsApp Icon */}
              <svg viewBox="0 0 32 32" fill="currentColor" className="w-6 h-6 flex-shrink-0" aria-hidden="true">
                <path d="M16 2C8.28 2 2 8.28 2 16c0 2.46.67 4.84 1.95 6.93L2 30l7.27-1.9C11.26 29.37 13.6 30 16 30c7.72 0 14-6.28 14-14S23.72 2 16 2zm7.47 20.07c-.31.87-1.82 1.66-2.5 1.77-.68.11-1.54.16-2.48-.16a22.6 22.6 0 01-2.25-.83C13.08 21.6 10.9 19 10.33 18.24c-.57-.76-1.1-1.93-1.1-3.11 0-1.18.62-1.76.84-2 .22-.24.48-.3.64-.3h.46c.15 0 .35-.05.54.42.2.47.68 1.66.74 1.78.06.12.1.26.02.42-.08.16-.12.26-.24.4-.12.14-.25.31-.36.42-.12.11-.24.23-.1.46.14.23.62 1.02 1.33 1.65.91.81 1.68 1.06 1.91 1.18.23.12.36.1.5-.06.14-.16.6-.7.76-.94.16-.24.32-.2.54-.12.22.08 1.4.66 1.64.78.24.12.4.18.46.28.06.1.06.58-.25 1.45z"/>
              </svg>
              تواصل معنا عبر واتساب للانضمام كمورد
            </a>
            {/* TODO(owner): Add direct supplier app link when supplier app is public */}
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="section-divider" aria-hidden="true" />

      {/* ══ FAQ ══ */}
      <section id="faq" className="bg-[#0d0d0d] py-24 px-4" aria-labelledby="faq-heading">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-brand-red text-sm font-bold uppercase tracking-widest mb-3 block">أسئلة شائعة</span>
            <h2 id="faq-heading" className="text-3xl sm:text-4xl font-black text-white">عندك سؤال؟</h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <details
                key={i}
                className="feature-card rounded-2xl p-6 group"
              >
                <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-bold text-white text-base focus-visible:outline-2 focus-visible:outline-brand-red focus-visible:outline-offset-2 rounded">
                  <span>{faq.q}</span>
                  <span
                    aria-hidden="true"
                    className="flex-shrink-0 w-6 h-6 rounded-full border border-white/20 flex items-center justify-center text-white/50 group-open:rotate-45 transition-transform duration-200"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-4 text-white/60 text-sm leading-relaxed">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ══ FINAL CTA ══ */}
      <section
        id="download"
        className="relative py-28 px-4 overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #1a0604 0%, #0d0d0d 100%)' }}
        aria-labelledby="cta-heading"
      >
        {/* Glow */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div
            className="w-[600px] h-[300px] rounded-full blur-3xl opacity-30"
            style={{ background: 'radial-gradient(ellipse, #BE1E13 0%, transparent 70%)' }}
          />
        </div>

        <div className="relative max-w-xl mx-auto text-center">
          <div className="w-20 h-20 relative rounded-3xl overflow-hidden mx-auto mb-6 shadow-2xl animate-pulse-glow border border-white/10">
            <Image
              src="/app_icon.png"
              alt="شعار تطبيق بضائع"
              fill
              sizes="80px"
              className="object-cover"
            />
          </div>

          <h2 id="cta-heading" className="text-3xl sm:text-4xl font-black text-white mb-4 leading-tight">
            ابدأ اطلب بالجملة{' '}
            <span style={{ color: '#e5483d' }}>دلوقتي</span>
          </h2>
          <p className="text-white/70 mb-10 leading-relaxed">
            {/* TODO(owner): Replace with verified stat when available */}
            حمل التطبيق وابدأ تطلب بضاعتك بالجملة بأسعار مباشرة من الموردين
          </p>

          <DownloadButtons />

          {/* Desktop smart download link */}
          <div className="hidden md:flex justify-center mt-8">
            <Link
              href="/download"
              className="inline-flex items-center gap-3 px-5 py-3 rounded-2xl border border-white/15 bg-white/5 hover:bg-white/10 transition-colors text-sm text-white/80 focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-2"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-brand-lime" aria-hidden="true">
                <rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" />
                <rect x="3" y="14" width="7" height="7" /><path d="M14 14h3v3h-3zM17 17h4v4h-4zM14 20h1" />
              </svg>
              <span>صفحة التحميل الذكية (توجيه تلقائي لـ iOS وAndroid)</span>
            </Link>
          </div>

          <p className="mt-8 text-white/60 text-xs">
            التطبيق مجاني تمامًا · iOS 14+ · Android 8+
          </p>
        </div>
      </section>

      {/* ══ FOOTER ══ */}
      <footer className="bg-black py-10 px-4 border-t border-white/5">
        <div className="max-w-5xl mx-auto space-y-6">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <span className="text-2xl font-black text-white block mb-1">
                بضائع<span className="text-brand-lime">.</span>
              </span>
              <p className="text-white/70 text-xs leading-relaxed">
                جودز للتجارة والتوزيع (GOODS) · شركة مصرية مسجلة · مدينة نصر، القاهرة، مصر
              </p>
              <p className="text-white/70 text-xs mt-1 flex flex-wrap gap-x-3 gap-y-1">
                <a href="mailto:goodsforexchange@gmail.com" className="hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-brand-red focus-visible:outline-offset-2 rounded">
                  goodsforexchange@gmail.com
                </a>
                <span aria-hidden="true">·</span>
                <a href="tel:+201005650512" className="hover:text-white transition-colors font-mono focus-visible:outline-2 focus-visible:outline-brand-red focus-visible:outline-offset-2 rounded">
                  <bdi dir="ltr">+20 100 565 0512</bdi>
                </a>
              </p>
            </div>

            <nav aria-label="روابط الشركة والسياسات" className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-white/60">
              <Link href="/about" className="hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-brand-red focus-visible:outline-offset-2 rounded">
                من نحن (About Us)
              </Link>
              <Link href="/contact" className="hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-brand-red focus-visible:outline-offset-2 rounded">
                تواصل معنا (Contact)
              </Link>
              <Link href="/privacy-policy" className="hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-brand-red focus-visible:outline-offset-2 rounded">
                سياسة الخصوصية (Privacy)
              </Link>
              <Link href="/terms" className="hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-brand-red focus-visible:outline-offset-2 rounded">
                شروط الخدمة (Terms)
              </Link>
              <Link href="/whatsapp-policy" className="hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-brand-red focus-visible:outline-offset-2 rounded">
                سياسة واتساب (WhatsApp)
              </Link>
              <Link href="/delete-account" className="hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-brand-red focus-visible:outline-offset-2 rounded">
                حذف الحساب (Delete Account)
              </Link>
            </nav>
          </div>

          <div className="border-t border-white/5 pt-5 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-white/60 text-xs">
              © {new Date().getFullYear()} جودز للتجارة والتوزيع (GOODS) · جميع الحقوق محفوظة
            </p>
            <div className="flex gap-6 text-white/70 text-xs">
              <a href={APP_STORE_URL} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-brand-red focus-visible:outline-offset-2 rounded">App Store</a>
              <a href={GOOGLE_PLAY_URL} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-brand-red focus-visible:outline-offset-2 rounded">Google Play</a>
            </div>
          </div>
        </div>
      </footer>

      {/* ══ WHATSAPP FLOAT BUTTON ══ */}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="تواصل معنا عبر واتساب"
        className="fixed bottom-6 left-6 z-50 w-14 h-14 rounded-full flex items-center justify-center shadow-2xl transition-transform hover:scale-110 focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-2"
        style={{ background: 'linear-gradient(135deg, #25D366 0%, #128C7E 100%)', boxShadow: '0 4px 20px rgba(37,211,102,0.4)' }}
      >
        <svg viewBox="0 0 32 32" fill="white" className="w-7 h-7" aria-hidden="true">
          <path d="M16 2C8.28 2 2 8.28 2 16c0 2.46.67 4.84 1.95 6.93L2 30l7.27-1.9C11.26 29.37 13.6 30 16 30c7.72 0 14-6.28 14-14S23.72 2 16 2zm7.47 20.07c-.31.87-1.82 1.66-2.5 1.77-.68.11-1.54.16-2.48-.16a22.6 22.6 0 01-2.25-.83C13.08 21.6 10.9 19 10.33 18.24c-.57-.76-1.1-1.93-1.1-3.11 0-1.18.62-1.76.84-2 .22-.24.48-.3.64-.3h.46c.15 0 .35-.05.54.42.2.47.68 1.66.74 1.78.06.12.1.26.02.42-.08.16-.12.26-.24.4-.12.14-.25.31-.36.42-.12.11-.24.23-.1.46.14.23.62 1.02 1.33 1.65.91.81 1.68 1.06 1.91 1.18.23.12.36.1.5-.06.14-.16.6-.7.76-.94.16-.24.32-.2.54-.12.22.08 1.4.66 1.64.78.24.12.4.18.46.28.06.1.06.58-.25 1.45z"/>
        </svg>
      </a>

    </div>
  );
}
