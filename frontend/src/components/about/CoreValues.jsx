import { useId } from 'react';
import { useTranslation } from 'react-i18next';
import { Award, BadgeCheck, HeartHandshake, Lightbulb, Scale, Users } from 'lucide-react';
import SectionHeading from '../common/SectionHeading';
import { ABOUT_PAGE } from '../../data/aboutPage';
import ContentNotice from './ContentNotice';
import Reveal from './Reveal';

const ICONS = {
  lightbulb: Lightbulb,
  scale: Scale,
  badge: BadgeCheck,
  users: Users,
  heart: HeartHandshake,
  award: Award,
};

export default function CoreValues() {
  const { t } = useTranslation();
  const headingId = useId();

  return (
    <section className="about-band bg-background" aria-labelledby={headingId}>
      <div className="container-hero">
        <Reveal>
          <SectionHeading id={headingId}>{t('aboutPage.valuesHeading')}</SectionHeading>
          <ContentNotice messageKey="aboutPage.valuesNotice" />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {ABOUT_PAGE.values.map((item) => {
              const Icon = ICONS[item.icon] ?? Lightbulb;
              return (
                <li key={item.id}>
                  <article className="about-card h-full">
                    <Icon className="h-6 w-6 text-theme-icon" strokeWidth={1.75} aria-hidden="true" />
                    <h3 className="mt-3 text-base font-bold text-heading">{t(item.titleKey)}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-body-text">{t('aboutPage.valuePending')}</p>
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
