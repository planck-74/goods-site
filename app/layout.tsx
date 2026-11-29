import React from 'react';
import type { Metadata } from 'next';
import { Cairo, IBM_Plex_Mono } from 'next/font/google';
import './globals.css';
import { CartProvider } from '../lib/context/CartContext';


const cairo = Cairo({
  subsets: ['arabic', 'latin'],
  weight: ['200', '300', '400', '500', '600', '700', '800', '900'],
  variable: '--font-cairo',
  display: 'swap',
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['100', '200', '300', '400', '500', '600', '700'],
  variable: '--font-ibm',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'بضائع GOODS — تطبيق الجملة الأذكى في مصر',
    template: '%s | بضائع GOODS',
  },
  description:
    'بضائع منصة B2B لتجارة الجملة في مصر — تربط الموردين بأصحاب المحلات والمطاعم والكافيهات والسوبر ماركت بأسعار مباشرة وتوصيل سريع.',
  keywords: ['تطبيق بضائع', 'بيع بالجملة', 'تجارة الجملة', 'توزيع مواد غذائية', 'goods app', 'B2B مصر'],
  metadataBase: new URL('https://www.goodseg.com'),
  openGraph: {
    title: 'بضائع GOODS — تطبيق الجملة الأذكى في مصر',
    description: 'اشتري بالجملة بسهولة — أسعار مباشرة من الموردين لمحلك أو مشروعك.',
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'تطبيق بضائع GOODS' }],
    locale: 'ar_EG',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'بضائع GOODS — تطبيق الجملة الأذكى في مصر',
    description: 'اشتري بالجملة بسهولة — أسعار مباشرة من الموردين لمحلك أو مشروعك.',
    images: ['/opengraph-image'],
  },
  alternates: {
    canonical: 'https://www.goodseg.com',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Hardcoded Organization schema — do NOT pull from supplier fallback which may have wrong data
  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    'name': 'بضائع GOODS',
    'legalName': 'جودز للتجارة والتوزيع',
    'url': 'https://www.goodseg.com',
    'logo': 'https://www.goodseg.com/app_icon.png',
    'telephone': '+201005650512',
    'email': 'goodsforexchange@gmail.com',
    'address': {
      '@type': 'PostalAddress',
      'addressLocality': 'مدينة نصر',
      'addressRegion': 'القاهرة',
      'addressCountry': 'EG',
    },
    'sameAs': [
      'https://play.google.com/store/apps/details?id=com.planck.goodsclient',
      'https://apps.apple.com/app/id6763575394',
    ],
  };

  const mobileAppSchema = {
    '@context': 'https://schema.org',
    '@type': 'MobileApplication',
    'name': 'بضائع GOODS',
    'operatingSystem': 'iOS, Android',
    'applicationCategory': 'BusinessApplication',
    'offers': {
      '@type': 'Offer',
      'price': '0',
      'priceCurrency': 'EGP',
    },
    'installUrl': [
      'https://play.google.com/store/apps/details?id=com.planck.goodsclient',
      'https://apps.apple.com/app/id6763575394',
    ],
    'description': 'منصة B2B لتجارة الجملة في مصر — تربط الموردين بأصحاب المحلات والمطاعم والكافيهات والسوبر ماركت.',
  };

  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${cairo.variable} ${ibmPlexMono.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(mobileAppSchema) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-neutral-50 text-foreground transition-colors duration-250">
        <CartProvider>
          {/* Use div instead of main to avoid nested <main> when compliance pages render their own <main> */}
          <div className="flex-grow">
            {children}
          </div>
        </CartProvider>
      </body>
    </html>
  );
}
