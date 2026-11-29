import React from 'react';
import type { Metadata } from 'next';
import { PolicyArticleView } from '../../components/pages/CompliancePageShell';
import { PRIVACY_CONTENT } from '../../lib/i18n/compliance';

export const metadata: Metadata = {
  title: 'سياسة الخصوصية | Privacy Policy — GOODS (بضائع)',
  description:
    'سياسة الخصوصية لمنصة بضائع (GOODS) المملوكة لشركة جودز للتجارة والتوزيع: جمع الأسماء وأرقام الهواتف، بيانات الطلبات، المصادقة، وحقوق حذف البيانات.',
};

export default function PrivacyPolicyPage() {
  return <PolicyArticleView content={PRIVACY_CONTENT} />;
}
