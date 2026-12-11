import { useId } from 'react';
import { useTranslation } from 'react-i18next';
import { CheckCheck, Code2, MessagesSquare, PenLine } from 'lucide-react';
import SectionHeading from '../common/SectionHeading';
import ContentNotice from '../about/ContentNotice';
import Reveal from '../about/Reveal';
import { PROPOSED_PROCESS } from '../../data/services';

const ICONS = {
  message: MessagesSquare,
  plan: PenLine,
  build: Code2,
  deliver: CheckCheck,
};

export default function ServiceProcess({ steps }) {
  const { t } = useTranslation();
  const headingId = useId();
  const source = steps ? steps.filter((step) => step.verified) : PROPOSED_PROCESS;
  const visible = source.filter((step) => step.titleKey);
  if (visible.length === 0) return null;

  return (
    <section className="about-band bg-surface" aria-labelledby={headingId}>
      <div className="container-hero">
        <Reveal>
          <SectionHeading id={headingId}>{t('servicesPage.processHeading')}</SectionHeading>
          <ContentNotice messageKey="servicesPage.processNotice" />
          <ol className="services-process">
            {visible.map((step, index) => {
              const Icon = ICONS[step.icon] ?? MessagesSquare;
              return (
                <li key={step.id} className="services-process-step">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--theme-label-bg)] text-sm font-bold text-theme-icon">
                    <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                    <span className="sr-only">{index + 1}</span>
                  </span>
                  <h3 className="mt-3 text-base font-bold text-heading">{t(step.titleKey)}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-body-text">{t('servicesPage.pendingPoint')}</p>
                </li>
              );
            })}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
