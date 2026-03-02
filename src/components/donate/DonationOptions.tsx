'use client'

import { useState } from 'react'
import { Heart, RefreshCw, Package, Building2 } from 'lucide-react'
import { cn } from '@/lib/utils'

const options = [
  {
    id: 'onetime',
    icon: Heart,
    title: 'Einmalige Spende',
    description: 'Ein einmaliger Beitrag für sauberes Wasser.',
  },
  {
    id: 'recurring',
    icon: RefreshCw,
    title: 'Regelmäßige Spende',
    description: 'Patenschaft für einen Brunnen oder eine Ausbildung.',
  },
  {
    id: 'material',
    icon: Package,
    title: 'Sachspenden',
    description: 'Material und Ausrüstung für Projekte vor Ort.',
  },
  {
    id: 'corporate',
    icon: Building2,
    title: 'Unternehmenspartner',
    description: 'Drinkwater GiveWater Partnerschaft eingehen.',
  },
] as const

type OptionId = typeof options[number]['id']

export function DonationOptions() {
  const [selected, setSelected] = useState<OptionId>('onetime')

  return (
    <div>
      <h3 className="text-2xl font-bold text-center">Wie möchten Sie helfen?</h3>
      <p className="mt-2 text-center text-text-secondary">
        Wählen Sie die Art Ihrer Unterstützung.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {options.map((option) => (
          <button
            key={option.id}
            onClick={() => setSelected(option.id)}
            className={cn(
              'flex items-start gap-4 rounded-xl border-2 p-5 text-left transition-all',
              selected === option.id
                ? 'border-primary bg-primary-50 shadow-sm'
                : 'border-gray-100 bg-white hover:border-primary-light'
            )}
          >
            <div className={cn(
              'rounded-lg p-2',
              selected === option.id ? 'bg-primary text-white' : 'bg-gray-100 text-text-secondary'
            )}>
              <option.icon className="h-5 w-5" />
            </div>
            <div>
              <div className="font-bold">{option.title}</div>
              <div className="mt-1 text-sm text-text-secondary">{option.description}</div>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
