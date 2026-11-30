import { useTranslation } from 'react-i18next';
import { BRAND } from '../../config/siteConfig';
import { useTheme } from '../../hooks/useTheme';

const VARIANT_CLASS = {
  header:
    'h-14 w-auto max-w-[9.5rem] object-contain object-center sm:h-16 sm:max-w-[10.75rem] lg:h-[4.5rem] lg:max-w-[12rem]',
  mobile:
    'h-12 w-auto max-w-[8.5rem] object-contain object-center',
  footer:
    'h-auto w-[11rem] max-w-full object-contain object-left sm:w-[12.5rem]',
};

/**
 * Official Pakteen logo — theme-aware for header/mobile; dark asset for footer.
 * JPEG sources include solid mattes; surfaces should match BRAND.logoMatte.
 * Do not mirror in RTL. Do not recolor or crop calligraphy.
 */
export default function BrandLogo({
  variant = 'header',
  className = '',
  forceTheme = null,
  loading = 'eager',
  decoding = 'async',
}) {
  const { t } = useTranslation();
  const { theme, isDark } = useTheme();

  const resolvedTheme =
    forceTheme === 'light' || forceTheme === 'dark'
      ? forceTheme
      : variant === 'footer'
        ? 'dark'
        : theme === 'dark' || isDark
          ? 'dark'
          : 'light';

  const src = resolvedTheme === 'dark' ? BRAND.logos.dark : BRAND.logos.light;
  const sizeClass = VARIANT_CLASS[variant] ?? VARIANT_CLASS.header;

  return (
    <img
      src={src}
      alt={t('common.logoAlt')}
      width={variant === 'footer' ? 220 : 148}
      height={variant === 'footer' ? 160 : 112}
      className={`brand-logo select-none ${sizeClass} ${className}`.trim()}
      loading={loading}
      decoding={decoding}
      draggable={false}
      data-logo-theme={resolvedTheme}
      data-logo-variant={variant}
    />
  );
}
