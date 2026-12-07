import { useId } from 'react';
import { useTranslation } from 'react-i18next';
import { Briefcase, Headset, Lightbulb, ShieldCheck } from 'lucide-react';
import SectionHeading from '../common/SectionHeading';
import ContentNotice from './ContentNotice';
import { ABOUT_PAGE } from '../../data/aboutPage';

const ICONS = {
  briefcase: Briefcase,
  lightbulb: Lightbulb,
  shield: ShieldCheck,
  headset: Headset,
};

export default function WhyChooseUs() {
  const { t } = useTranslation();
  const headingId = useId();

  return (
    <section className="bg-background py-10 sm:py-12 lg:py-14" aria-labelledby={headingId}>
      <div className="container-hero">
        <SectionHeading id={headingId}>{t('aboutPage.whyHeading')}</SectionHeading>
        <ContentNotice messageKey="aboutPage.whyNotice" />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ABOUT_PAGE.strengths.map((item) => {
            const Icon = ICONS[item.icon] ?? Briefcase;
            return (
              <li key={item.id}>
                <article className="about-card h-full">
                  <Icon className="h-6 w-6 text-theme-icon" strokeWidth={1.75} aria-hidden="true" />
                  <h3 className="mt-3 text-base font-bold text-heading">{t(item.titleKey)}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-body-text">{t(item.bodyKey)}</p>
                </article>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
