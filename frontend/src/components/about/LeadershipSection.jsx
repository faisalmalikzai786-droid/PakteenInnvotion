import { useId } from 'react';
import { useTranslation } from 'react-i18next';
import SectionHeading from '../common/SectionHeading';
import ContentNotice from './ContentNotice';
import TeamMemberCard from './TeamMemberCard';
import { ABOUT_PAGE } from '../../data/aboutPage';

export default function LeadershipSection() {
  const { t } = useTranslation();
  const headingId = useId();
  const members = ABOUT_PAGE.leadership;

  return (
    <section className="bg-surface py-10 sm:py-12 lg:py-14" aria-labelledby={headingId}>
      <div className="container-hero">
        <SectionHeading id={headingId}>{t('aboutPage.leadershipHeading')}</SectionHeading>
        <ContentNotice messageKey="aboutPage.leadershipNotice" />
        {members.length > 0 ? (
          <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {members.map((member) => (
              <li key={member.id}>
                <TeamMemberCard member={member} />
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-body-text">{t('aboutPage.leadershipNotice')}</p>
        )}
      </div>
    </section>
  );
}
