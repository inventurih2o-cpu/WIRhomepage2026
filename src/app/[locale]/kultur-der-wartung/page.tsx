'use client'

import { Wrench, GraduationCap, Users, ShieldCheck, Globe, TrendingUp, Handshake, BarChart3, BookOpen, Landmark } from 'lucide-react'
import { PillarHero } from '@/components/pillars/PillarHero'
import { PillarContent } from '@/components/pillars/PillarContent'
import { PillarCTA } from '@/components/pillars/PillarCTA'
import { Section } from '@/components/ui/Section'
import { useTranslation } from '@/lib/TranslationContext'

export default function CultureOfMaintenancePage() {
  const { t } = useTranslation()
  const cm = t.cultureOfMaintenance

  const contentBlocks = [
    { icon: <GraduationCap className="h-6 w-6 text-success" />, title: cm.block1Title, text: cm.block1Text },
    { icon: <BookOpen className="h-6 w-6 text-success" />, title: cm.block2Title, text: cm.block2Text },
    { icon: <ShieldCheck className="h-6 w-6 text-success" />, title: cm.block3Title, text: cm.block3Text },
    { icon: <Users className="h-6 w-6 text-success" />, title: cm.block4Title, text: cm.block4Text },
    { icon: <Globe className="h-6 w-6 text-success" />, title: cm.block5Title, text: cm.block5Text },
    { icon: <TrendingUp className="h-6 w-6 text-success" />, title: cm.block6Title, text: cm.block6Text },
    { icon: <Landmark className="h-6 w-6 text-success" />, title: cm.block7Title, text: cm.block7Text },
    { icon: <Handshake className="h-6 w-6 text-success" />, title: cm.block8Title, text: cm.block8Text },
  ]

  return (
    <>
      <PillarHero
        icon={<Wrench className="h-8 w-8 text-green-300" />}
        title={cm.heroTitle}
        subtitle={cm.heroSubtitle}
        description={cm.heroDescription}
        gradient="bg-gradient-to-br from-green-900 via-green-700 to-emerald-600"
      />

      <Section>
        <div className="mx-auto max-w-4xl">
          <div className="prose prose-lg mx-auto text-center text-text-secondary">
            <p dangerouslySetInnerHTML={{ __html: cm.introP1 }} />
            <p>{cm.introP2}</p>
          </div>

          <div className="mt-12 rounded-2xl bg-green-50 p-8 md:p-12">
            <div className="flex items-start gap-4">
              <BarChart3 className="mt-1 h-8 w-8 flex-shrink-0 text-success" />
              <div>
                <h3 className="text-xl font-bold">{cm.equationTitle}</h3>
                <p className="mt-2 text-text-secondary">{cm.equationText}</p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      <PillarContent blocks={contentBlocks} />

      <PillarCTA
        title={cm.ctaTitle}
        text={cm.ctaText}
        primaryAction={{ label: cm.ctaButton1, href: '/spenden' }}
        secondaryAction={{ label: cm.ctaButton2, href: '/#saeulen' }}
      />
    </>
  )
}
