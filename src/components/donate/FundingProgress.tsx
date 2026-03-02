'use client'

import { useEffect, useRef, useState } from 'react'
import { MapPin } from 'lucide-react'
import { formatCurrency } from '@/lib/utils'
import { Button } from '@/components/ui/Button'

type FundingProject = {
  title: string
  region: string
  goal: number
  current: number
}

const projects: FundingProject[] = [
  {
    title: 'Brunnen Kajiado County',
    region: 'Kenia',
    goal: 50000,
    current: 36000,
  },
  {
    title: 'Wassersystem Mombasa',
    region: 'Kenia',
    goal: 50000,
    current: 22500,
  },
  {
    title: 'Sanitäranlagen Dodoma',
    region: 'Tansania',
    goal: 35000,
    current: 28700,
  },
]

function ProgressBar({ percentage }: { percentage: number }) {
  const [width, setWidth] = useState(0)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setWidth(percentage), 100)
        }
      },
      { threshold: 0.3 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [percentage])

  return (
    <div ref={ref} className="h-3 w-full overflow-hidden rounded-full bg-gray-100">
      <div
        className="h-full rounded-full bg-gradient-to-r from-primary to-primary-light transition-all duration-1000 ease-out"
        style={{ width: `${width}%` }}
      />
    </div>
  )
}

export function FundingProgress() {
  return (
    <div className="space-y-6">
      <h3 className="text-2xl font-bold text-center">
        Projekt-Finanzierung
      </h3>
      <p className="text-center text-text-secondary">
        Sehen Sie, wie weit unsere aktuellen Projekte bereits finanziert sind.
      </p>

      {projects.map((project) => {
        const percentage = Math.round((project.current / project.goal) * 100)
        return (
          <div
            key={project.title}
            className="rounded-2xl bg-white p-6 shadow-sm border border-gray-100"
          >
            <div className="flex items-start justify-between">
              <div>
                <h4 className="font-bold">{project.title}</h4>
                <div className="mt-1 flex items-center gap-1 text-sm text-text-secondary">
                  <MapPin className="h-3.5 w-3.5" />
                  {project.region}
                </div>
              </div>
              <span className="text-2xl font-bold text-primary">{percentage}%</span>
            </div>

            <div className="mt-4">
              <ProgressBar percentage={percentage} />
            </div>

            <div className="mt-3 flex items-center justify-between text-sm text-text-secondary">
              <span>{formatCurrency(project.current)} von {formatCurrency(project.goal)}</span>
              <span>Fehlen noch: {formatCurrency(project.goal - project.current)}</span>
            </div>

            <div className="mt-4">
              <Button href="/spenden#formular" variant="outline" size="sm">
                Dieses Projekt unterstützen
              </Button>
            </div>
          </div>
        )
      })}
    </div>
  )
}
