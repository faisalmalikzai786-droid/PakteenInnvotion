import { useTranslation } from 'react-i18next';
import ContactHero from '../components/contact/ContactHero';
import QuickContactCards from '../components/contact/QuickContactCards';
import ContactPageForm from '../components/contact/ContactPageForm';
import ContactInformation from '../components/contact/ContactInformation';
import OfficeLocation from '../components/contact/OfficeLocation';
import BusinessHours from '../components/contact/BusinessHours';
import ContactFAQ from '../components/contact/ContactFAQ';
import ContactCTA from '../components/contact/ContactCTA';
import { usePageMeta } from '../hooks/usePageMeta';

export default function ContactPage() {
  const { t } = useTranslation();
  usePageMeta({
    title: t('contactPage.metaTitle'),
    description: t('contactPage.metaDescription'),
  });

  return (
    <div className="contact-page">
      <ContactHero />
      <QuickContactCards />
      <section className="about-band bg-background" aria-labelledby="contact-form-title">
        <div className="container-hero contact-main-grid">
          <div className="min-w-0">
            <h2 id="contact-form-title" className="text-2xl font-bold text-heading">
              {t('contactPage.formHeading')}
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-body-text">
              {t('contactPage.formIntro')}
            </p>
            <div className="mt-5">
              <ContactPageForm />
            </div>
          </div>
          <ContactInformation />
        </div>
      </section>
      <OfficeLocation />
      <BusinessHours />
      <ContactFAQ items={[]} />
      <ContactCTA />
    </div>
  );
}
