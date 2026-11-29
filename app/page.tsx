import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'بضائع GOODS — تطبيق الجملة الأذكى في مصر',
  description:
    'حمل تطبيق بضائع الآن واستمتع بأسعار الجملة وخدمة التوصيل السريعة لمحلك أو مشروعك. متاح على App Store وGoogle Play.',
  keywords: ['تطبيق بضائع', 'بيع بالجملة', 'تجارة الجملة', 'توزيع مواد غذائية', 'goods app'],
  openGraph: {
    title: 'بضائع GOODS — تطبيق الجملة الأذكى في مصر',
    description: 'اشتري بالجملة بسهولة من تطبيق بضائع — أسعار مباشرة من الموردين مع توصيل سريع.',
    images: [{ url: '/app-mockup.png', width: 1200, height: 630, alt: 'تطبيق بضائع' }],
    locale: 'ar_EG',
    type: 'website',
  },
};

const APP_STORE_URL = 'https://apps.apple.com/us/app/goods/id6763575394';
const GOOGLE_PLAY_URL =
  'https://play.google.com/store/apps/details?id=com.planck.goodsclient';

function DownloadButtons({ dark = false }: { dark?: boolean }) {
  return (
    <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
      <a
        href={APP_STORE_URL}
        target="_blank"
        rel="noopener noreferrer"
        id="download-appstore"
        className="inline-flex items-center gap-3 rounded-2xl font-bold transition-all px-6 py-4 bg-white text-black hover:bg-neutral-100 hover:-translate-y-1 hover:shadow-xl hover:shadow-white/20 shadow-lg"
      >
        <Image
          src="/apple-logo.png"
          alt="App Store Logo"
          width={28}
          height={28}
          className="w-7 h-7 object-contain flex-shrink-0"
        />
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
        className={`inline-flex items-center gap-3 rounded-2xl font-bold transition-all px-6 py-4 shadow-lg hover:-translate-y-1 ${dark
          ? 'bg-neutral-900 text-white border border-white/10 hover:bg-neutral-800 hover:shadow-xl'
          : 'bg-white/10 border border-white/20 text-white hover:bg-white/20 hover:shadow-xl hover:shadow-white/10 backdrop-blur-sm'
          }`}
      >
        <Image
          src="/google-play.png"
          alt="Google Play Logo"
          width={28}
          height={28}
          className="w-7 h-7 object-contain flex-shrink-0"
        />
        <span>
          <span className="block text-[10px] uppercase tracking-widest text-white/60 leading-none mb-0.5">تحميل من</span>
          <span className="block font-extrabold leading-none">Google Play</span>
        </span>
      </a>
    </div>
  );
}

const features = [
  {
    icon: '🛒',
    title: 'كتالوج كامل بالجملة',
    desc: 'تصفح آلاف المنتجات من موردين موثوقين — مواد غذائية، تموينية، ومنتجات يومية بأسعار الجملة مباشرة.',
  },
  {
    icon: '💰',
    title: 'أسعار مباشرة من المورد',
    desc: 'لا وسطاء ولا تكاليف خفية. الأسعار مباشرة من المورد لضمان أفضل هامش ربح لمشروعك.',
  },
  {
    icon: '🚚',
    title: 'توصيل سريع لبابك',
    desc: 'اطلب وانت في المحل أو البيت — نوصل الطلب في أسرع وقت ممكن لمنطقتك.',
  },
  {
    icon: '📱',
    title: 'تجربة سهلة وبسيطة',
    desc: 'واجهة عربية بسيطة مصممة للتاجر المصري — اطلب بنقرات قليلة وتابع طلبك في الوقت الفعلي.',
  },
];

const steps = [
  {
    num: '١',
    title: 'حمل التطبيق',
    desc: 'متاح مجانًا على App Store وGoogle Play',
  },
  {
    num: '٢',
    title: 'تصفح واختار',
    desc: 'ابحث عن المنتجات اللي محتاجها وأضفها للعربة',
  },
  {
    num: '٣',
    title: 'استلم طلبك',
    desc: 'ادفع بسهولة وانتظر التوصيل على بابك',
  },
];

const stats = [

  { value: '+5', label: 'محافظة' },
  { value: '+10K', label: 'طلب مكتمل' },
  { value: '٢٤/٧', label: 'دعم متواصل' },
];

