'use client'

import { Section } from '@/components/ui/Section'
import { Button } from '@/components/ui/Button'
import { Wrench, Droplets, Music, ArrowRight } from 'lucide-react'
import { useTranslation } from '@/lib/TranslationContext'

export function PartnershipCTA() {
  const { t, locale } = useTranslation()
  const localePath = (href: string) => `/${locale}${href}`

  return (
    <Section background="water" className="relative overflow-hidden">
      {/* Blob decorations */}
      <div className="blob-decoration blob-decoration-2" style={{ background: '#0a3d6b' }} />
      <div className="blob-decoration blob-decoration-3" style={{ background: '#0077B6' }} />

      <div className="relative mx-auto max-w-4xl text-center">
        <h2 className="text-3xl font-bold text-[#0a3d6b] md:text-4xl">
          {t.home.ctaTitle}
        </h2>

        <p className="mx-auto mt-6 max-w-3xl text-lg text-text-secondary">
          {t.home.ctaDescription}
        </p>

        <div className="mt-10 grid gap-6 text-left sm:grid-cols-3">
          {[
            { icon: Music, text: t.home.ctaPillar1 },
            { icon: Droplets, text: t.home.ctaPillar2 },
            { icon: Wrench, text: t.home.ctaPillar3 },
          ].map((item) => (
            <div key={item.text} className="flex gap-3 rounded-xl bg-white/40 p-4 backdrop-blur-sm border border-[rgba(0,207,255,0.2)]">
              <item.icon className="mt-1 h-5 w-5 flex-shrink-0 text-primary" />
              <p className="text-sm text-text-primary">{item.text}</p>
            </div>
          ))}
        </div>

        <p className="mx-auto mt-10 max-w-2xl text-text-secondary">
          {t.home.ctaFooter}
        </p>

        <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <Button
            href={localePath('/spenden')}
            size="lg"
            variant="secondary"
            className="gap-2"
          >
            {t.home.ctaButton1} <ArrowRight className="h-5 w-5" />
          </Button>
          <Button
            href="mailto:contact@waterisright.org"
            size="lg"
            variant="outline"
            className="border-primary-dark text-primary-dark hover:bg-primary-dark hover:text-white"
          >
            {t.home.ctaButton2}
          </Button>
        </div>
      </div>
    </Section>
  )
}
