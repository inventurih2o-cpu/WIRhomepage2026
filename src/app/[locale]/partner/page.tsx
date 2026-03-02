'use client'

import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { PartnerCard } from '@/components/partners/PartnerCard'
import { Button } from '@/components/ui/Button'
import { partners } from '@/content/data/partners'
import { Handshake, ArrowRight } from 'lucide-react'
import { useTranslation } from '@/lib/TranslationContext'

export default function PartnerPage() {
  const { t, locale } = useTranslation()
  const localePath = (href: string) => `/${locale}${href}`

  return (
    <>
      <Section>
        <SectionHeading
          title={t.partners.title}
          subtitle={t.partners.subtitle}
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {partners.map((partner) => (
            <PartnerCard key={partner.id} partner={partner} />
          ))}
        </div>
      </Section>

      <Section background="light">
        <div className="mx-auto max-w-3xl text-center">
          <Handshake className="mx-auto h-12 w-12 text-primary" />
          <h2 className="mt-4 text-3xl font-bold">{t.partners.becomePartnerTitle}</h2>
          <p className="mt-4 text-lg text-text-secondary">{t.partners.becomePartnerText}</p>
          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Button href={localePath('/spenden')} size="lg" className="gap-2">
              {t.partners.becomePartnerButton} <ArrowRight className="h-5 w-5" />
            </Button>
            <Button href="mailto:contact@waterisright.org" size="lg" variant="outline">
              {t.partners.contactButton}
            </Button>
          </div>
        </div>
      </Section>
    </>
  )
}
