import type { Metadata } from 'next';
import { DownloadRedirectClient } from '../../components/pages/DownloadRedirectClient';

export const metadata: Metadata = {
  title: 'تحميل تطبيق بضائع | بضائع GOODS',
  description: 'حمّل تطبيق بضائع لنظام iOS أو Android لطلب منتجات الجملة مباشرة من الموردين.',
  alternates: { canonical: 'https://www.goodseg.com/download' },
  robots: { index: true, follow: true },
};

export default function DownloadPage() {
  return <DownloadRedirectClient />;
}
