import React from 'react';
import type { Metadata } from 'next';
import { ContactPageClient } from '../../components/pages/ContactPageClient';

export const metadata: Metadata = {
  title: 'تواصل معنا | Contact Us — GOODS (بضائع)',
  description:
    'تواصل مع شركة جودز للتجارة والتوزيع (GOODS) في مدينة نصر، القاهرة، مصر عبر البريد الإلكتروني goodsforexchange@gmail.com أو الهاتف +20 100 565 0512.',
};

export default function ContactPage() {
  return <ContactPageClient />;
}

