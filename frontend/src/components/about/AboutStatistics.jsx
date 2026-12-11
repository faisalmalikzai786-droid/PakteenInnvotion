import { useEffect, useId, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { CalendarDays, FolderCheck, Users } from 'lucide-react';
import SectionHeading from '../common/SectionHeading';
import SectionLabel from '../common/SectionLabel';
import { COMPANY_OVERVIEW } from '../../data/companyOverview';
import ContentNotice from './ContentNotice';
import Reveal from './Reveal';

const ICONS = {
  calendar: CalendarDays,
  folderCheck: FolderCheck,
  users: Users,
};

function AnimatedFigure({ value, displayValue, animate, active }) {
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!animate || !active || reduced) {
      node.textContent = displayValue;
      return undefined;
    }

    let frame = 0;
    const start = performance.now();
    const duration = 1100;
    const tick = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - (1 - progress) ** 3;
      node.textContent = `${Math.round(Number(value) * eased)}+`;
      if (progress < 1) frame = window.requestAnimationFrame(tick);
      else node.textContent = displayValue;
    };
    frame = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frame);
  }, [active, animate, displayValue, value]);

  return (
    <span ref={ref} aria-hidden="true">
      {displayValue}
    </span>
  );
}

export default function AboutStatistics() {
  const { t } = useTranslation();
  const headingId = useId();
  const listRef = useRef(null);
  const [active, setActive] = useState(false);
  const ordered = [...COMPANY_OVERVIEW.statistics].sort((a, b) => a.order - b.order);

  useEffect(() => {
    const node = listRef.current;
    if (!node) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setActive(true);
        observer.disconnect();
      },
      { threshold: 0.35 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="about-band bg-background" aria-labelledby={headingId}>
      <div className="container-hero">
        <Reveal>
          <SectionLabel className="!px-3.5 !py-1 !text-[0.7rem] sm:!text-xs">
            {t('aboutPage.statisticsHeading')}
          </SectionLabel>
          <SectionHeading id={headingId} className="mt-3">
            {t('home.about.statisticsLabel')}
          </SectionHeading>
          <ContentNotice messageKey="aboutPage.statisticsNotice" />
          <ul ref={listRef} className="grid gap-4 sm:grid-cols-3">
            {ordered.map((item) => {
              const Icon = ICONS[item.icon] ?? CalendarDays;
              return (
                <li key={item.id}>
                  <article className="about-card flex h-full flex-col items-center text-center">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[var(--theme-label-bg)] text-theme-icon">
                      <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                    </span>
                    <p
                      className="mt-4 text-[clamp(1.75rem,1.4vw+1.2rem,2.25rem)] font-bold tabular-nums leading-none text-heading"
                      dir="ltr"
                      aria-label={item.displayValue}
                    >
                      <AnimatedFigure
                        value={item.value}
                        displayValue={item.displayValue}
                        animate={item.id !== 'established'}
                        active={active}
                      />
                    </p>
                    <p className="mt-2 text-sm font-medium text-muted">{t(item.labelKey)}</p>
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
