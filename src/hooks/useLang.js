import { useLocalStorage } from './useLocalStorage'
import { TRANSLATIONS, QUOTES_BY_LANG, TECHNIQUES_BY_LANG, LANGUAGES } from '../i18n'

export function useLang() {
  const [lang, setLang] = useLocalStorage('overload-lang', 'EN')
  const t = TRANSLATIONS[lang] || TRANSLATIONS.EN
  const quotes = QUOTES_BY_LANG[lang] || QUOTES_BY_LANG.EN
  const techniques = TECHNIQUES_BY_LANG[lang] || TECHNIQUES_BY_LANG.EN
  return { lang, setLang, t, quotes, techniques, LANGUAGES }
}
