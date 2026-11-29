import React from 'react';
import type { Metadata } from 'next';
import { PolicyArticleView } from '../../components/pages/CompliancePageShell';
import { WHATSAPP_CONTENT } from '../../lib/i18n/compliance';

export const metadata: Metadata = {
  title: 'سياسة التواصل عبر واتساب | WhatsApp Communication Policy — GOODS (بضائع)',
  description:
    'توضح سياسة التواصل عبر واتساب كيفية استخدام منصة بضائع (GOODS) لواتساب للأعمال لإرسال رموز التحقق (OTP) ودعم العملاء.',
};

export default function WhatsAppPolicyPage() {
  return <PolicyArticleView content={WHATSAPP_CONTENT} />;
}
