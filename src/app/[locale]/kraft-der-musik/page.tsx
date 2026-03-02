'use client'

import { Music, Mic2, Plane, Presentation, CalendarDays, Users, Sparkles, Heart } from 'lucide-react'
import { PillarHero } from '@/components/pillars/PillarHero'
import { PillarContent } from '@/components/pillars/PillarContent'
import { PillarCTA } from '@/components/pillars/PillarCTA'
import { Section } from '@/components/ui/Section'
import { useTranslation } from '@/lib/TranslationContext'

export default function KraftDerMusikPage() {
  const { t } = useTranslation()
  const pm = t.powerOfMusic

  const contentBlocks = [
    { icon: <Music className="h-6 w-6 text-secondary" />, title: pm.block1Title, text: pm.block1Text },
    { icon: <Mic2 className="h-6 w-6 text-secondary" />, title: pm.block2Title, text: pm.block2Text },
    { icon: <Plane className="h-6 w-6 text-secondary" />, title: pm.block3Title, text: pm.block3Text },
    { icon: <Presentation className="h-6 w-6 text-secondary" />, title: pm.block4Title, text: pm.block4Text },
    { icon: <CalendarDays className="h-6 w-6 text-secondary" />, title: pm.block5Title, text: pm.block5Text },
    { icon: <Users className="h-6 w-6 text-secondary" />, title: pm.block6Title, text: pm.block6Text },
  ]

  return (
    <>
      <PillarHero
        icon={<Music className="h-8 w-8 text-amber-300" />}
        title={pm.heroTitle}
        subtitle={pm.heroSubtitle}
        description={pm.heroDescription}
        gradient="bg-gradient-to-br from-amber-900 via-amber-700 to-yellow-600"
      />

      <Section>
        <div className="mx-auto max-w-4xl">
          <div className="prose prose-lg mx-auto text-center text-text-secondary">
            <p dangerouslySetInnerHTML={{ __html: pm.introP1 }} />
          </div>

          <div className="mt-12 rounded-2xl bg-gradient-to-br from-amber-50 to-yellow-50 p-8 md:p-12">
            <div className="flex items-start gap-4">
              <Sparkles className="mt-1 h-8 w-8 flex-shrink-0 text-secondary" />
              <div>
                <h3 className="text-xl font-bold">{pm.bridgeTitle}</h3>
                <p className="mt-2 text-text-secondary">{pm.bridgeText}</p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      <PillarContent blocks={contentBlocks} />

      <Section background="light">
        <div className="mx-auto max-w-4xl text-center">
          <Heart className="mx-auto h-10 w-10 text-secondary" />
          <h2 className="mt-4 text-3xl font-bold">{pm.interplayTitle}</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-text-secondary">
            {pm.interplayText}
          </p>
        </div>
      </Section>

      <PillarCTA
        title={pm.ctaTitle}
        text={pm.ctaText}
        primaryAction={{ label: pm.ctaButton1, href: '/projekte' }}
        secondaryAction={{ label: pm.ctaButton2, href: '/spenden' }}
      />
    </>
  )
}
