/**
 * Compact navy service icons matching the reference line-art style.
 * Stroke-based Lucide icons for consistent weight across the seven cards.
 */
import {
  Code2,
  Headphones,
  Layout,
  Mail,
  Monitor,
  Palette,
  Search,
  Server,
  Smartphone,
  Wrench,
} from 'lucide-react';

const ICON_MAP = {
  software: Monitor,
  website: Code2,
  mobile: Smartphone,
  hosting: Server,
  email: Mail,
  branding: Palette,
  support: Headphones,
  layout: Layout,
  search: Search,
  wrench: Wrench,
};

export default function ServiceIcon({ name, className = '' }) {
  const Icon = ICON_MAP[name] ?? Monitor;

  return (
    <Icon
      className={`h-6 w-6 shrink-0 text-theme-icon sm:h-7 sm:w-7 ${className}`}
      strokeWidth={1.7}
      aria-hidden="true"
      focusable="false"
    />
  );
}
