import React from 'react';
import { getSupplier } from '../lib/tenant/supplier';
import { Button } from '../components/ui/Button';

export default async function Home() {
  const supplier = await getSupplier();

  return (
    <div className="relative min-h-[80vh] flex flex-col justify-center overflow-hidden bg-neutral-50/50 dark:bg-neutral-950/50">
      {/* Decorative gradient blur elements */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-1/4 right-1/4 w-80 h-80 sm:w-96 sm:h-96 bg-brand-red/10 dark:bg-brand-red/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-1/4 w-80 h-80 sm:w-96 sm:h-96 bg-brand-lime/10 dark:bg-brand-lime/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 flex flex-col items-center text-center">
        
        {/* Supplier Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-red/5 border border-brand-red/10 text-brand-red text-xs font-bold mb-8 animate-fade-in">
          <span className="w-2 h-2 rounded-full bg-brand-red animate-pulse" />
          مرحبًا بكم في {supplier.businessName}
        </div>

        {/* Hero Headline */}
        <h1 className="text-4xl sm:text-6xl font-black text-foreground tracking-tight max-w-4xl leading-tight sm:leading-none mb-6">
          طلب بضائع الجملة أصبح <span className="text-brand-red">أسهل</span> و<span className="text-brand-lime">أسرع</span>
        </h1>
        
        {/* Sub-headline */}
        <p className="text-lg sm:text-xl text-neutral-500 max-w-2xl leading-relaxed mb-10">
          تسوّق الآن مباشرة من {supplier.businessName}، شريكك الموثوق في {supplier.category}. نوفر منتجاتك المفضلة بأسعار الجملة التنافسية وبأقل حد أدنى للطلب.
        </p>

        {/* Search / CTA Card */}
        <div className="w-full max-w-2xl bg-card border border-border shadow-xl rounded-2xl p-4 sm:p-6 mb-12 animate-slide-up">
          <form action="/search" method="GET" className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <input
                type="text"
                name="q"
                placeholder="ابحث عن المواد الغذائية، المنظفات، أو الماركات..."
                className="w-full bg-neutral-50 dark:bg-neutral-900 border border-border focus:border-brand-red focus:ring-1 focus:ring-brand-red rounded-xl py-3.5 pl-4 pr-11 text-sm text-foreground placeholder-neutral-400 focus:outline-none transition-all"
              />
              <svg className="absolute right-4 top-4 w-5 h-5 text-neutral-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <Button type="submit" size="lg" className="w-full sm:w-auto">
              بحث في المنتجات
            </Button>
          </form>
        </div>

        {/* Dynamic Trust Badges Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-4xl">
          
          <div className="bg-card border border-border rounded-2xl p-4 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-10 h-10 rounded-xl bg-brand-red/5 flex items-center justify-center mx-auto mb-3">
              <svg className="w-6 h-6 text-brand-red" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-xs text-neutral-400 font-bold mb-1">الحد الأدنى للطلب</h3>
            <p className="text-sm font-black text-foreground font-mono">{supplier.orderMinimum} ج.م</p>
          </div>

          <div className="bg-card border border-border rounded-2xl p-4 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-10 h-10 rounded-xl bg-brand-lime/10 flex items-center justify-center mx-auto mb-3">
              <svg className="w-6 h-6 text-brand-lime-dark" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              </svg>
            </div>
            <h3 className="text-xs text-neutral-400 font-bold mb-1">تغطية واسعة في</h3>
            <p className="text-sm font-black text-foreground truncate">{supplier.government}</p>
          </div>

          <div className="bg-card border border-border rounded-2xl p-4 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-10 h-10 rounded-xl bg-brand-gold/10 flex items-center justify-center mx-auto mb-3">
              <svg className="w-6 h-6 text-brand-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-xs text-neutral-400 font-bold mb-1">طريقة الدفع</h3>
            <p className="text-sm font-black text-foreground">نقداً عند الاستلام</p>
          </div>

          <div className="bg-card border border-border rounded-2xl p-4 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-10 h-10 rounded-xl bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center mx-auto mb-3">
              <svg className="w-6 h-6 text-neutral-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-xs text-neutral-400 font-bold mb-1">النشاط التجاري</h3>
            <p className="text-sm font-black text-foreground truncate">{supplier.category}</p>
          </div>

        </div>

      </div>
    </div>
  );
}
