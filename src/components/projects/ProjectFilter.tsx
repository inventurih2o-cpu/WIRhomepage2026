'use client'

import { cn } from '@/lib/utils'

type ProjectFilterProps = {
  active: string
  onChange: (filter: string) => void
}

const filters = [
  { id: 'all', label: 'Alle' },
  { id: 'active', label: 'Aktiv' },
  { id: 'completed', label: 'Abgeschlossen' },
  { id: 'planned', label: 'Geplant' },
]

export function ProjectFilter({ active, onChange }: ProjectFilterProps) {
  return (
    <div className="flex flex-wrap justify-center gap-2">
      {filters.map((filter) => (
        <button
          key={filter.id}
          onClick={() => onChange(filter.id)}
          className={cn(
            'rounded-full px-5 py-2 text-sm font-medium transition-all',
            active === filter.id
              ? 'bg-primary text-white shadow-sm'
              : 'bg-gray-100 text-text-secondary hover:bg-primary-50 hover:text-primary'
          )}
        >
          {filter.label}
        </button>
      ))}
    </div>
  )
}
