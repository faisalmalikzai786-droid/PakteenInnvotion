import { useTranslation } from 'react-i18next';

export default function AuthorProfile({ author }) {
  const { t } = useTranslation();
  if (!author?.verified || !author.name) return null;

  return (
    <section className="about-band bg-surface" aria-labelledby="article-author">
      <div className="container-hero flex max-w-3xl gap-4">
        {author.photo ? (
          <img src={author.photo} alt="" width="72" height="72" className="h-[72px] w-[72px] rounded-full object-cover" />
        ) : null}
        <div>
          <h2 id="article-author" className="text-lg font-bold text-heading">{author.name}</h2>
          {author.roleKey ? <p className="text-sm text-primary dark:text-cyan">{t(author.roleKey)}</p> : null}
          {author.bioKey ? <p className="mt-2 text-sm leading-relaxed text-body-text">{t(author.bioKey)}</p> : null}
        </div>
      </div>
    </section>
  );
}
