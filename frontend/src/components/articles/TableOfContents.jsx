import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { getArticleHeadings } from '../../data/articles';

export default function TableOfContents({ article }) {
  const { t } = useTranslation();
  const headings = getArticleHeadings(article);
  const headingKey = headings.map((heading) => heading.id).join('|');
  const [activeId, setActiveId] = useState(headings[0]?.id || '');

  useEffect(() => {
    const nodes = headingKey
      .split('|')
      .filter(Boolean)
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    if (nodes.length < 2) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target?.id) setActiveId(visible.target.id);
      },
      { rootMargin: '-20% 0px -60% 0px', threshold: [0.2, 0.6] },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [headingKey]);

  if (headings.length < 2) return null;

  const jump = (id) => {
    const node = document.getElementById(id);
    if (!node) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    node.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    setActiveId(id);
  };

  const list = (
    <ol className="mt-3 space-y-1.5">
      {headings.map((heading) => (
        <li key={heading.id} className={heading.level === 3 ? 'ps-3' : ''}>
          <button
            type="button"
            className={[
              'w-full rounded-md px-2 py-1 text-start text-sm outline-none focus-visible:shadow-[var(--focus-ring)]',
              activeId === heading.id ? 'font-semibold text-primary dark:text-cyan' : 'text-body-text',
            ].join(' ')}
            onClick={() => jump(heading.id)}
            aria-current={activeId === heading.id ? 'location' : undefined}
          >
            {t(heading.textKey)}
          </button>
        </li>
      ))}
    </ol>
  );

  return (
    <>
      <nav className="article-toc hidden xl:block" aria-label={t('articlesPage.tocLabel')}>
        <p className="text-xs font-semibold uppercase tracking-wide text-primary dark:text-cyan">
          {t('articlesPage.tocLabel')}
        </p>
        {list}
      </nav>
      <details className="article-toc-mobile mb-6 rounded-2xl border border-theme-border bg-surface p-4 xl:hidden">
        <summary className="cursor-pointer text-sm font-semibold text-heading">
          {t('articlesPage.tocShow')}
        </summary>
        {list}
      </details>
    </>
  );
}
