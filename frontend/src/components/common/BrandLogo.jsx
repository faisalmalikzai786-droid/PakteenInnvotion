import { useTranslation } from 'react-i18next';
import { BRAND } from '../../config/siteConfig';

const VARIANT_CLASS = {
  header:
    'h-14 w-auto max-w-[9.5rem] object-contain object-center sm:h-16 sm:max-w-[10.75rem] lg:h-[4.5rem] lg:max-w-[12rem]',
  mobile:
    'h-12 w-auto max-w-[8.5rem] object-contain object-center',
  footer:
    'h-auto w-[11rem] max-w-full object-contain object-left sm:w-[12.5rem]',
};

/**
 * Official Pakteen logo. The same dark-background mark is used in every theme.
 * Do not mirror in RTL. Do not recolor or crop calligraphy.
 */
export default function BrandLogo({
  variant = 'header',
  className = '',
  loading = 'eager',
  decoding = 'async',
}) {
  const { t } = useTranslation();
  const sizeClass = VARIANT_CLASS[variant] ?? VARIANT_CLASS.header;

  return (
    <img
      src={BRAND.logo}
      alt={t('common.logoAlt')}
      width={variant === 'footer' ? 220 : 148}
      height={variant === 'footer' ? 160 : 112}
      className={`brand-logo select-none ${sizeClass} ${className}`.trim()}
      loading={loading}
      decoding={decoding}
      draggable={false}
      data-logo-variant={variant}
    />
  );
}
