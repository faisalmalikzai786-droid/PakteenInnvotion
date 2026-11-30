import { useEffect, useId, useRef, useState } from 'react';
import { ChevronDown, Globe } from 'lucide-react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { SUPPORTED_LOCALES } from '../../config/siteConfig';
import { swapLocaleInPath } from '../../utils/locale';

export default function LanguageSwitcher({ variant = 'desktop' }) {
  const { t } = useTranslation();
  const { locale } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const listId = useId();
  const current = SUPPORTED_LOCALES.find((item) => item.code === locale) ?? SUPPORTED_LOCALES[0];
  const isMobile = variant === 'mobile';

  useEffect(() => {
    function handlePointer(event) {
      if (!rootRef.current?.contains(event.target)) {
        setOpen(false);
      }
    }

    function handleKey(event) {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    }

    document.addEventListener('mousedown', handlePointer);
    document.addEventListener('touchstart', handlePointer);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handlePointer);
      document.removeEventListener('touchstart', handlePointer);
      document.removeEventListener('keydown', handleKey);
    };
  }, []);

  function selectLocale(code) {
    if (code === locale) {
      setOpen(false);
      return;
    }
    const nextPath = swapLocaleInPath(`${location.pathname}${location.search}`, code);
    navigate(nextPath);
    setOpen(false);
  }

  return (
    <div ref={rootRef} className={`relative ${isMobile ? 'w-full' : ''}`}>
      <button
        type="button"
        className={`inline-flex items-center gap-1.5 rounded-pill px-2.5 py-1.5 text-sm font-medium transition-colors duration-fast focus-visible:outline-none ${
          isMobile
            ? 'w-full justify-between border border-theme-border bg-surface text-heading'
            : 'text-white/90 hover:bg-white/10 hover:text-white'
        }`}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-label={t('common.selectLanguage')}
        onClick={() => setOpen((value) => !value)}
      >
        <span className="inline-flex items-center gap-1.5">
          <Globe className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{current.label}</span>
        </span>
        <ChevronDown
          className={`h-3.5 w-3.5 transition-transform duration-fast ${open ? 'rotate-180' : ''}`}
          aria-hidden="true"
        />
      </button>

      {open ? (
        <ul
          id={listId}
          role="listbox"
          aria-label={t('common.language')}
          className={`absolute z-dropdown min-w-[9.5rem] overflow-hidden rounded-xl border border-theme-border bg-surface py-1 text-heading shadow-soft ${
            isMobile ? 'inset-inline-0 top-full mt-2' : 'end-0 top-full mt-2'
          }`}
        >
          {SUPPORTED_LOCALES.map((item) => {
            const selected = item.code === locale;
            return (
              <li key={item.code} role="option" aria-selected={selected}>
                <button
                  type="button"
                  className={`flex w-full items-center px-3 py-2 text-start text-sm transition-colors duration-fast ${
                    selected ? 'bg-decoration font-semibold text-theme-icon' : 'hover:bg-off-white'
                  }`}
                  onClick={() => selectLocale(item.code)}
                >
                  {item.label}
                </button>
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}
