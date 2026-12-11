import { useId } from 'react';
import { useTranslation } from 'react-i18next';
import { Briefcase, Headphones, ShieldCheck, Users } from 'lucide-react';
import SectionHeading from '../common/SectionHeading';
import ContentNotice from '../about/ContentNotice';
import Reveal from '../about/Reveal';
import { PROPOSED_ADVANTAGES } from '../../data/services';

const ICONS = {
  briefcase: Briefcase,
  users: Users,
  shield: ShieldCheck,
  headset: Headphones,
};

export default function ServiceAdvantages() {
  const { t } = useTranslation();
  const headingId = useId();

  return (
    <section className="about-band bg-background" aria-labelledby={headingId}>
      <div className="container-hero">
        <Reveal>
          <SectionHeading id={headingId}>{t('servicesPage.advantagesHeading')}</SectionHeading>
          <ContentNotice messageKey="servicesPage.advantagesNotice" />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PROPOSED_ADVANTAGES.map((item) => {
              const Icon = ICONS[item.icon] ?? Briefcase;
              return (
                <li key={item.id}>
                  <article className="about-card h-full">
                    <Icon className="h-6 w-6 text-theme-icon" strokeWidth={1.75} aria-hidden="true" />
                    <h3 className="mt-3 text-base font-bold text-heading">{t(item.titleKey)}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-body-text">{t('servicesPage.pendingPoint')}</p>
                  </article>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
