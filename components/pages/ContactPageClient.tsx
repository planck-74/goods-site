'use client';

import React from 'react';
import { CompliancePageShell } from './CompliancePageShell';
import { BUSINESS_INFO, CONTACT_CONTENT } from '../../lib/i18n/compliance';

export function ContactPageClient() {
  return (
    <CompliancePageShell
      badge={{ ar: CONTACT_CONTENT.ar.badge, en: CONTACT_CONTENT.en.badge }}
      title={{ ar: CONTACT_CONTENT.ar.title, en: CONTACT_CONTENT.en.title }}
      subtitle={{ ar: CONTACT_CONTENT.ar.subtitle, en: CONTACT_CONTENT.en.subtitle }}
    >
      {(locale) => {
        const content = CONTACT_CONTENT[locale];
        return (
          <div className="space-y-8">
            <section aria-label={locale === 'ar' ? 'بيانات التواصل' : 'Contact details'}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {content.cards.map((card, index) => (
                  <div
                    key={index}
                    className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-7 flex flex-col justify-between"
                  >
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-brand-red-light mb-2">
                        {card.label}
                      </p>
                      {'href' in card && card.href ? (
                        <a
                          href={card.href}
                          dir={'ltr' in card && card.ltr ? 'ltr' : undefined}
                          className="text-lg sm:text-xl font-black text-white hover:text-brand-lime transition-colors break-all inline-block"
                        >
                          {card.value}
                        </a>
                      ) : (
                        <p className="text-lg sm:text-xl font-black text-white">
                          {card.value}
                        </p>
                      )}
                    </div>
                    <p className="mt-3 text-xs sm:text-sm text-white/60 leading-relaxed">
                      {card.note}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-8">
              <h2 className="text-xl sm:text-2xl font-black text-white mb-3">
                {content.supportTitle}
              </h2>
              <p className="text-white/75 text-sm sm:text-base leading-relaxed mb-6">
                {content.supportBody}
              </p>

              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={BUSINESS_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-6 py-3.5 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-brand-lime focus-visible:outline-offset-2"
                >
                  {content.whatsappCta}
                </a>
                <a
                  href={`mailto:${BUSINESS_INFO.email}`}
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/5 hover:bg-white/10 text-white font-bold px-6 py-3.5 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-brand-red focus-visible:outline-offset-2"
                >
                  {content.emailCta}
                </a>
              </div>
            </section>
          </div>
        );
      }}
    </CompliancePageShell>
  );
}

