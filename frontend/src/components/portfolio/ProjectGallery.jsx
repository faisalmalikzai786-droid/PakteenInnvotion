import { useId, useState } from 'react';
import { useTranslation } from 'react-i18next';
import ContentNotice from '../about/ContentNotice';
import ImageLightbox from './ImageLightbox';

export default function ProjectGallery({ project }) {
  const { t } = useTranslation();
  const headingId = useId();
  const images = project.galleryImages || [];
  const [activeIndex, setActiveIndex] = useState(null);
  if (images.length === 0) return null;

  return (
    <section className="about-band bg-surface" aria-labelledby={headingId}>
      <div className="container-hero">
        <h2 id={headingId} className="text-2xl font-bold text-heading">
          {t('portfolioPage.galleryHeading')}
        </h2>
        {project.isPlaceholder ? <ContentNotice messageKey="portfolioPage.galleryPlaceholder" /> : null}
        <ul className="mt-5 grid gap-4 sm:grid-cols-2">
          {images.map((image, index) => (
            <li key={`${image.src}-${index}`}>
              <button
                type="button"
                className="block w-full overflow-hidden rounded-2xl border border-theme-border bg-background outline-none focus-visible:shadow-[var(--focus-ring)]"
                onClick={() => setActiveIndex(index)}
              >
                <img
                  src={image.src}
                  alt={t(image.altKey)}
                  width="660"
                  height="400"
                  loading="lazy"
                  decoding="async"
                  className="h-auto w-full object-contain"
                />
                <span className="sr-only">
                  {t('portfolioPage.openImage', { current: index + 1 })}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      {activeIndex !== null ? (
        <ImageLightbox
          images={images}
          index={activeIndex}
          onClose={() => setActiveIndex(null)}
          onIndex={setActiveIndex}
        />
      ) : null}
    </section>
  );
}
