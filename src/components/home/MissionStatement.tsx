'use client'

import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { AnimatedCounter } from '@/components/ui/AnimatedCounter'
import { useTranslation } from '@/lib/TranslationContext'

export function MissionStatement() {
  const { t } = useTranslation()

  return (
    <Section id="mission" background="light" className="relative overflow-hidden">
      {/* Blob decoration */}
      <div className="blob-decoration blob-decoration-1" />
      {/* Dot pattern */}
      <div className="dot-pattern absolute right-0 top-10 h-48 w-48" />

      <SectionHeading
        title={t.home.missionTitle}
        subtitle={t.home.missionSubtitle}
      />

      <div className="relative mx-auto max-w-4xl">
        <div className="prose prose-lg mx-auto text-center text-text-secondary">
          <p>{t.home.missionP1}</p>
          <p>{t.home.missionP2}</p>
        </div>
      </div>

      <div className="relative mt-16 grid grid-cols-2 gap-8 md:grid-cols-4">
        <AnimatedCounter end={5000000} suffix="+" label={t.home.missionCounter1Label} />
        <AnimatedCounter end={2011} prefix="" label={t.home.missionCounter2Label} duration={1500} />
        <AnimatedCounter end={40} suffix="%" label={t.home.missionCounter3Label} />
        <AnimatedCounter end={3} label={t.home.missionCounter4Label} duration={1000} />
      </div>
    </Section>
  )
}
