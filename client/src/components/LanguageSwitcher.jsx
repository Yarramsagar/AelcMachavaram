import { Languages } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function LanguageSwitcher() {
  const { i18n, t } = useTranslation();
  const currentLanguage = i18n.language?.startsWith('te') ? 'te' : 'en';

  function changeLanguage(language) {
    i18n.changeLanguage(language);
    localStorage.setItem('aelc_language', language);
    document.documentElement.lang = language;
  }

  return (
    <div className="language-switcher" aria-label={t('language.label')}>
      <Languages size={18} />
      <button
        className={currentLanguage === 'en' ? 'active' : ''}
        type="button"
        onClick={() => changeLanguage('en')}
      >
        {t('language.english')}
      </button>
      <span>|</span>
      <button
        className={currentLanguage === 'te' ? 'active' : ''}
        type="button"
        onClick={() => changeLanguage('te')}
      >
        {t('language.telugu')}
      </button>
    </div>
  );
}
