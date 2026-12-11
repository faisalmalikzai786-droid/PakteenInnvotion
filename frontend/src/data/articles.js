/**
 * Articles catalog for the listing page and article detail pages.
 * There is no homepage articles section.
 *
 * A record is public only when status is "published" and isPlaceholder is not true.
 * The current records are development layout samples. They are not approved
 * articles, authors, dates, or company announcements.
 * Production pages exclude them. Future PHP/MySQL records can use the same fields.
 * A future sitemap should list getPublicArticles() only.
 */

export const READING_WORDS_PER_MINUTE = 180;

const COVER = '/assets/articles/article-cover-placeholder.svg';

function defineArticle(record) {
  return {
    authorId: null,
    featured: false,
    tags: [],
    relatedServiceIds: [],
    relatedArticleIds: [],
    publishedAt: null,
    updatedAt: null,
    socialImage: null,
    publicationStatus: record.status,
    coverImage: COVER,
    coverImageAltKey: 'articlesPage.coverAlt',
    blocks: [],
    ...record,
  };
}

export const ARTICLES = [
  defineArticle({
    id: 'sample-reading',
    slug: 'sample-reading-layout',
    categoryId: 'software',
    titleKey: 'articlesPage.samples.reading.title',
    excerptKey: 'articlesPage.samples.reading.excerpt',
    seoTitleKey: 'articlesPage.samples.reading.title',
    seoDescriptionKey: 'articlesPage.samples.reading.excerpt',
    tags: ['layout', 'reading'],
    displayOrder: 1,
    status: 'draft',
    isPlaceholder: true,
    blocks: [
      { type: 'paragraph', textKey: 'articlesPage.samples.reading.p1' },
      { type: 'heading', level: 2, id: 'overview', textKey: 'articlesPage.samples.reading.h2' },
      { type: 'paragraph', textKey: 'articlesPage.samples.reading.p2' },
      { type: 'heading', level: 3, id: 'detail', textKey: 'articlesPage.samples.reading.h3' },
      { type: 'list', ordered: false, itemKeys: ['articlesPage.samples.reading.li1', 'articlesPage.samples.reading.li2'] },
      { type: 'list', ordered: true, itemKeys: ['articlesPage.samples.reading.ol1', 'articlesPage.samples.reading.ol2'] },
      { type: 'quote', textKey: 'articlesPage.samples.reading.quote' },
      { type: 'callout', textKey: 'articlesPage.samples.reading.callout' },
      { type: 'inlineCode', code: 'estimateReadingMinutes(text)' },
      { type: 'code', code: 'const minutes = Math.max(1, Math.round(words / 180));' },
      { type: 'image', src: COVER, altKey: 'articlesPage.coverAlt', captionKey: 'articlesPage.samples.reading.caption' },
      {
        type: 'table',
        headerKeys: ['articlesPage.samples.reading.th1', 'articlesPage.samples.reading.th2'],
        rowKeys: [['articlesPage.samples.reading.td1', 'articlesPage.samples.reading.td2']],
      },
      { type: 'link', internal: true, href: 'services', textKey: 'articlesPage.samples.reading.serviceLink' },
    ],
  }),
  defineArticle({
    id: 'sample-website',
    slug: 'sample-website-layout',
    categoryId: 'website',
    titleKey: 'articlesPage.samples.website.title',
    excerptKey: 'articlesPage.samples.website.excerpt',
    seoTitleKey: 'articlesPage.samples.website.title',
    seoDescriptionKey: 'articlesPage.samples.website.excerpt',
    tags: ['layout'],
    displayOrder: 2,
    status: 'draft',
    isPlaceholder: true,
    blocks: [
      { type: 'paragraph', textKey: 'articlesPage.samples.website.p1' },
      { type: 'heading', level: 2, id: 'structure', textKey: 'articlesPage.samples.website.h2' },
      { type: 'paragraph', textKey: 'articlesPage.samples.website.p2' },
    ],
  }),
  defineArticle({
    id: 'sample-mobile',
    slug: 'sample-mobile-layout',
    categoryId: 'mobile',
    titleKey: 'articlesPage.samples.mobile.title',
    excerptKey: 'articlesPage.samples.mobile.excerpt',
    seoTitleKey: 'articlesPage.samples.mobile.title',
    seoDescriptionKey: 'articlesPage.samples.mobile.excerpt',
    tags: ['layout'],
    displayOrder: 3,
    status: 'draft',
    isPlaceholder: true,
    blocks: [
      { type: 'paragraph', textKey: 'articlesPage.samples.mobile.p1' },
    ],
  }),
  defineArticle({
    id: 'sample-search',
    slug: 'sample-search-layout',
    categoryId: 'software',
    titleKey: 'articlesPage.samples.search.title',
    excerptKey: 'articlesPage.samples.search.excerpt',
    seoTitleKey: 'articlesPage.samples.search.title',
    seoDescriptionKey: 'articlesPage.samples.search.excerpt',
    tags: ['search'],
    displayOrder: 4,
    status: 'draft',
    isPlaceholder: true,
    blocks: [
      { type: 'paragraph', textKey: 'articlesPage.samples.search.p1' },
      { type: 'heading', level: 2, id: 'find', textKey: 'articlesPage.samples.search.h2' },
      { type: 'paragraph', textKey: 'articlesPage.samples.search.p2' },
    ],
  }),
  defineArticle({
    id: 'sample-fifth',
    slug: 'sample-fifth-layout',
    categoryId: 'website',
    titleKey: 'articlesPage.samples.fifth.title',
    excerptKey: 'articlesPage.samples.fifth.excerpt',
    seoTitleKey: 'articlesPage.samples.fifth.title',
    seoDescriptionKey: 'articlesPage.samples.fifth.excerpt',
    tags: ['reading'],
    displayOrder: 5,
    status: 'draft',
    isPlaceholder: true,
    blocks: [
      { type: 'paragraph', textKey: 'articlesPage.samples.fifth.p1' },
      { type: 'heading', level: 2, id: 'more', textKey: 'articlesPage.samples.fifth.h2' },
      { type: 'paragraph', textKey: 'articlesPage.samples.fifth.p2' },
    ],
  }),
];

