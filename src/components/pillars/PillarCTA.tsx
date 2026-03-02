'use client'

import { Section } from '@/components/ui/Section'
import { Button } from '@/components/ui/Button'
import { ArrowRight } from 'lucide-react'
import { useTranslation } from '@/lib/TranslationContext'

type PillarCTAProps = {
  title: string
  text: string
  primaryAction: { label: string; href: string }
  secondaryAction?: { label: string; href: string }
}

export function PillarCTA({ title, text, primaryAction, secondaryAction }: PillarCTAProps) {
  const { locale } = useTranslation()
  const localePath = (href: string) => `/${locale}${href}`

  return (
    <Section background="light">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="text-3xl font-bold md:text-4xl">{title}</h2>
        <p className="mt-4 text-lg text-text-secondary">{text}</p>
        <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <Button href={localePath(primaryAction.href)} size="lg" className="gap-2">
            {primaryAction.label} <ArrowRight className="h-5 w-5" />
          </Button>
          {secondaryAction && (
            <Button href={localePath(secondaryAction.href)} size="lg" variant="outline">
              {secondaryAction.label}
            </Button>
          )}
        </div>
      </div>
    </Section>
  )
}
