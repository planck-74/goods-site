import React from 'react';
import type { Metadata } from 'next';
import { PolicyArticleView } from '../../components/pages/CompliancePageShell';
import { ABOUT_CONTENT } from '../../lib/i18n/compliance';

export const metadata: Metadata = {
  title: 'من نحن | About Us — GOODS (بضائع)',
  description:
    'تعرف على شركة جودز للتجارة والتوزيع (GOODS) — منصة تجارة إلكترونية B2B تربط الموردين بتجار التجزئة والسوبر ماركت والمقاهي والمطاعم في مصر.',
};

export default function AboutPage() {
  return <PolicyArticleView content={ABOUT_CONTENT} />;
}
