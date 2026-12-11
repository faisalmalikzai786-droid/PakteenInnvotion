import { useId } from 'react';
import { useTranslation } from 'react-i18next';
import { Eye, Target } from 'lucide-react';
import SectionHeading from '../common/SectionHeading';
import { ABOUT_PAGE } from '../../data/aboutPage';
import ContentNotice from './ContentNotice';
import Reveal from './Reveal';

const ICONS = {
  target: Target,
  eye: Eye,
};

export default function MissionVision() {
  const { t } = useTranslation();
  const headingId = useId();

  return (
    <section className="about-band bg-surface" aria-labelledby={headingId}>
      <div className="container-hero">
        <Reveal>
          <SectionHeading id={headingId}>{t('aboutPage.missionHeading')}</SectionHeading>
          <ContentNotice messageKey="aboutPage.missionNotice" />
          <ul className="grid gap-4 md:grid-cols-2">
            {ABOUT_PAGE.missionVision.map((item) => {
              const Icon = ICONS[item.icon] ?? Target;
              return (
                <li key={item.id}>
                  <article className="about-card h-full">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[var(--theme-label-bg)] text-theme-icon">
                      <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 text-lg font-bold text-heading">{t(item.titleKey)}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-body-text">{t(item.bodyKey)}</p>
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
