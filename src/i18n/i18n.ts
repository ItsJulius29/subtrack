import i18next from 'i18next'
import { initReactI18next } from 'react-i18next'
import es from './locales/es.json'
import en from './locales/en.json'

const STORAGE_KEY = 'subtrack:lang'
const stored = localStorage.getItem(STORAGE_KEY)
const browserLang = navigator.language.startsWith('es') ? 'es' : 'en'

i18next.use(initReactI18next).init({
  resources: { es: { translation: es }, en: { translation: en } },
  lng: stored ?? browserLang,
  fallbackLng: 'en',
  interpolation: { escapeValue: false },
})

i18next.on('languageChanged', (lng) => localStorage.setItem(STORAGE_KEY, lng))

export default i18next
