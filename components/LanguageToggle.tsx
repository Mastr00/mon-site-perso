import { useLanguage } from '../context/LanguageContext';

export default function LanguageToggle() {
  const { locale, toggleLanguage } = useLanguage();
  return (
    <button
      type="button"
      className="lang-toggle"
      onClick={toggleLanguage}
      aria-label={locale === 'fr' ? 'Switch to English' : 'Passer en français'}
      lang={locale === 'fr' ? 'en' : 'fr'}
    >
      {locale === 'fr' ? 'EN' : 'FR'}
    </button>
  );
}
