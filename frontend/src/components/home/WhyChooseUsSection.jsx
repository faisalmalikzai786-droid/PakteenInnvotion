import { useId } from 'react';
import { useTranslation } from 'react-i18next';
import { CalendarCheck, Headset, Lightbulb, MonitorSmartphone, ShieldCheck, Target } from 'lucide-react';
import SectionLabel from '../common/SectionLabel';
import ContentNotice from '../about/ContentNotice';

const ADVANTAGES = [
  { id: 'customer', icon: Target },
  { id: 'creative', icon: Lightbulb },
  { id: 'quality', icon: ShieldCheck },
  { id: 'responsive', icon: MonitorSmartphone },
  { id: 'support', icon: Headset },
  { id: 'deadlines', icon: CalendarCheck },
];

export default function WhyChooseUsSection() {
  const { t } = useTranslation();
  const headingId = useId();

  return (
    <section className="bg-transparent py-14 sm:py-16 lg:py-24" aria-labelledby={headingId}>
      <div className="container-hero">
        <div className="mx-auto max-w-3xl text-center">
          <SectionLabel>{t('home.why.label')}</SectionLabel>
          <h2 id={headingId} className="mt-3 text-[clamp(1.7rem,2vw+1rem,2.6rem)] font-bold text-heading">
            {t('home.why.heading')}
          </h2>
        </div>
        <div className="mt-4 flex justify-center text-center">
          <ContentNotice messageKey="home.why.notice" />
        </div>
        <ul className="mt-8 grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-3">
          {ADVANTAGES.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.id} className="why-card rounded-2xl p-5">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" strokeWidth={1.7} aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-lg font-bold leading-snug text-heading">{t(`home.why.items.${item.id}`)}</h3>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
