import { Mail, MapPin, Phone } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { getPublicContact } from '../../config/siteConfig';
import ContactSocialLinks from './ContactSocialLinks';
import WhatsAppLink from './WhatsAppLink';

function telHref(phone) {
  return `tel:${String(phone).replace(/[^\d+]/g, '')}`;
}

export default function ContactInformation() {
  const { t } = useTranslation();
  const contact = getPublicContact();
  const hasDirectDetails = contact.phones.length > 0 || contact.emails.length > 0 || contact.addressKey;

  return (
    <aside className="contact-info-panel" aria-labelledby="contact-info-title">
      <h2 id="contact-info-title" className="text-2xl font-bold text-white">
        {t('contactPage.panelHeadline')}
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-[#D9DEE8]">{t('common.companyName')}</p>

      {hasDirectDetails ? (
        <ul className="mt-5 space-y-3 text-sm text-white">
          {contact.phones.map((phone) => (
            <li key={phone} className="flex items-start gap-2">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-cyan" aria-hidden="true" />
              <a href={telHref(phone)} className="underline-offset-4 hover:underline" dir="ltr">{phone}</a>
            </li>
          ))}
          {contact.emails.map((email) => (
            <li key={email} className="flex items-start gap-2">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-cyan" aria-hidden="true" />
              <a href={`mailto:${email}`} className="underline-offset-4 hover:underline" dir="ltr">{email}</a>
            </li>
          ))}
          {contact.addressKey ? (
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-cyan" aria-hidden="true" />
              <span>{t(contact.addressKey)}</span>
            </li>
          ) : null}
        </ul>
      ) : (
        <p className="mt-4 text-sm leading-relaxed text-[#D9DEE8]">
          {t('contactPage.detailsPending')}
        </p>
      )}

      <WhatsAppLink number={contact.whatsapp} />
      <ContactSocialLinks socials={contact.socials} />
    </aside>
  );
}
