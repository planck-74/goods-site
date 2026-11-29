'use client';

import React, { useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';

const APP_STORE_URL = 'https://apps.apple.com/app/id6763575394';
const GOOGLE_PLAY_URL = 'https://play.google.com/store/apps/details?id=com.planck.goodsclient';

function detectTargetUrl(ua: string): string | null {
  if (/iPhone|iPad|iPod/i.test(ua)) {
    return APP_STORE_URL;
  }
  if (/Android/i.test(ua)) {
    return GOOGLE_PLAY_URL;
  }
  return null;
}

export function DownloadRedirectClient() {
  useEffect(() => {
    const target = detectTargetUrl(navigator.userAgent || '');
    if (target) {
      window.location.replace(target);
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#0d0d0d] text-white flex flex-col items-center justify-center px-4 py-16" dir="rtl">
      <div className="w-20 h-20 relative rounded-3xl overflow-hidden shadow-2xl border border-white/10 mb-6">
        <Image
          src="/app_icon.png"
          alt="شعار تطبيق بضائع"
          fill
          sizes="80px"
          className="object-cover"
          priority
        />
      </div>

      <h1 className="text-2xl sm:text-3xl font-black text-center mb-3">
        تحميل تطبيق بضائع GOODS
      </h1>
      <p className="text-white/60 text-sm sm:text-base text-center max-w-md mb-8 leading-relaxed">
        اختر المتجر المناسب لجهازك لتحميل التطبيق مجانًا والبدء في طلب بضائعك بالجملة.
      </p>

      <div className="flex flex-col sm:flex-row gap-4 items-center justify-center mb-10">
        <a
          href={APP_STORE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 rounded-2xl font-bold transition-all px-6 py-4 bg-white text-black hover:bg-neutral-100 shadow-lg focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-2"
        >
          <Image src="/apple-logo.png" alt="App Store Logo" width={28} height={28} className="w-7 h-7 object-contain" />
          <span>
            <span className="block text-[10px] uppercase tracking-widest text-neutral-500 leading-none mb-0.5">تحميل من</span>
            <span className="block font-extrabold leading-none">App Store</span>
          </span>
        </a>

        <a
          href={GOOGLE_PLAY_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 rounded-2xl font-bold transition-all px-6 py-4 bg-white/10 border border-white/20 text-white hover:bg-white/20 shadow-lg focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-2"
        >
          <Image src="/google-play.png" alt="Google Play Logo" width={28} height={28} className="w-7 h-7 object-contain" />
          <span>
            <span className="block text-[10px] uppercase tracking-widest text-white/60 leading-none mb-0.5">تحميل من</span>
            <span className="block font-extrabold leading-none">Google Play</span>
          </span>
        </a>
      </div>

      <Link
        href="/"
        className="text-sm text-white/50 hover:text-white transition-colors underline underline-offset-4"
      >
        العودة إلى الصفحة الرئيسية
      </Link>
    </div>
  );
}
