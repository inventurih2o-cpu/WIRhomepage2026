'use client'

import { Droplets, Building2, GlassWater, CircleDollarSign, Leaf, Award, TrendingUp, Heart } from 'lucide-react'
import { PillarHero } from '@/components/pillars/PillarHero'
import { PillarContent } from '@/components/pillars/PillarContent'
import { PillarCTA } from '@/components/pillars/PillarCTA'
import { Section } from '@/components/ui/Section'
import { useTranslation } from '@/lib/TranslationContext'

export default function DrinkwaterGivewaterPage() {
  const { t } = useTranslation()
  const dg = t.drinkwaterGivewater

  const contentBlocks = [
    { icon: <GlassWater className="h-6 w-6 text-primary" />, title: dg.block1Title, text: dg.block1Text },
    { icon: <Building2 className="h-6 w-6 text-primary" />, title: dg.block2Title, text: dg.block2Text },
    { icon: <CircleDollarSign className="h-6 w-6 text-primary" />, title: dg.block3Title, text: dg.block3Text },
    { icon: <Leaf className="h-6 w-6 text-primary" />, title: dg.block4Title, text: dg.block4Text },
    { icon: <Award className="h-6 w-6 text-primary" />, title: dg.block5Title, text: dg.block5Text },
    { icon: <TrendingUp className="h-6 w-6 text-primary" />, title: dg.block6Title, text: dg.block6Text },
  ]

  return (
    <>
      <PillarHero
        icon={<Droplets className="h-8 w-8 text-primary-light" />}
        title={dg.heroTitle}
        subtitle={dg.heroSubtitle}
        description={dg.heroDescription}
        gradient="bg-gradient-to-br from-primary-dark via-primary to-sky-500"
      />

      <Section>
        <div className="mx-auto max-w-4xl">
          <div className="prose prose-lg mx-auto text-center text-text-secondary">
            <p dangerouslySetInnerHTML={{ __html: dg.introP1 }} />
            <p>{dg.introP2}</p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            <div className="rounded-2xl bg-primary-50 p-8">
              <GlassWater className="h-8 w-8 text-primary" />
              <h3 className="mt-4 text-2xl font-bold">{dg.card1Title}</h3>
              <p className="mt-2 text-text-secondary">{dg.card1Text}</p>
            </div>
            <div className="rounded-2xl bg-primary-50 p-8">
              <Heart className="h-8 w-8 text-primary" />
              <h3 className="mt-4 text-2xl font-bold">{dg.card2Title}</h3>
              <p className="mt-2 text-text-secondary">{dg.card2Text}</p>
            </div>
          </div>
        </div>
      </Section>

      <PillarContent blocks={contentBlocks} />

      <PillarCTA
        title={dg.ctaTitle}
        text={dg.ctaText}
        primaryAction={{ label: dg.ctaButton1, href: '/spenden' }}
        secondaryAction={{ label: dg.ctaButton2, href: 'mailto:contact@waterisright.org' }}
      />
    </>
  )
}
