import { useId, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ChevronDown } from 'lucide-react';
import SectionHeading from '../common/SectionHeading';
import Reveal from '../about/Reveal';

export default function ServiceFAQ({ items = [] }) {
  const { t } = useTranslation();
  const headingId = useId();
  const baseId = useId();
  const [openId, setOpenId] = useState(null);
  const visible = items.filter((item) => item.verified && item.questionKey && item.answerKey);
  if (visible.length === 0) return null;

  return (
    <section className="about-band bg-surface" aria-labelledby={headingId}>
      <div className="container-hero">
        <Reveal>
          <SectionHeading id={headingId}>{t('servicesPage.faqHeading')}</SectionHeading>
          <div className="mt-5 max-w-3xl divide-y divide-theme-border rounded-2xl border border-theme-border bg-surface-elevated">
            {visible.map((item) => {
              const panelId = `${baseId}-${item.id}`;
              const open = openId === item.id;
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    className="flex w-full items-center justify-between gap-4 px-4 py-4 text-start text-base font-semibold text-heading outline-none focus-visible:shadow-[var(--focus-ring)]"
                    aria-expanded={open}
                    aria-controls={panelId}
                    onClick={() => setOpenId(open ? null : item.id)}
                  >
                    <span>{t(item.questionKey)}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-theme-icon transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
                      aria-hidden="true"
                    />
                  </button>
                  <div
                    id={panelId}
                    role="region"
                    className={`grid transition-[grid-template-rows] duration-300 motion-reduce:transition-none ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-4 pb-4 text-sm leading-relaxed text-body-text">{t(item.answerKey)}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
