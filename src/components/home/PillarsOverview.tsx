'use client'

import { Wrench, Droplets, Music } from 'lucide-react'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Card } from '@/components/ui/Card'
import { useTranslation } from '@/lib/TranslationContext'

export function PillarsOverview() {
  const { t, locale } = useTranslation()
  const localePath = (href: string) => `/${locale}${href}`

  const pillars = [
    {
      icon: Wrench,
      title: 'Culture of Maintenance',
      subtitle: t.home.pillar1Subtitle,
      description: t.home.pillar1Desc,
      href: '/kultur-der-wartung',
      color: 'text-success',
      bgColor: 'bg-green-50',
    },
    {
      icon: Droplets,
      title: 'Drinkwater GiveWater',
      subtitle: t.home.pillar2Subtitle,
      description: t.home.pillar2Desc,
      href: '/drinkwater-givewater',
      color: 'text-primary',
      bgColor: 'bg-primary-50',
    },
    {
      icon: Music,
      title: locale === 'de' ? 'Die Kraft der Musik' : t.nav.powerOfMusic,
      subtitle: t.home.pillar3Subtitle,
      description: t.home.pillar3Desc,
      href: '/kraft-der-musik',
      color: 'text-secondary',
      bgColor: 'bg-amber-50',
    },
  ]

  return (
    <Section id="saeulen" background="water" className="relative overflow-hidden">
      <SectionHeading
        title={t.home.pillarsTitle}
        subtitle={t.home.pillarsSubtitle}
      />

      <div className="grid gap-8 md:grid-cols-3">
        {pillars.map((pillar) => (
          <Card key={pillar.title} href={localePath(pillar.href)}>
            <div className={`inline-flex rounded-xl ${pillar.bgColor} p-3`}>
              <pillar.icon className={`h-7 w-7 ${pillar.color}`} />
            </div>
            <h3 className="mt-5 text-xl font-bold">{pillar.title}</h3>
            <p className="mt-1 text-sm font-medium text-text-secondary">
              {pillar.subtitle}
            </p>
            <p className="mt-4 text-text-secondary">{pillar.description}</p>
            <div className={`mt-6 text-sm font-semibold ${pillar.color}`}>
              {t.home.learnMore} &rarr;
            </div>
          </Card>
        ))}
      </div>
    </Section>
  )
}
