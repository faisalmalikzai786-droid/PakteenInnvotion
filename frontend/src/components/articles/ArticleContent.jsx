import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { buildLocalizedPath } from '../../config/siteConfig';

function safeExternalHref(value) {
  try {
    const url = new URL(value);
    if (url.protocol === 'https:' || url.protocol === 'http:') return url.href;
  } catch {
    return null;
  }
  return null;
}

export default function ArticleContent({ article, contentRef }) {
  const { t } = useTranslation();
  const { locale } = useParams();

  return (
    <div ref={contentRef} className="article-prose mx-auto w-full max-w-[740px]">
      {(article.blocks || []).map((block, index) => {
        const key = `${block.type}-${block.id || block.textKey || index}`;
        if (block.type === 'paragraph' && block.textKey) {
          return <p key={key}>{t(block.textKey)}</p>;
        }
        if (block.type === 'heading' && block.textKey && block.id) {
          const Tag = block.level === 3 ? 'h3' : 'h2';
          return <Tag key={key} id={block.id}>{t(block.textKey)}</Tag>;
        }
        if (block.type === 'list' && block.itemKeys?.length) {
          const ListTag = block.ordered ? 'ol' : 'ul';
          return (
            <ListTag key={key}>
              {block.itemKeys.map((itemKey) => <li key={itemKey}>{t(itemKey)}</li>)}
            </ListTag>
          );
        }
        if (block.type === 'quote' && block.textKey) {
          return <blockquote key={key}>{t(block.textKey)}</blockquote>;
        }
        if (block.type === 'callout' && block.textKey) {
          return <aside key={key} className="article-callout">{t(block.textKey)}</aside>;
        }
        if (block.type === 'inlineCode' && block.code) {
          return <p key={key}><code>{block.code}</code></p>;
        }
        if (block.type === 'code' && block.code) {
          return (
            <pre key={key}>
              <code>{block.code}</code>
            </pre>
          );
        }
        if (block.type === 'image' && block.src) {
          return (
            <figure key={key}>
              <img src={block.src} alt={block.altKey ? t(block.altKey) : ''} width="1200" height="750" loading="lazy" decoding="async" />
              {block.captionKey ? <figcaption>{t(block.captionKey)}</figcaption> : null}
            </figure>
          );
        }
        if (block.type === 'table' && block.headerKeys?.length) {
          return (
            <div key={key} className="article-table-wrap">
              <table>
                <thead>
                  <tr>
                    {block.headerKeys.map((headerKey) => <th key={headerKey} scope="col">{t(headerKey)}</th>)}
                  </tr>
                </thead>
                <tbody>
                  {(block.rowKeys || []).map((row) => (
                    <tr key={row.join('|')}>
                      {row.map((cellKey) => <td key={cellKey}>{t(cellKey)}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        }
        if (block.type === 'link' && block.textKey) {
          if (block.internal && block.href && !block.href.includes('://')) {
            return (
              <p key={key}>
                <Link to={buildLocalizedPath(locale, block.href)}>{t(block.textKey)}</Link>
              </p>
            );
          }
          const href = safeExternalHref(block.href);
          if (!href) return null;
          return (
            <p key={key}>
              <a href={href} rel="noopener noreferrer" target="_blank">{t(block.textKey)}</a>
            </p>
          );
        }
        return null;
      })}
    </div>
  );
}
