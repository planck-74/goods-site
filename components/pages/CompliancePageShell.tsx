'use client';

import React, { useEffect, useSyncExternalStore } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import {
  BUSINESS_INFO,
  COMPLIANCE_NAV_LINKS,
  Locale,
  PageContent,
} from '../../lib/i18n/compliance';

const LANG_STORAGE_KEY = 'goods_lang';
const LANG_EVENT = 'goods-lang-change';

function subscribeLocale(callback: () => void) {
  window.addEventListener('storage', callback);
  window.addEventListener(LANG_EVENT, callback);
  return () => {
    window.removeEventListener('storage', callback);
    window.removeEventListener(LANG_EVENT, callback);
  };
}

function getClientLocale(fallback: Locale): Locale {
  if (typeof window === 'undefined') return fallback;
  const queryLang = new URLSearchParams(window.location.search).get('lang');
  if (queryLang === 'en' || queryLang === 'ar') return queryLang;
  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'en' || saved === 'ar') return saved;
  } catch {
    // Ignore storage access errors in restricted environments
  }
  return fallback;
}

interface CompliancePageShellProps {
  initialLocale?: Locale;
  badge: Record<Locale, string>;
  title: Record<Locale, string>;
  subtitle: Record<Locale, string>;
  children: (locale: Locale) => React.ReactNode;
}

