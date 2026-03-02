'use client'

import { useState } from 'react'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { ProjectCard } from '@/components/projects/ProjectCard'
import { ProjectFilter } from '@/components/projects/ProjectFilter'
import { Button } from '@/components/ui/Button'
import { projects } from '@/content/data/projects'
import { Mail } from 'lucide-react'
import { useTranslation } from '@/lib/TranslationContext'

export default function ProjektePage() {
  const [filter, setFilter] = useState('all')
  const { t } = useTranslation()
  const p = t.projects

  const filtered = filter === 'all'
    ? projects
    : projects.filter((proj) => proj.status === filter)

  return (
    <>
      <Section>
        <SectionHeading
          title={p.title}
          subtitle={p.subtitle}
        />

        <div className="mb-10">
          <ProjectFilter active={filter} onChange={setFilter} />
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="text-center text-text-secondary py-12">
            {p.noProjects}
          </p>
        )}
      </Section>

      <Section background="light">
        <div className="mx-auto max-w-2xl text-center">
          <Mail className="mx-auto h-10 w-10 text-primary" />
          <h2 className="mt-4 text-2xl font-bold">{p.newsletterTitle}</h2>
          <p className="mt-2 text-text-secondary">{p.newsletterSubtitle}</p>
          <form className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <input
              type="email"
              placeholder={p.newsletterPlaceholder}
              className="rounded-lg border border-gray-200 px-4 py-3 text-sm focus:border-primary focus:ring-1 focus:ring-primary sm:w-72"
              required
            />
            <Button type="submit" size="md">
              {p.newsletterButton}
            </Button>
          </form>
        </div>
      </Section>
    </>
  )
}
