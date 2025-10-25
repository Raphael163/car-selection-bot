// useTranslation.ts

import { useMemo } from 'react';
import { translations, type Language, type TranslationKey } from './translations';

export const useTranslation = () => {
  const lang = useMemo<Language>(() => {
    const params = new URLSearchParams(window.location.search);
    const langParam = params.get('lang');
    return langParam === 'en' ? 'en' : 'ru';
  }, []);

  const t = (key: TranslationKey): any => {
    return translations[lang][key] || key;
  };

  return { t, lang };
};
