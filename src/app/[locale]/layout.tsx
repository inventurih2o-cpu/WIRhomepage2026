import { notFound } from 'next/navigation'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { TranslationProvider } from '@/lib/TranslationContext'
import { getTranslation, isValidLocale, locales } from '@/lib/translations'
import type { Locale } from '@/lib/translations'

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }))
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params

  if (!isValidLocale(locale)) {
    notFound()
  }

  const t = getTranslation(locale)

  return (
    <div lang={locale}>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-white"
      >
        {t.layout.skipToContent}
      </a>
      <TranslationProvider translations={t} locale={locale as Locale}>
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
      </TranslationProvider>
    </div>
  )
}
