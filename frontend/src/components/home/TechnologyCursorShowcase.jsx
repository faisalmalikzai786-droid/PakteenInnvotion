import { useEffect, useId, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';

const TECHNOLOGIES = [
  'HTML',
  'CSS',
  'JavaScript',
  'PHP',
  'Laravel',
  'Flutter',
  'MySQL',
  'WordPress',
];

const STEP_MS = 1900;

function moveCursor(container, item) {
  if (!container || !item) return;
  const bounds = container.getBoundingClientRect();
  const target = item.getBoundingClientRect();
  container.style.setProperty('--cursor-x', `${target.left - bounds.left + 12}px`);
  container.style.setProperty('--cursor-y', `${target.top - bounds.top + target.height / 2}px`);
}

export default function TechnologyCursorShowcase() {
  const { t } = useTranslation();
  const headingId = useId();
  const containerRef = useRef(null);
  const itemRefs = useRef([]);
  const [active, setActive] = useState(0);
  const [reduceMotion, setReduceMotion] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const apply = (event) => setReduceMotion(event.matches);
    media.addEventListener('change', apply);
    return () => media.removeEventListener('change', apply);
  }, []);

  useEffect(() => {
    moveCursor(containerRef.current, itemRefs.current[active]);
  }, [active, reduceMotion]);

  useEffect(() => {
    const onResize = () => moveCursor(containerRef.current, itemRefs.current[active]);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [active]);

  useEffect(() => {
    if (reduceMotion) return undefined;
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % TECHNOLOGIES.length);
    }, STEP_MS);
    return () => window.clearInterval(timer);
  }, [reduceMotion]);

  return (
    <section className="tech-cursor-section bg-transparent py-12 sm:py-16 lg:py-20" aria-labelledby={headingId}>
      <div className="container-hero">
        <h2 id={headingId} className="text-center text-[clamp(1.6rem,2vw+1rem,2.4rem)] font-bold text-heading">
          {t('home.showcase.heading')}
        </h2>
        <div
          ref={containerRef}
          className={`tech-cursor-stage relative mx-auto mt-8 flex max-w-4xl flex-wrap justify-center gap-3 sm:gap-4 ${
            reduceMotion ? 'is-reduced' : ''
          }`}
        >
          <span className="tech-cursor" aria-hidden="true" />
          <ul className="flex list-none flex-wrap justify-center gap-3 p-0 sm:gap-4" aria-label={t('home.showcase.listLabel')}>
            {TECHNOLOGIES.map((name, index) => (
              <li key={name}>
                <span
                  ref={(node) => {
                    itemRefs.current[index] = node;
                  }}
                  className="tech-name"
                  data-active={index === active ? 'true' : 'false'}
                >
                  {name}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