export function isPublicArticle(article) {
  return Boolean(article) && article.status === 'published' && article.isPlaceholder !== true;
}

function byDisplayOrder(a, b) {
  return a.displayOrder - b.displayOrder;
}

export function getPublicArticles() {
  return ARTICLES.filter(isPublicArticle).sort(byDisplayOrder);
}

/** Development includes labeled samples. Production returns published articles only. */
export function getVisibleArticles() {
  const source = import.meta.env.DEV ? ARTICLES : getPublicArticles();
  return [...source].sort(byDisplayOrder);
}

export function getArticleBySlug(slug) {
  const article = ARTICLES.find((item) => item.slug === slug) ?? null;
  if (!article) return null;
  if (isPublicArticle(article)) return article;
  if (import.meta.env.DEV && article.isPlaceholder) return article;
  return null;
}

export function getApprovedFeaturedArticle() {
  return getPublicArticles().find((article) => article.featured) ?? null;
}

export function getCategoryIds(articles) {
  const ids = [];
  articles.forEach((article) => {
    if (article.categoryId && !ids.includes(article.categoryId)) ids.push(article.categoryId);
  });
  return ids;
}

export function getArticleHeadings(article) {
  return (article.blocks || []).filter(
    (block) => block.type === 'heading' && (block.level === 2 || block.level === 3) && block.id && block.textKey,
  );
}

export function collectBodyText(article, translate) {
  const parts = [];
  (article.blocks || []).forEach((block) => {
    if (block.textKey) parts.push(translate(block.textKey));
    (block.itemKeys || []).forEach((key) => parts.push(translate(key)));
    (block.headerKeys || []).forEach((key) => parts.push(translate(key)));
    (block.rowKeys || []).forEach((row) => row.forEach((key) => parts.push(translate(key))));
  });
  return parts.join(' ');
}

export function countWords(text) {
  const trimmed = String(text || '').normalize('NFC').trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).filter(Boolean).reduce((sum, token) => {
    if (token.length > 24) return sum + Math.ceil(token.length / 5);
    return sum + 1;
  }, 0);
}

export function estimateReadingMinutes(text, wordsPerMinute = READING_WORDS_PER_MINUTE) {
  const words = countWords(text);
  if (words === 0) return 0;
  return Math.max(1, Math.round(words / wordsPerMinute));
}

export function getRelatedArticles(article, limit = 3) {
  const pool = getVisibleArticles().filter((item) => item.id !== article.id);
  const score = (item) => {
    let value = 0;
    if (item.categoryId && item.categoryId === article.categoryId) value += 4;
    const shared = (item.tags || []).filter((tag) => (article.tags || []).includes(tag)).length;
    value += shared;
    if ((article.relatedArticleIds || []).includes(item.id) && isPublicArticle(item)) value += 8;
    return value;
  };
  const publishedTime = (item) => {
    const parsed = Date.parse(item.publishedAt || '');
    return Number.isNaN(parsed) ? 0 : parsed;
  };

  return pool
    .map((item) => ({ item, score: score(item) }))
    .filter((entry) => entry.score > 0)
    .sort((a, b) => (
      b.score - a.score
      || publishedTime(b.item) - publishedTime(a.item)
      || a.item.displayOrder - b.item.displayOrder
    ))
    .slice(0, limit)
    .map((entry) => entry.item);
}

/**
 * BlogPosting data is returned only for a published article with a real date.
 * Draft samples never receive structured data.
 */
export function buildArticleJsonLd(article, { headline, description, url, locale, breadcrumbs }) {
  if (!isPublicArticle(article) || !article.publishedAt) return null;
  const posting = {
    '@type': 'BlogPosting',
    headline,
    description,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt || article.publishedAt,
    inLanguage: locale,
    mainEntityOfPage: url,
  };
  if (article.socialImage || article.coverImage) {
    posting.image = article.socialImage || article.coverImage;
  }
  const graph = [posting];
  if (breadcrumbs?.length) {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbs.map((item, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: item.name,
        item: item.url,
      })),
    });
  }
  return { '@context': 'https://schema.org', '@graph': graph };
}
