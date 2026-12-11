import { useTranslation } from 'react-i18next';
import { getPublicContact } from '../../config/siteConfig';

export default function BusinessHours() {
  const { t } = useTranslation();
  const contact = getPublicContact();
  if (contact.hours.length === 0) return null;

  return (
    <section id="business-hours" className="about-band bg-background" aria-labelledby="business-hours-title">
      <div className="container-hero max-w-3xl">
        <h2 id="business-hours-title" className="text-2xl font-bold text-heading">
          {t('contactPage.hoursHeading')}
        </h2>
        {contact.timezone ? (
          <p className="mt-2 text-sm text-muted">{t('contactPage.timezone', { zone: contact.timezone })}</p>
        ) : null}
        <table className="mt-4 w-full border-collapse text-sm">
          <tbody>
            {contact.hours.map((row) => (
              <tr key={row.labelKey} className="border-b border-theme-border">
                <th scope="row" className="py-3 pe-4 text-start font-semibold text-heading">
                  {t(row.labelKey)}
                </th>
                <td className="py-3 text-body-text" dir="ltr">
                  {row.closed ? t('contactPage.closed') : `${row.open} – ${row.close}`}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
