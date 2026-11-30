import { useTranslation } from 'react-i18next';
import StatisticItem from './StatisticItem';
import { COMPANY_OVERVIEW } from '../../data/companyOverview';

export default function CompanyStatistics({ statistics = COMPANY_OVERVIEW.statistics }) {
  const { t } = useTranslation();
  const ordered = [...statistics].sort((a, b) => a.order - b.order);

  return (
    <div
      className="mt-5 flex w-full max-w-md items-stretch sm:mt-6"
      dir="ltr"
      role="list"
      aria-label={t('home.about.statisticsLabel')}
    >
      {ordered.map((item, index) => (
        <div key={item.id} role="listitem" className="flex min-w-0 flex-1 items-stretch">
          {index > 0 ? (
            <span
              className="mx-1 hidden w-px shrink-0 self-stretch sm:mx-2 sm:block"
              style={{ backgroundColor: 'var(--theme-stat-divider)' }}
              aria-hidden="true"
            />
          ) : null}
          <StatisticItem
            icon={item.icon}
            displayValue={item.displayValue}
            label={t(item.labelKey)}
          />
        </div>
      ))}
    </div>
  );
}
