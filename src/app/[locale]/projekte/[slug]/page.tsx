'use client'

import { useParams } from 'next/navigation'
import { projects } from '@/content/data/projects'
import { Section } from '@/components/ui/Section'
import { Button } from '@/components/ui/Button'
import { Calendar, MapPin, Users, ArrowLeft } from 'lucide-react'
import { formatNumber, formatCurrency } from '@/lib/utils'
import { useTranslation } from '@/lib/TranslationContext'

export default function ProjectDetailPage() {
  const params = useParams()
  const slug = params.slug as string
  const { t, locale } = useTranslation()
  const p = t.projects
  const localePath = (href: string) => `/${locale}${href}`

  const project = projects.find((proj) => proj.slug === slug)

  if (!project) {
    return (
      <Section>
        <div className="text-center py-12">
          <p className="text-text-secondary">{p.noProjects}</p>
        </div>
      </Section>
    )
  }

  const percentage = project.fundingGoal && project.fundingCurrent
    ? Math.round((project.fundingCurrent / project.fundingGoal) * 100)
    : null

  const dateLocaleMap: Record<string, string> = {
    de: 'de-DE', en: 'en-US', fr: 'fr-FR', sw: 'sw-KE',
  }

  return (
    <>
      <Section>
        <div className="mx-auto max-w-3xl">
          <Button href={localePath('/projekte')} variant="ghost" className="mb-6 gap-2">
            <ArrowLeft className="h-4 w-4" /> {p.backToProjects}
          </Button>

          <h1 className="text-3xl font-bold md:text-4xl">{project.title}</h1>

          <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-text-secondary">
            <div className="flex items-center gap-1">
              <Calendar className="h-4 w-4" />
              {new Date(project.date).toLocaleDateString(dateLocaleMap[locale] || 'de-DE', {
                day: 'numeric',
                month: 'long',
                year: 'numeric',
              })}
            </div>
            {project.region && (
              <div className="flex items-center gap-1">
                <MapPin className="h-4 w-4" />
                {project.region}, {project.country}
              </div>
            )}
            {project.impactPeople && (
              <div className="flex items-center gap-1">
                <Users className="h-4 w-4" />
                {formatNumber(project.impactPeople)} {p.people}
              </div>
            )}
          </div>

          <div className="mt-8 aspect-video rounded-2xl bg-gradient-to-br from-primary-light/20 to-primary/10">
            <div className="flex h-full items-center justify-center text-primary/20 text-6xl font-bold">
              WIR
            </div>
          </div>

          <div className="prose prose-lg mt-8">
            <p>{project.description}</p>
          </div>

          {percentage !== null && project.fundingGoal && project.fundingCurrent && (
            <div className="mt-10 rounded-2xl bg-primary-50 p-6 md:p-8">
              <h3 className="text-lg font-bold">{p.projectFunding}</h3>
              <div className="mt-4 flex items-center justify-between">
                <span className="text-text-secondary">
                  {formatCurrency(project.fundingCurrent)} {p.of} {formatCurrency(project.fundingGoal)}
                </span>
                <span className="text-2xl font-bold text-primary">{percentage}%</span>
              </div>
              <div className="mt-3 h-4 w-full overflow-hidden rounded-full bg-white">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-primary to-primary-light"
                  style={{ width: `${percentage}%` }}
                />
              </div>
              <div className="mt-4">
                <Button href={localePath('/spenden')} size="md">
                  {p.supportProject}
                </Button>
              </div>
            </div>
          )}

          {project.tags.length > 0 && (
            <div className="mt-8 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-text-secondary"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </Section>
    </>
  )
}
