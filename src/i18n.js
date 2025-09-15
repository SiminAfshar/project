import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import fa from './locals/fa.json';
import en from './locals/en.json';

i18n
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: en },
      fa: { translation: fa },
    },
    lng: 'fa',             
    fallbackLng: 'en',     
    interpolation: { escapeValue: false }
  });

export default i18n;