export function CompliancePageShell({
  initialLocale = 'ar',
  badge,
  title,
  subtitle,
  children,
}: CompliancePageShellProps) {
  const pathname = usePathname();
  const locale = useSyncExternalStore(
    subscribeLocale,
    () => getClientLocale(initialLocale),
    () => initialLocale
  );

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === 'en' ? 'ltr' : 'rtl';
  }, [locale]);

  const handleToggleLocale = () => {
    const next: Locale = locale === 'ar' ? 'en' : 'ar';
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, next);
      document.cookie = `goods_lang=${next}; path=/; max-age=31536000; SameSite=Lax`;
      if (window.location.search.includes('lang=')) {
        const url = new URL(window.location.href);
        url.searchParams.set('lang', next);
        window.history.replaceState({}, '', url.toString());
      }
      window.dispatchEvent(new Event(LANG_EVENT));
    } catch {
      // Ignore storage access errors
    }
  };

  const isRtl = locale === 'ar';

  return (
    <div
      dir={isRtl ? 'rtl' : 'ltr'}
      lang={locale}
      className="min-h-screen flex flex-col bg-[#0d0d0d] text-white"
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:start-4 focus:z-50 focus:px-4 focus:py-2 focus:rounded-xl focus:bg-brand-red focus:text-white focus:font-bold focus:outline-none"
      >
        {isRtl ? 'تخطي إلى المحتوى الرئيسي' : 'Skip to main content'}
      </a>

      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0d0d0d]/90 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 group focus-visible:outline-2 focus-visible:outline-brand-red focus-visible:outline-offset-4 rounded-lg"
          >
            <div className="w-9 h-9 relative rounded-xl overflow-hidden border border-white/15 shrink-0">
              <Image
                src="/app_icon.png"
                alt={isRtl ? 'شعار بضائع' : 'GOODS Logo'}
                fill
                className="object-cover"
              />
            </div>
            <span className="text-xl font-black tracking-tight text-white">
              {isRtl ? 'بضائع' : 'GOODS'}
              <span className="text-brand-lime">.</span>
            </span>
          </Link>

          <nav
            aria-label={isRtl ? 'التنقل الرئيسي' : 'Primary navigation'}
            className="order-3 lg:order-2 w-full lg:w-auto flex flex-wrap items-center gap-1.5 sm:gap-2 pt-2 lg:pt-0 border-t border-white/5 lg:border-t-0"
          >
            {COMPLIANCE_NAV_LINKS.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-brand-red focus-visible:outline-offset-2 ${
                    active
                      ? 'bg-brand-red text-white'
                      : 'text-white/70 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {item.label[locale]}
                </Link>
              );
            })}
          </nav>

          <div className="order-2 lg:order-3 flex items-center gap-2">
            <button
              type="button"
              onClick={handleToggleLocale}
              aria-label={
                isRtl ? 'Switch language to English' : 'تغيير اللغة إلى العربية'
              }
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 text-xs sm:text-sm font-bold text-white transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-brand-lime focus-visible:outline-offset-2"
            >
              <span className="inline-block w-2 h-2 rounded-full bg-brand-lime" aria-hidden="true" />
              <span>{isRtl ? 'English' : 'العربية'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main id="main-content" tabIndex={-1} className="flex-grow focus:outline-none">
        {/* Hero Header */}
        <section className="hero-gradient border-b border-white/10 py-14 sm:py-16 px-4">
          <div className="max-w-4xl mx-auto">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-brand-red/40 bg-brand-red/10 text-brand-red-light text-xs font-bold mb-4">
              {badge[locale]}
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white leading-tight mb-4">
              {title[locale]}
            </h1>
            <p className="text-white/70 text-base sm:text-lg leading-relaxed max-w-3xl">
              {subtitle[locale]}
            </p>
            <p className="mt-4 text-xs text-white/45">
              {isRtl ? 'آخر تحديث: ' : 'Last updated: '}
              {BUSINESS_INFO.lastUpdated[locale]}
            </p>
          </div>
        </section>

        {/* Page Body */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
          {children(locale)}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-black py-10 px-4 border-t border-white/10">
        <div className="max-w-6xl mx-auto space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <span className="text-2xl font-black text-white block mb-1">
                {isRtl ? 'بضائع' : 'GOODS'}
                <span className="text-brand-lime">.</span>
              </span>
              <p className="text-xs text-white/60">
                {BUSINESS_INFO.legalNameAr} — {BUSINESS_INFO.businessType[locale]} ·{' '}
                {BUSINESS_INFO.address[locale]}
              </p>
              <p className="text-xs text-white/50 mt-1 flex flex-wrap gap-x-3 gap-y-1">
                <a
                  href={`mailto:${BUSINESS_INFO.email}`}
                  className="hover:text-white transition-colors"
                >
                  {BUSINESS_INFO.email}
                </a>
                <span aria-hidden="true">·</span>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  dir="ltr"
                  className="hover:text-white transition-colors font-mono"
                >
                  {BUSINESS_INFO.phone}
                </a>
              </p>
            </div>

            <nav
              aria-label={isRtl ? 'روابط الصفحات القانونية' : 'Legal and company links'}
              className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-white/60"
            >
              {COMPLIANCE_NAV_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="hover:text-white transition-colors"
                >
                  {item.label[locale]}
                </Link>
              ))}
            </nav>
          </div>

          <div className="border-t border-white/5 pt-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/40">
            <p>
              © {new Date().getFullYear()} {BUSINESS_INFO.legalNameAr} ({BUSINESS_INFO.brandNameEn}).{' '}
              {isRtl ? 'جميع الحقوق محفوظة.' : 'All rights reserved.'}
            </p>
            <div className="flex gap-5">
              <a
                href={BUSINESS_INFO.appStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                App Store
              </a>
              <a
                href={BUSINESS_INFO.googlePlayUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                Google Play
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

interface PolicyArticleViewProps {
  content: Record<Locale, PageContent>;
}

export function PolicyArticleView({ content }: PolicyArticleViewProps) {
  return (
    <CompliancePageShell
      badge={{ ar: content.ar.badge, en: content.en.badge }}
      title={{ ar: content.ar.title, en: content.en.title }}
      subtitle={{ ar: content.ar.subtitle, en: content.en.subtitle }}
    >
      {(locale) => {
        const doc = content[locale];
        return (
          <div className="space-y-6">
            {doc.sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-8"
              >
                <h2 className="text-xl sm:text-2xl font-black text-white mb-4">
                  {section.heading}
                </h2>
                <div className="space-y-3 text-white/75 text-sm sm:text-base leading-relaxed">
                  {section.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>
                {section.bullets && section.bullets.length > 0 && (
                  <ul className="mt-4 space-y-2.5 text-white/75 text-sm sm:text-base leading-relaxed list-disc ps-5">
                    {section.bullets.map((b, idx) => (
                      <li key={idx}>{b}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>
        );
      }}
    </CompliancePageShell>
  );
}
