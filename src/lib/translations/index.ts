import { de } from './de'
import { en } from './en'
import { fr } from './fr'
import { sw } from './sw'

export type Translations = typeof en
export type Locale = 'de' | 'en' | 'fr' | 'sw'

export const locales: Locale[] = ['de', 'en', 'fr', 'sw']
export const defaultLocale: Locale = 'de'

export const localeNames: Record<Locale, string> = {
  de: 'Deutsch',
  en: 'English',
  fr: 'Français',
  sw: 'Kiswahili',
}

const translations: Record<Locale, Translations> = {
  de: de as unknown as Translations,
  en,
  fr: fr as unknown as Translations,
  sw: sw as unknown as Translations,
}

export function getTranslation(locale: string): Translations {
  if (locale in translations) {
    return translations[locale as Locale]
  }
  return translations[defaultLocale]
}

export function isValidLocale(locale: string): locale is Locale {
  return locales.includes(locale as Locale)
}
