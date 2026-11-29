import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'حذف الحساب | بضائع GOODS',
  description: 'خطوات طلب حذف حسابك وبياناتك من تطبيق بضائع.',
  alternates: { canonical: 'https://www.goodseg.com/delete-account' },
  robots: { index: true, follow: true },
};

export default function DeleteAccountPage() {
  return (
    <div className="min-h-screen bg-[#0d0d0d] text-white" dir="rtl">
      {/* Skip link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:right-4 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#BE1E13] focus:text-white focus:font-bold"
      >
        تخطى للمحتوى الرئيسي
      </a>

      {/* Nav */}
      <nav
        className="border-b border-white/5 px-4 py-4"
        style={{ background: 'rgba(13,13,13,0.95)' }}
        aria-label="التنقل الرئيسي"
      >
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <Link href="/" className="text-xl font-black text-white hover:text-white/80 transition-colors">
            بضائع<span className="text-[#76D92D]">.</span>
          </Link>
          <Link href="/contact" className="text-sm text-white/60 hover:text-white transition-colors">
            تواصل معنا
          </Link>
        </div>
      </nav>

      <main id="main-content" className="max-w-3xl mx-auto px-4 py-16">
        {/* Header */}
        <div className="mb-12">
          <span className="text-[#BE1E13] text-sm font-bold uppercase tracking-widest mb-3 block">إدارة الحساب</span>
          <h1 className="text-3xl sm:text-4xl font-black mb-4">طلب حذف الحساب</h1>
          <p className="text-white/60 leading-relaxed">
            يمكنك طلب حذف حسابك وبياناتك من تطبيق بضائع في أي وقت. اقرأ الخطوات التالية بعناية قبل إرسال طلبك.
          </p>
        </div>

        {/* What gets deleted */}
        <section className="mb-10" aria-labelledby="deleted-heading">
          <h2 id="deleted-heading" className="text-xl font-black text-white mb-4">ما الذي يتم حذفه؟</h2>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6 space-y-3 text-sm text-white/70 leading-relaxed">
            <p>✓ &nbsp;بياناتك الشخصية (الاسم، رقم الهاتف)</p>
            <p>✓ &nbsp;بيانات حسابك وسجل تسجيل الدخول</p>
            <p>✓ &nbsp;معلومات العربة والسلة المحفوظة</p>
            <p>✓ &nbsp;أي صور أو مستندات رفعتها على المنصة</p>
          </div>
        </section>

        {/* What is retained */}
        <section className="mb-10" aria-labelledby="retained-heading">
          <h2 id="retained-heading" className="text-xl font-black text-white mb-4">ما الذي يتم الاحتفاظ به؟</h2>
          <div className="rounded-2xl border border-amber-500/20 bg-amber-500/5 p-6 space-y-3 text-sm text-white/70 leading-relaxed">
            <p>
              ⚠ &nbsp;سجلات الطلبات المكتملة قد يتم الاحتفاظ بها للأغراض القانونية والمحاسبية وفق متطلبات القانون المصري.
              {/* TODO(owner): Confirm exact retention period and legal basis */}
            </p>
            <p>
              ⚠ &nbsp;البيانات التي يحتاجها الموردون لإتمام طلبات جارية لن تُحذف حتى اكتمال تلك الطلبات.
            </p>
          </div>
        </section>

        {/* How to request */}
        <section className="mb-10" aria-labelledby="how-heading">
          <h2 id="how-heading" className="text-xl font-black text-white mb-4">كيفية طلب حذف الحساب</h2>
          <ol className="space-y-6 text-sm text-white/70">
            <li className="flex gap-4">
              <span
                className="flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center font-black text-white text-base"
                style={{ background: 'rgba(190,30,19,0.2)', border: '1px solid rgba(190,30,19,0.4)' }}
              >
                ١
              </span>
              <div>
                <p className="font-bold text-white mb-1">عبر البريد الإلكتروني</p>
                <p>
                  أرسل بريدًا إلكترونيًا إلى{' '}
                  <a
                    href="mailto:goodsforexchange@gmail.com?subject=طلب حذف الحساب"
                    className="text-[#BE1E13] hover:text-[#e5483d] transition-colors font-mono"
                  >
                    goodsforexchange@gmail.com
                  </a>{' '}
                  بعنوان «طلب حذف الحساب»، مع ذكر رقم هاتفك المسجل لتأكيد هويتك.
                </p>
              </div>
            </li>
            <li className="flex gap-4">
              <span
                className="flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center font-black text-white text-base"
                style={{ background: 'rgba(190,30,19,0.2)', border: '1px solid rgba(190,30,19,0.4)' }}
              >
                ٢
              </span>
              <div>
                <p className="font-bold text-white mb-1">عبر واتساب</p>
                <p>
                  تواصل معنا مباشرة على{' '}
                  <a
                    href="https://wa.me/201005650512"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#25D366] hover:underline font-mono"
                  >
                    <bdi dir="ltr">+20 100 565 0512</bdi>
                  </a>{' '}
                  واذكر رقم هاتفك المسجل في التطبيق.
                </p>
              </div>
            </li>
            <li className="flex gap-4">
              <span
                className="flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center font-black text-white text-base"
                style={{ background: 'rgba(190,30,19,0.2)', border: '1px solid rgba(190,30,19,0.4)' }}
              >
                ٣
              </span>
              <div>
                <p className="font-bold text-white mb-1">وقت الاستجابة</p>
                <p>
                  {/* TODO(owner): Confirm exact SLA for account deletion response */}
                  سيتم الرد على طلبك خلال ساعات العمل. تُنفَّذ عملية الحذف في أقرب وقت ممكن بعد التحقق من هويتك.
                </p>
              </div>
            </li>
          </ol>
        </section>

        {/* Privacy link */}
        <div className="rounded-2xl border border-white/5 bg-white/3 p-6 text-sm text-white/60 leading-relaxed">
          <p>
            لمزيد من المعلومات حول كيفية تعاملنا مع بياناتك، يرجى مراجعة{' '}
            <Link href="/privacy-policy" className="text-[#BE1E13] hover:text-[#e5483d] transition-colors font-bold">
              سياسة الخصوصية
            </Link>
            .
          </p>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/5 bg-black py-8 px-4 mt-12">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/40">
          <p>© {new Date().getFullYear()} جودز للتجارة والتوزيع (GOODS)</p>
          <nav className="flex gap-4" aria-label="روابط قانونية">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">سياسة الخصوصية</Link>
            <Link href="/terms" className="hover:text-white transition-colors">شروط الخدمة</Link>
            <Link href="/contact" className="hover:text-white transition-colors">تواصل معنا</Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}

