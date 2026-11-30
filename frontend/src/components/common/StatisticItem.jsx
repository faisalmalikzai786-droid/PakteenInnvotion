import { CalendarDays, FolderCheck, Users } from 'lucide-react';

const ICONS = {
  calendar: CalendarDays,
  folderCheck: FolderCheck,
  users: Users,
};

export default function StatisticItem({ icon, displayValue, label }) {
  const Icon = ICONS[icon] ?? CalendarDays;

  return (
    <div className="flex min-w-0 flex-1 flex-col items-center px-2 py-1.5 text-center sm:px-3">
      <Icon className="mb-1.5 h-5 w-5 text-theme-icon sm:h-6 sm:w-6" strokeWidth={1.75} aria-hidden="true" />
      <p className="text-xl font-bold tabular-nums leading-none text-heading sm:text-2xl" dir="ltr">
        {displayValue}
      </p>
      <p className="mt-1 text-[0.7rem] font-medium text-muted sm:text-xs">{label}</p>
    </div>
  );
}
