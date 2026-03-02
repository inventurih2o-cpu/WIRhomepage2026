'use client'

import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { TeamMemberCard } from '@/components/team/TeamMemberCard'
import { AmbassadorCard } from '@/components/team/AmbassadorCard'
import { coreTeam, ambassadors } from '@/content/data/team'
import { useTranslation } from '@/lib/TranslationContext'

export default function TeamPage() {
  const { t } = useTranslation()

  return (
    <>
      <Section>
        <SectionHeading
          title={t.team.title}
          subtitle={t.team.subtitle}
        />

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {coreTeam.map((member) => (
            <TeamMemberCard key={member.id} member={member} />
          ))}
        </div>
      </Section>

      <Section background="light">
        <SectionHeading
          title={t.team.ambassadorsTitle}
          subtitle={t.team.ambassadorsSubtitle}
        />

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {ambassadors.map((member) => (
            <AmbassadorCard key={member.id} member={member} />
          ))}
        </div>
      </Section>
    </>
  )
}