export default function HomePage() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-[#0d0d0d]" dir="rtl">

      {/* ══ HERO ══ */}
      <section className="hero-gradient hero-mesh relative min-h-screen flex flex-col items-center justify-center px-4 py-20 overflow-hidden">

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
            <span className="inline-block w-2 h-2 rounded-full bg-brand-lime animate-pulse" />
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
              className="object-cover"
              priority
            />
          </div>
        </div>

        {/* Headline */}
        <h1 className="animate-slide-up text-center text-4xl sm:text-5xl md:text-6xl font-black text-white leading-tight max-w-2xl mx-auto mb-4">
          أطلب بضاعتك دلوقتى{' '}
          <span
            className="block"
            style={{
              background: 'linear-gradient(90deg, #BE1E13 0%, #e5483d 50%, #DAA520 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            أسرع أسهل أوفر          </span>
        </h1>

        {/* Sub-headline */}
        <p
          className="animate-slide-up text-center text-white/60 text-lg max-w-xl mx-auto mb-10 leading-relaxed"
          style={{ animationDelay: '0.1s' }}
        >
          اطلب منتجاتك دلوقتى من على بضائع — بأسعار تنافسية وتوصيل سريع لمحلك أو مشروعك.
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
            {/* Screen 1: Home / Suppliers */}
            <div className="flex flex-col items-center group">
              <div className="relative w-full aspect-[9/19.5] rounded-[2.5rem] border-[6px] border-neutral-800 bg-neutral-900 shadow-2xl overflow-hidden group-hover:-translate-y-2 transition-transform duration-300">
                <Image
                  src="/screen-home.jpg"
                  alt="شاشة التجار والموردين في تطبيق بضائع"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              <span className="mt-3 text-xs font-bold text-white/70 group-hover:text-brand-red-light transition-colors">
                اختيار المورد المناسب
              </span>
            </div>

            {/* Screen 2: Products & Catalog */}
            <div className="flex flex-col items-center group md:mt-6">
              <div className="relative w-full aspect-[9/19.5] rounded-[2.5rem] border-[6px] border-neutral-800 bg-neutral-900 shadow-2xl overflow-hidden group-hover:-translate-y-2 transition-transform duration-300">
                <Image
                  src="/screen-products.jpg"
                  alt="شاشة تصفح المنتجات والأسعار في تطبيق بضائع"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              <span className="mt-3 text-xs font-bold text-white/70 group-hover:text-brand-red-light transition-colors">
                كتالوج المنتجات والترند
              </span>
            </div>

            {/* Screen 3: Cart & Order calculation */}
            <div className="flex flex-col items-center group">
              <div className="relative w-full aspect-[9/19.5] rounded-[2.5rem] border-[6px] border-neutral-800 bg-neutral-900 shadow-2xl overflow-hidden group-hover:-translate-y-2 transition-transform duration-300">
                <Image
                  src="/screen-cart.jpg"
                  alt="شاشة عربة التسوق وتفاصيل الطلب في تطبيق بضائع"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              <span className="mt-3 text-xs font-bold text-white/70 group-hover:text-brand-red-light transition-colors">
                عربة التسوق وحساب التكلفة
              </span>
            </div>

            {/* Screen 4: Profile & Account */}
            <div className="flex flex-col items-center group md:mt-6">
              <div className="relative w-full aspect-[9/19.5] rounded-[2.5rem] border-[6px] border-neutral-800 bg-neutral-900 shadow-2xl overflow-hidden group-hover:-translate-y-2 transition-transform duration-300">
                <Image
                  src="/screen-profile.jpg"
                  alt="شاشة حساب التاجر وإدارة البيانات في تطبيق بضائع"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              <span className="mt-3 text-xs font-bold text-white/70 group-hover:text-brand-red-light transition-colors">
                إدارة الحساب والتواصل
              </span>
            </div>
          </div>
        </div>

        {/* Scroll hint */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/30 text-xs">
          <span>تمرر للأسفل</span>
          <div className="w-0.5 h-8 bg-gradient-to-b from-white/30 to-transparent rounded-full" />
        </div>
      </section>

      {/* ══ FEATURES ══ */}
      <section id="features" className="bg-[#0d0d0d] py-24 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-brand-red text-sm font-bold uppercase tracking-widest mb-3 block">لماذا بضائع؟</span>
            <h2 className="text-3xl sm:text-4xl font-black text-white mb-4">كل اللي محتاجه لمشروعك</h2>
            <p className="text-white/50 max-w-md mx-auto">صممنا التطبيق بشكل خاص للتاجر المصري — سهل، سريع، وبأسعار حقيقية.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {features.map((f, i) => (
              <div key={i} className="feature-card rounded-3xl p-8 flex gap-5 items-start">
                <div
                  className="flex-shrink-0 w-14 h-14 rounded-2xl flex items-center justify-center text-2xl"
                  style={{ background: 'rgba(190,30,19,0.12)', border: '1px solid rgba(190,30,19,0.2)' }}
                >
                  {f.icon}
                </div>
                <div>
                  <h3 className="text-white font-black text-lg mb-2">{f.title}</h3>
                  <p className="text-white/50 text-sm leading-relaxed">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="section-divider" />

      {/* ══ HOW IT WORKS ══ */}
      <section id="how-it-works" className="bg-[#0a0a0a] py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-brand-lime text-sm font-bold uppercase tracking-widest mb-3 block">ازاي بيشتغل؟</span>
            <h2 className="text-3xl sm:text-4xl font-black text-white">٣ خطوات بس وتطلب بضائعك</h2>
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
                <p className="text-white/50 text-sm leading-relaxed max-w-[200px]">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="section-divider" />

      {/* ══ STATS ══ */}
      <section id="stats" className="bg-[#0d0d0d] py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-black text-white mb-3">أرقام بتتكلم عن نفسها</h2>
            <p className="text-white/40 text-sm">تطبيق بضائع يخدم التجار في كل مكان</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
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

      {/* ══ FINAL CTA ══ */}
      <section
        id="download"
        className="relative py-28 px-4 overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #1a0604 0%, #0d0d0d 100%)' }}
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
              className="object-cover"
            />
          </div>

          <h2 className="text-3xl sm:text-4xl font-black text-white mb-4 leading-tight">
            ابدأ اطلب بالجملة{' '}
            <span style={{ color: '#e5483d' }}>دلوقتي</span>
          </h2>
          <p className="text-white/50 mb-10 leading-relaxed">
            انضم لآلاف العملاء اللي بيوفروا وقتهم وفلوسهم مع تطبيق بضائع
          </p>

          <DownloadButtons />

          <p className="mt-8 text-white/25 text-xs">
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
              <p className="text-white/50 text-xs leading-relaxed">
                جودز للتجارة والتوزيع (GOODS) · شركة مصرية مسجلة · مدينة نصر، القاهرة، مصر
              </p>
              <p className="text-white/40 text-xs mt-1 flex flex-wrap gap-x-3 gap-y-1">
                <a href="mailto:goodsforexchange@gmail.com" className="hover:text-white transition-colors">
                  goodsforexchange@gmail.com
                </a>
                <span aria-hidden="true">·</span>
                <a href="tel:+201005650512" dir="ltr" className="hover:text-white transition-colors font-mono">
                  +20 100 565 0512
                </a>
              </p>
            </div>

            <nav aria-label="روابط الشركة والسياسات" className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-white/60">
              <Link href="/about" className="hover:text-white transition-colors">
                من نحن (About Us)
              </Link>
              <Link href="/contact" className="hover:text-white transition-colors">
                تواصل معنا (Contact)
              </Link>
              <Link href="/privacy-policy" className="hover:text-white transition-colors">
                سياسة الخصوصية (Privacy)
              </Link>
              <Link href="/terms" className="hover:text-white transition-colors">
                شروط الخدمة (Terms)
              </Link>
              <Link href="/whatsapp-policy" className="hover:text-white transition-colors">
                سياسة واتساب (WhatsApp)
              </Link>
            </nav>
          </div>

          <div className="border-t border-white/5 pt-5 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-white/30 text-xs">
              © {new Date().getFullYear()} جودز للتجارة والتوزيع (GOODS) · جميع الحقوق محفوظة
            </p>
            <div className="flex gap-6 text-white/40 text-xs">
              <a href={APP_STORE_URL} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">App Store</a>
              <a href={GOOGLE_PLAY_URL} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Google Play</a>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}
