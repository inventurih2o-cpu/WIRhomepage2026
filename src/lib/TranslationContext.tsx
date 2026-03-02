'use client'

import { createContext, useContext } from 'react'
import type { Translations, Locale } from './translations'

interface TranslationContextType {
  t: Translations
  locale: Locale
}

const TranslationContext = createContext<TranslationContextType | null>(null)

export function TranslationProvider({
  children,
  translations,
  locale,
}: {
  children: React.ReactNode
  translations: Translations
  locale: Locale
}) {
  return (
    <TranslationContext.Provider value={{ t: translations, locale }}>
      {children}
    </TranslationContext.Provider>
  )
}

export function useTranslation() {
  const context = useContext(TranslationContext)
  if (!context) {
    throw new Error('useTranslation must be used within a TranslationProvider')
  }
  return context
}
