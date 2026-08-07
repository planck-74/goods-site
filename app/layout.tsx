import React from 'react';
import type { Metadata } from 'next';
import { Cairo, IBM_Plex_Mono } from 'next/font/google';
import './globals.css';
import { getSupplier } from '../lib/tenant/supplier';
import { CartProvider } from '../lib/context/CartContext';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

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

export async function generateMetadata(): Promise<Metadata> {
  const supplier = await getSupplier();
  
  return {
    title: {
      default: `${supplier.businessName} - لتجارة الجملة`,
      template: `%s | ${supplier.businessName}`,
    },
    description: `اشترِ منتجات ${supplier.category} بالجملة مباشرة من ${supplier.businessName}. خدمة توصيل سريعة وأفضل الأسعار التجارية في مناطق: ${supplier.coverageAreas.join('، ')}.`,
    keywords: [supplier.businessName, supplier.category, 'بيع بالجملة', 'توزيع مواد غذائية', 'بضائع مصر', 'تجارة الجملة'],
    metadataBase: new URL('https://goods-for-exchange.web.app'), // fallback production domain
    openGraph: {
      title: `${supplier.businessName} - تجارة الجملة`,
      description: `اشترِ منتجات ${supplier.category} بالجملة مباشرة من ${supplier.businessName}.`,
      images: [
        {
          url: supplier.imageUrl,
          width: 800,
          height: 600,
          alt: supplier.businessName,
        },
      ],
      locale: 'ar_EG',
      type: 'website',
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supplier = await getSupplier();
  
  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Store',
    'name': supplier.businessName,
    'image': supplier.imageUrl,
    'telephone': supplier.phoneNumber,
    'address': {
      '@type': 'PostalAddress',
      'addressLocality': supplier.town,
      'addressRegion': supplier.government,
      'addressCountry': 'EG',
    },
    'areaServed': supplier.coverageAreas.map(area => ({
      '@type': 'AdministrativeArea',
      'name': area,
    })),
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
      </head>
      <body className="min-h-full flex flex-col bg-neutral-50 dark:bg-neutral-950 text-foreground transition-colors duration-250">
        <CartProvider>
          <Navbar />
          <main className="flex-grow">
            {children}
          </main>
          <Footer supplier={supplier} />
        </CartProvider>
      </body>
    </html>
  );
}
