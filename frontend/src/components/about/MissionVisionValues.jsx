import { useId } from 'react';
import { useTranslation } from 'react-i18next';
import { Eye, Gem, Target } from 'lucide-react';
import SectionHeading from '../common/SectionHeading';
import ContentNotice from './ContentNotice';
import { ABOUT_PAGE } from '../../data/aboutPage';

const ICONS = {
  target: Target,
  eye: Eye,
  gem: Gem,
};

export default function MissionVisionValues() {
  const { t } = useTranslation();
  const headingId = useId();

  return (
    <section className="bg-background py-10 sm:py-12 lg:py-14" aria-labelledby={headingId}>
      <div className="container-hero">
        <SectionHeading id={headingId}>{t('aboutPage.principlesHeading')}</SectionHeading>
        <ContentNotice messageKey="aboutPage.principlesNotice" />
        <ul className="grid gap-4 md:grid-cols-3">
          {ABOUT_PAGE.principles.map((item) => {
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
      </div>
    </section>
  );
}
