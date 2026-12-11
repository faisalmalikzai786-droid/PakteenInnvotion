import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { getPublicContact } from '../../config/siteConfig';

function telHref(phone) {
  return `tel:${String(phone).replace(/[^\d+]/g, '')}`;
}

export default function QuickContactCards() {
  const { t } = useTranslation();
  const contact = getPublicContact();
  const cards = [];

  if (contact.phones[0]) {
    cards.push({
      id: 'phone',
      icon: Phone,
      title: t('contactPage.cards.call'),
      value: contact.phones[0],
      href: telHref(contact.phones[0]),
      ltr: true,
    });
  }
  if (contact.emails[0]) {
    cards.push({
      id: 'email',
      icon: Mail,
      title: t('contactPage.cards.email'),
      value: contact.emails[0],
      href: `mailto:${contact.emails[0]}`,
      ltr: true,
    });
  }
  if (contact.addressKey && contact.directionsUrl) {
    cards.push({
      id: 'visit',
      icon: MapPin,
      title: t('contactPage.cards.visit'),
      value: t(contact.addressKey),
      href: contact.directionsUrl,
      external: true,
    });
  }
  if (contact.hours.length > 0) {
    const first = contact.hours[0];
    cards.push({
      id: 'hours',
      icon: Clock,
      title: t('contactPage.cards.hours'),
      value: t(first.labelKey),
      href: '#business-hours',
    });
  }

  if (cards.length === 0) return null;

  return (
    <section className="about-band bg-surface" aria-label={t('contactPage.cardsLabel')}>
      <div className="container-hero">
        <ul className="contact-quick-grid">
          {cards.map((card) => {
            const Icon = card.icon;
            return (
              <li key={card.id} className="min-w-0">
                <a
                  href={card.href}
                  className="contact-quick-card"
                  {...(card.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary dark:text-cyan">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="mt-3 block text-sm font-semibold text-heading">{card.title}</span>
                  <span className="mt-1 block text-sm text-body-text" dir={card.ltr ? 'ltr' : undefined}>
                    {card.value}
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
