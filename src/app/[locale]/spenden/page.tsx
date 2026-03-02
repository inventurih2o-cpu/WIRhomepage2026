'use client'

import { Section } from '@/components/ui/Section'
import { ImpactCalculator } from '@/components/donate/ImpactCalculator'
import { FundingProgress } from '@/components/donate/FundingProgress'
import { WaterDropTree } from '@/components/donate/WaterDropTree'
import { DonationOptions } from '@/components/donate/DonationOptions'
import { DonationForm } from '@/components/donate/DonationForm'
import { Button } from '@/components/ui/Button'
import { Mail, Phone, FileCheck } from 'lucide-react'
import { CONTACT } from '@/lib/constants'
import { useTranslation } from '@/lib/TranslationContext'

export default function SpendenPage() {
  const { t } = useTranslation()
  const d = t.donate

  return (
    <>
      <Section background="primary">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-4xl font-bold sm:text-5xl">{d.heroTitle}</h1>
          <p className="mt-2 text-xl text-white/80">{d.heroSubtitle}</p>
          <p className="mt-6 text-lg text-white/70">{d.heroText}</p>
        </div>
      </Section>

      <Section>
        <div className="mx-auto max-w-2xl">
          <ImpactCalculator />
        </div>
      </Section>

      <Section background="light">
        <div className="mx-auto max-w-3xl">
          <DonationOptions />
        </div>
      </Section>

      <Section>
        <div className="grid gap-10 lg:grid-cols-2">
          <FundingProgress />
          <WaterDropTree />
        </div>
      </Section>

      <Section background="light">
        <div className="mx-auto max-w-2xl">
          <DonationForm />
        </div>
      </Section>

      <Section background="light">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold">{d.taxExemptTitle}</h2>
          <p className="mt-4 text-text-secondary">{d.taxExemptText}</p>
          <div className="mt-6">
            <a
              href="/dokumente/Freistellungsbescheid-2025.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 font-medium text-white transition-colors hover:bg-primary/90"
            >
              <FileCheck className="h-5 w-5" />
              {d.taxExemptLink}
            </a>
          </div>
        </div>
      </Section>

      <Section>
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold">{d.questionsTitle}</h2>
          <p className="mt-4 text-text-secondary">{d.questionsText}</p>
          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Button href={`mailto:${CONTACT.email}`} variant="outline" className="gap-2">
              <Mail className="h-4 w-4" />
              {CONTACT.email}
            </Button>
            <Button href={`tel:${CONTACT.phone}`} variant="ghost" className="gap-2">
              <Phone className="h-4 w-4" />
              {CONTACT.phone}
            </Button>
          </div>
        </div>
      </Section>
    </>
  )
}
