import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import { en } from '../locales/en'
import { uz } from '../locales/uz'

const savedLanguage =
  typeof window !== 'undefined' ? window.localStorage.getItem('travelx-admin-lang') : null

const resources = {
  en: { translation: en },
  uz: { translation: uz },
}

i18n.use(initReactI18next).init({
  resources,
  lng: savedLanguage && savedLanguage in resources ? savedLanguage : 'en',
  fallbackLng: 'en',
  interpolation: {
    escapeValue: false,
  },
})

export default i18n
