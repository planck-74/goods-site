import React from 'react';
import Link from 'next/link';
import { Supplier } from '../../lib/types/supplier';

interface FooterProps {
  supplier: Supplier;
}

export function Footer({ supplier }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-neutral-900 text-neutral-300 border-t border-neutral-800 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          
          {/* Supplier Info Section */}
          <div className="md:col-span-1">
            <span className="text-2xl font-black tracking-tight text-white mb-4 block">
              {supplier.businessName}
            </span>
            <p className="text-sm text-neutral-400 mb-4 leading-relaxed">
              شريككم الموثوق لتوريد {supplier.category} بالجملة. اطلب الآن واستفد من عروضنا المخصصة للتجار.
            </p>
            <div className="flex flex-col gap-2.5 text-sm">
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-brand-lime" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <a href={`tel:${supplier.phoneNumber}`} className="hover:text-brand-lime font-mono transition-colors">
                  {supplier.phoneNumber}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-brand-lime" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>{supplier.government}، {supplier.town}</span>
              </div>
            </div>
          </div>

          {/* Delivery & Coverage */}
          <div>
            <h3 className="text-white text-md font-bold mb-4">التغطية والتوصل</h3>
            <div className="flex items-center gap-2 mb-3 bg-neutral-800/50 p-3 rounded-xl border border-neutral-700/30">
              <svg className="w-6 h-6 text-brand-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <div>
                <p className="text-xs text-neutral-400">الحد الأدنى للطلب</p>
                <p className="text-sm font-black text-brand-gold font-mono">{supplier.orderMinimum} جنيه مصري</p>
              </div>
            </div>
            <p className="text-xs text-neutral-400 mb-2">مناطق التغطية النشطة:</p>
            <div className="flex flex-wrap gap-1.5">
              {supplier.coverageAreas.map((area, idx) => (
                <span key={idx} className="bg-neutral-800 text-neutral-300 text-xs px-2.5 py-1 rounded-lg">
                  {area}
                </span>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white text-md font-bold mb-4">روابط سريعة</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  الرئيسية
                </Link>
              </li>
              <li>
                <Link href="/search" className="hover:text-white transition-colors">
                  البحث عن المنتجات
                </Link>
              </li>
              <li>
                <Link href="/cart" className="hover:text-white transition-colors">
                  سلة التسوق
                </Link>
              </li>
              <li>
                <Link href="/checkout" className="hover:text-white transition-colors">
                  تسجيل الدخول / الدفع
                </Link>
              </li>
            </ul>
          </div>

          {/* Business Support */}
          <div>
            <h3 className="text-white text-md font-bold mb-4">الدعم الفني والشكاوى</h3>
            <p className="text-sm text-neutral-400 mb-4 leading-relaxed">
              لديكم أي استفسار أو مشكلة في الطلب؟ تواصلوا معنا مباشرة عبر واتساب لخدمتكم بشكل أسرع.
            </p>
            <a
              href={`https://wa.me/2${supplier.phoneNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-4 py-2.5 rounded-xl text-sm shadow-lg hover:shadow-emerald-600/20 transition-all w-full justify-center"
            >
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.6.95 3.197 1.45 4.817 1.45 5.548 0 10.063-4.515 10.066-10.069.002-2.69-1.044-5.217-2.946-7.119C16.68 1.513 14.156.467 11.47.467c-5.55 0-10.066 4.518-10.07 10.073-.001 1.75.467 3.456 1.354 4.962L1.758 21.82l6.452-1.69c1.536.837 3.1 1.258 4.437 1.258z" />
              </svg>
              محادثة مباشرة عبر واتساب
            </a>
          </div>

        </div>

        <div className="border-t border-neutral-800 pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-neutral-500 gap-4">
          <p>© {currentYear} {supplier.businessName}. جميع الحقوق محفوظة.</p>
          <div className="flex gap-4">
            <span className="font-mono text-neutral-600">منصة بضائع التجارية</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
