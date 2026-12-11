import { useEffect } from 'react';
import { SUPPORTED_LOCALES } from '../config/siteConfig';

function upsertMeta(attribute, key, content) {
  let node = document.head.querySelector(`meta[${attribute}="${key}"]`);
  const created = !node;
  if (!node) {
    node = document.createElement('meta');
    node.setAttribute(attribute, key);
    document.head.appendChild(node);
  }
  const previous = node.getAttribute('content');
  node.setAttribute('content', content);
  return () => {
    if (created) node.remove();
    else if (previous == null) node.removeAttribute('content');
    else node.setAttribute('content', previous);
  };
}

/**
 * Title, description, and robots for the current article.
 * Canonical, Open Graph, hreflang, and JSON-LD are added only for a public article.
 * This app is a client-rendered Vite bundle, so crawlers that do not run JavaScript
 * still see the default tags in index.html.
 */
export function useArticleMeta({
  title,
  description,
  indexable = false,
  path,
  image,
  jsonLd,
}) {
  useEffect(() => {
    const previousTitle = document.title;
    if (title) document.title = title;

    const cleanups = [];
    if (description) cleanups.push(upsertMeta('name', 'description', description));
    cleanups.push(upsertMeta('name', 'robots', indexable ? 'index,follow' : 'noindex,nofollow'));

    const origin = window.location.origin;
    if (indexable && path) {
      const canonicalHref = `${origin}${path}`;
      const canonical = document.createElement('link');
      canonical.rel = 'canonical';
      canonical.href = canonicalHref;
      document.head.appendChild(canonical);
      cleanups.push(() => canonical.remove());

      cleanups.push(upsertMeta('property', 'og:title', title || ''));
      cleanups.push(upsertMeta('property', 'og:description', description || ''));
      cleanups.push(upsertMeta('property', 'og:type', 'article'));
      cleanups.push(upsertMeta('property', 'og:url', canonicalHref));
      if (image) cleanups.push(upsertMeta('property', 'og:image', `${origin}${image}`));

      SUPPORTED_LOCALES.forEach((locale) => {
        const alternate = document.createElement('link');
        alternate.rel = 'alternate';
        alternate.hreflang = locale.code;
        alternate.href = `${origin}/${locale.code}${path.replace(/^\/[^/]+/, '')}`;
        document.head.appendChild(alternate);
        cleanups.push(() => alternate.remove());
      });
    }

    if (indexable && jsonLd) {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify(jsonLd);
      document.head.appendChild(script);
      cleanups.push(() => script.remove());
    }

    return () => {
      document.title = previousTitle;
      cleanups.forEach((cleanup) => cleanup());
    };
  }, [title, description, indexable, path, image, jsonLd]);
}
