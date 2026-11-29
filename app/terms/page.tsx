import React from 'react';
import type { Metadata } from 'next';
import { PolicyArticleView } from '../../components/pages/CompliancePageShell';
import { TERMS_CONTENT } from '../../lib/i18n/compliance';

export const metadata: Metadata = {
  title: 'شروط الخدمة | Terms of Service — GOODS (بضائع)',
  description:
    'شروط الخدمة لمنصة بضائع (GOODS) — جودز للتجارة والتوزيع: تسجيل الحساب، استخدام منصة B2B، الطلبات، المدفوعات، التوصيل، الإلغاء، ومسؤوليات المستخدم.',
};

export default function TermsPage() {
  return <PolicyArticleView content={TERMS_CONTENT} />;
}
