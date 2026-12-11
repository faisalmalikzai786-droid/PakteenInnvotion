import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

export default function ImageLightbox({ images, index, onClose, onIndex }) {
  const { t } = useTranslation();
  const dialogRef = useRef(null);
  const closeRef = useRef(null);
  const startX = useRef(null);
  const indexRef = useRef(index);
  const imagesRef = useRef(images);
  const onCloseRef = useRef(onClose);
  const onIndexRef = useRef(onIndex);
  const image = images[index];
  const total = images.length;

  useEffect(() => {
    indexRef.current = index;
    imagesRef.current = images;
    onCloseRef.current = onClose;
    onIndexRef.current = onIndex;
  }, [index, images, onClose, onIndex]);

  useEffect(() => {
    const previouslyFocused = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const step = (direction) => {
      const count = imagesRef.current.length;
      if (count < 2) return;
      const next = (indexRef.current + direction + count) % count;
      onIndexRef.current(next);
    };

    const onKey = (event) => {
      const rtl = document.documentElement.dir === 'rtl';
      if (event.key === 'Escape') {
        event.preventDefault();
        onCloseRef.current();
        return;
      }
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        step(rtl ? -1 : 1);
      }
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        step(rtl ? 1 : -1);
      }
      if (event.key !== 'Tab' || !dialogRef.current) return;
      const focusable = [...dialogRef.current.querySelectorAll('button:not([disabled])')];
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = previousOverflow;
      if (previouslyFocused instanceof HTMLElement) previouslyFocused.focus();
    };
  }, []);

  if (!image) return null;

  const stepFromButton = (direction) => {
    if (total < 2) return;
    onIndex((index + direction + total) % total);
  };

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={t('portfolioPage.lightboxLabel')}
      className="fixed inset-0 z-[80] flex items-center justify-center bg-[#151A21]/88 p-4 text-white"
      onPointerDown={(event) => {
        if (event.target.closest('button')) {
          startX.current = null;
          return;
        }
        startX.current = event.clientX;
      }}
      onPointerUp={(event) => {
        if (startX.current == null || total < 2) return;
        const delta = event.clientX - startX.current;
        startX.current = null;
        if (Math.abs(delta) < 48) return;
        const rtl = document.documentElement.dir === 'rtl';
        const direction = delta < 0 ? 1 : -1;
        stepFromButton(rtl ? -direction : direction);
      }}
    >
      <button
        ref={closeRef}
        type="button"
        className="absolute end-4 top-4 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 outline-none focus-visible:shadow-[var(--focus-ring)]"
        onClick={onClose}
      >
        <X className="h-5 w-5" aria-hidden="true" />
        <span className="sr-only">{t('portfolioPage.lightboxClose')}</span>
      </button>
      <button
        type="button"
        className="absolute start-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 outline-none focus-visible:shadow-[var(--focus-ring)] disabled:opacity-30 sm:start-6"
        onClick={() => stepFromButton(-1)}
        disabled={total < 2}
      >
        <ChevronLeft className="h-5 w-5 rtl:rotate-180" aria-hidden="true" />
        <span className="sr-only">{t('portfolioPage.lightboxPrev')}</span>
      </button>
      <figure className="flex max-h-full max-w-5xl flex-col items-center">
        <img
          src={image.src}
          alt={t(image.altKey)}
          className="max-h-[72vh] w-auto max-w-full object-contain"
          width="660"
          height="400"
        />
        <figcaption className="mt-3 text-sm" aria-live="polite">
          {t('portfolioPage.lightboxCounter', { current: index + 1, total })}
        </figcaption>
      </figure>
      <button
        type="button"
        className="absolute end-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 outline-none focus-visible:shadow-[var(--focus-ring)] disabled:opacity-30 sm:end-6"
        onClick={() => stepFromButton(1)}
        disabled={total < 2}
      >
        <ChevronRight className="h-5 w-5 rtl:rotate-180" aria-hidden="true" />
        <span className="sr-only">{t('portfolioPage.lightboxNext')}</span>
      </button>
    </div>
  );
}
