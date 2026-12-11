import { useId, useState } from 'react';
import { useTranslation } from 'react-i18next';

export default function ContactFAQ({ items = [] }) {
  const { t } = useTranslation();
  const baseId = useId();
  const [openId, setOpenId] = useState('');
  const approved = items.filter((item) => item.approved && item.questionKey && item.answerKey);
  if (approved.length === 0) return null;

  return (
    <section className="about-band bg-surface" aria-labelledby="contact-faq-title">
      <div className="container-hero max-w-3xl">
        <h2 id="contact-faq-title" className="text-2xl font-bold text-heading">{t('contactPage.faqHeading')}</h2>
        <div className="mt-4 divide-y divide-theme-border rounded-2xl border border-theme-border bg-background">
          {approved.map((item) => {
            const open = openId === item.id;
            const panelId = `${baseId}-${item.id}`;
            return (
              <div key={item.id}>
                <h3>
                  <button
                    type="button"
                    className="flex min-h-12 w-full items-center justify-between gap-3 px-4 py-3 text-start text-sm font-semibold text-heading outline-none focus-visible:shadow-[var(--focus-ring)]"
                    aria-expanded={open}
                    aria-controls={panelId}
                    onClick={() => setOpenId(open ? '' : item.id)}
                  >
                    {t(item.questionKey)}
                    <span aria-hidden="true">{open ? '–' : '+'}</span>
                  </button>
                </h3>
                <div id={panelId} role="region" hidden={!open} className="px-4 pb-4 text-sm leading-relaxed text-body-text">
                  {t(item.answerKey)}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
