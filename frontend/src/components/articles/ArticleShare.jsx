import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Check, Link2, Share2 } from 'lucide-react';

export default function ArticleShare() {
  const { t } = useTranslation();
  const [copied, setCopied] = useState(false);
  const copyTimer = useRef(0);

  useEffect(() => () => window.clearTimeout(copyTimer.current), []);
  const [canNativeShare] = useState(
    () => typeof navigator !== 'undefined' && typeof navigator.share === 'function',
  );

  const url = typeof window !== 'undefined' ? window.location.href : '';
  const encoded = encodeURIComponent(url);

  const copyLink = async () => {
    const ok = await copyText(url);
    setCopied(ok);
    if (!ok) return;
    window.clearTimeout(copyTimer.current);
    copyTimer.current = window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="mt-5">
      <p className="text-xs font-semibold uppercase tracking-wide text-muted">{t('articlesPage.shareLabel')}</p>
      <div className="mt-2 flex flex-wrap gap-2">
        <ShareLink href={`https://www.facebook.com/sharer/sharer.php?u=${encoded}`} label={t('articlesPage.shareFacebook')} />
        <ShareLink href={`https://www.linkedin.com/sharing/share-offsite/?url=${encoded}`} label={t('articlesPage.shareLinkedIn')} />
        <ShareLink href={`https://wa.me/?text=${encoded}`} label={t('articlesPage.shareWhatsApp')} />
        <button
          type="button"
          className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-theme-border px-3 text-sm font-semibold text-heading outline-none focus-visible:shadow-[var(--focus-ring)]"
          onClick={copyLink}
        >
          {copied ? <Check className="h-4 w-4" aria-hidden="true" /> : <Link2 className="h-4 w-4" aria-hidden="true" />}
          {copied ? t('articlesPage.shareCopied') : t('articlesPage.shareCopy')}
        </button>
        {canNativeShare ? (
          <button
            type="button"
            className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-theme-border px-3 text-sm font-semibold text-heading outline-none focus-visible:shadow-[var(--focus-ring)]"
            onClick={() => navigator.share({ url, title: document.title }).catch(() => {})}
          >
            <Share2 className="h-4 w-4" aria-hidden="true" />
            {t('articlesPage.shareNative')}
          </button>
        ) : null}
      </div>
      <p className="sr-only" aria-live="polite">{copied ? t('articlesPage.shareCopied') : ''}</p>
    </div>
  );
}

async function copyText(value) {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(value);
      return true;
    }
  } catch {
    // Fall through to the selection fallback when the clipboard API is blocked.
  }
  const field = document.createElement('textarea');
  field.value = value;
  field.setAttribute('readonly', '');
  field.style.position = 'fixed';
  field.style.insetInlineStart = '-9999px';
  document.body.appendChild(field);
  field.select();
  let ok = false;
  try {
    ok = document.execCommand('copy');
  } catch {
    ok = false;
  }
  field.remove();
  return ok;
}

function ShareLink({ href, label }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex min-h-10 items-center rounded-full border border-theme-border px-3 text-sm font-semibold text-heading outline-none focus-visible:shadow-[var(--focus-ring)]"
    >
      {label}
    </a>
  );
}
