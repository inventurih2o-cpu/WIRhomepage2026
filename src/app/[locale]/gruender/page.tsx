'use client'

import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Button } from '@/components/ui/Button'
import { Music, Globe, Heart, Award, Mic2, Users, Handshake, ArrowRight } from 'lucide-react'
import { useTranslation } from '@/lib/TranslationContext'

export default function GruenderPage() {
  const { t, locale } = useTranslation()
  const f = t.founder
  const localePath = (href: string) => `/${locale}${href}`

  const milestones = [
    { year: f.milestone1Year, title: f.milestone1Title, description: f.milestone1Desc },
    { year: f.milestone2Year, title: f.milestone2Title, description: f.milestone2Desc },
    { year: f.milestone3Year, title: f.milestone3Title, description: f.milestone3Desc },
    { year: f.milestone4Year, title: f.milestone4Title, description: f.milestone4Desc },
    { year: f.milestone5Year, title: f.milestone5Title, description: f.milestone5Desc },
  ]

  const roles = [
    { icon: <Music className="h-7 w-7 text-secondary" />, title: f.role1Title, description: f.role1Desc },
    { icon: <Globe className="h-7 w-7 text-primary" />, title: f.role2Title, description: f.role2Desc },
    { icon: <Heart className="h-7 w-7 text-red-500" />, title: f.role3Title, description: f.role3Desc },
    { icon: <Handshake className="h-7 w-7 text-success" />, title: f.role4Title, description: f.role4Desc },
  ]

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: 'url(/images/hero/about.jpeg)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-text-primary/90 via-text-primary/70 to-primary-dark/60" />

        <div className="relative mx-auto max-w-7xl px-6 py-24 md:py-32 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-medium uppercase tracking-wider text-primary-light">
              {f.heroLabel}
            </p>
            <h1 className="mt-3 text-4xl font-bold text-white sm:text-5xl lg:text-6xl">
              {f.heroName}
            </h1>
            <p className="mt-2 text-xl text-secondary">{f.heroSubtitle}</p>
            <p className="mt-6 max-w-2xl text-lg text-white/80">{f.heroDescription}</p>
          </div>
        </div>
      </section>

      {/* Roles */}
      <Section>
        <SectionHeading title={f.rolesTitle} subtitle={f.rolesSubtitle} />

        <div className="grid gap-8 sm:grid-cols-2">
          {roles.map((role) => (
            <div key={role.title} className="flex gap-5 rounded-2xl bg-white p-6 shadow-sm border border-gray-100">
              <div className="flex-shrink-0">
                <div className="rounded-xl bg-gray-50 p-3">{role.icon}</div>
              </div>
              <div>
                <h3 className="text-lg font-bold">{role.title}</h3>
                <p className="mt-2 text-text-secondary">{role.description}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Timeline */}
      <Section background="light">
        <SectionHeading title={f.timelineTitle} subtitle={f.timelineSubtitle} />

        <div className="mx-auto max-w-3xl">
          <div className="relative border-l-2 border-primary-light pl-8">
            {milestones.map((milestone, i) => (
              <div key={milestone.year} className={`relative pb-10 ${i === milestones.length - 1 ? 'pb-0' : ''}`}>
                <div className="absolute -left-[25px] flex h-4 w-4 items-center justify-center rounded-full bg-primary ring-4 ring-white">
                  <div className="h-2 w-2 rounded-full bg-white" />
                </div>

                <div className="rounded-xl bg-white p-6 shadow-sm border border-gray-100">
                  <span className="inline-block rounded-full bg-primary-50 px-3 py-1 text-xs font-bold text-primary">
                    {milestone.year}
                  </span>
                  <h3 className="mt-3 text-lg font-bold">{milestone.title}</h3>
                  <p className="mt-2 text-text-secondary">{milestone.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Quote */}
      <Section background="primary">
        <div className="mx-auto max-w-3xl text-center">
          <Mic2 className="mx-auto h-10 w-10 text-primary-light" />
          <blockquote className="mt-6 text-2xl font-medium italic md:text-3xl">
            &ldquo;{f.quoteText}&rdquo;
          </blockquote>
          <p className="mt-4 text-white/70">{f.quoteAuthor}</p>
        </div>
      </Section>

      {/* Network */}
      <Section>
        <div className="mx-auto max-w-4xl text-center">
          <Users className="mx-auto h-10 w-10 text-primary" />
          <h2 className="mt-4 text-3xl font-bold">{f.networkTitle}</h2>
          <p className="mt-4 text-lg text-text-secondary">{f.networkText}</p>
          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Button href={localePath('/team')} variant="outline" className="gap-2">
              {f.meetTeam} <ArrowRight className="h-4 w-4" />
            </Button>
            <Button href={localePath('/kraft-der-musik')} variant="ghost" className="gap-2">
              {f.powerOfMusic} <Music className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </Section>

      {/* CTA */}
      <Section background="light">
        <div className="mx-auto max-w-3xl text-center">
          <Award className="mx-auto h-10 w-10 text-secondary" />
          <h2 className="mt-4 text-3xl font-bold">{f.visionTitle}</h2>
          <p className="mt-4 text-text-secondary">{f.visionText}</p>
          <div className="mt-8">
            <Button href={localePath('/spenden')} size="lg" className="gap-2">
              {f.supportNow} <ArrowRight className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </Section>
    </>
  )
}
