import { useParams } from 'react-router-dom';
import { getLocaleConfig } from '../config/siteConfig';

export function useLocaleDirection() {
  const { locale } = useParams();
  const config = getLocaleConfig(locale);
  return config.dir;
}
