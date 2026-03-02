import Link from 'next/link'
import type { Project } from '@/lib/types'
import { Calendar, MapPin, Users } from 'lucide-react'
import { formatNumber } from '@/lib/utils'
import { cn } from '@/lib/utils'

type ProjectCardProps = {
  project: Project
}

const statusLabels: Record<Project['status'], { label: string; color: string }> = {
  active: { label: 'Aktiv', color: 'bg-success/10 text-success' },
  completed: { label: 'Abgeschlossen', color: 'bg-gray-100 text-text-secondary' },
  planned: { label: 'Geplant', color: 'bg-primary-50 text-primary' },
}

export function ProjectCard({ project }: ProjectCardProps) {
  const status = statusLabels[project.status]

  return (
    <Link
      href={`/projekte/${project.slug}`}
      className="group block rounded-2xl bg-white p-6 shadow-sm border border-gray-100 transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
    >
      {/* Project image */}
      <div className="aspect-video rounded-lg overflow-hidden bg-gradient-to-br from-primary-light/20 to-primary/10">
        {project.images[0] ? (
          <img src={project.images[0]} alt={project.title} className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" />
        ) : (
          <div className="flex h-full items-center justify-center text-primary/20 text-4xl font-bold">
            WIR
          </div>
        )}
      </div>

      <div className="mt-4">
        {/* Status badge */}
        <span className={cn('inline-block rounded-full px-3 py-1 text-xs font-medium', status.color)}>
          {status.label}
        </span>

        <h3 className="mt-3 text-lg font-bold group-hover:text-primary transition-colors">
          {project.title}
        </h3>

        <p className="mt-2 text-sm text-text-secondary line-clamp-2">
          {project.description}
        </p>

        {/* Meta info */}
        <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-text-secondary">
          <div className="flex items-center gap-1">
            <Calendar className="h-3.5 w-3.5" />
            {new Date(project.date).toLocaleDateString('de-DE', {
              day: 'numeric',
              month: 'short',
              year: 'numeric',
            })}
          </div>
          {project.region && (
            <div className="flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5" />
              {project.region}, {project.country}
            </div>
          )}
          {project.impactPeople && (
            <div className="flex items-center gap-1">
              <Users className="h-3.5 w-3.5" />
              {formatNumber(project.impactPeople)} Menschen
            </div>
          )}
        </div>

        {/* Funding progress */}
        {project.fundingGoal && project.fundingCurrent && (
          <div className="mt-4">
            <div className="flex justify-between text-xs text-text-secondary">
              <span>{Math.round((project.fundingCurrent / project.fundingGoal) * 100)}% finanziert</span>
            </div>
            <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-gray-100">
              <div
                className="h-full rounded-full bg-primary"
                style={{ width: `${(project.fundingCurrent / project.fundingGoal) * 100}%` }}
              />
            </div>
          </div>
        )}
      </div>
    </Link>
  )
}
