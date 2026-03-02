'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ShieldCheck, GraduationCap, Wrench, School, Droplets } from 'lucide-react'
import { useTranslation } from '@/lib/TranslationContext'

const impactLevels = [
  {
    amount: 25,
    icon: ShieldCheck,
    color: 'from-emerald-50 to-emerald-100',
    iconColor: 'text-emerald-600',
  },
  {
    amount: 50,
    icon: GraduationCap,
    color: 'from-blue-50 to-blue-100',
    iconColor: 'text-blue-600',
  },
  {
    amount: 100,
    icon: Wrench,
    color: 'from-amber-50 to-amber-100',
    iconColor: 'text-amber-600',
  },
  {
    amount: 500,
    icon: School,
    color: 'from-purple-50 to-purple-100',
    iconColor: 'text-purple-600',
  },
  {
    amount: 1000,
    icon: Droplets,
    color: 'from-primary-50 to-sky-100',
    iconColor: 'text-primary',
  },
] as const

export function ImpactCalculator() {
  const { t } = useTranslation()
  const d = t.donate
  const [selected, setSelected] = useState(1)

  return (
    <div className="rounded-2xl bg-white p-6 shadow-lg border border-gray-100 md:p-10">
      <h3 className="text-2xl font-bold text-center">{d.impactTitle}</h3>
      <p className="mt-2 text-center text-text-secondary">{d.impactSubtitle}</p>

      {/* Amount buttons */}
      <div className="mt-8 flex flex-wrap justify-center gap-2">
        {impactLevels.map((level, i) => (
          <button
            key={level.amount}
            onClick={() => setSelected(i)}
            className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-all ${
              selected === i
                ? 'bg-primary text-white shadow-md scale-105'
                : 'bg-gray-100 text-text-secondary hover:bg-primary-50 hover:text-primary'
            }`}
          >
            {level.amount} €
          </button>
        ))}
      </div>

      {/* Impact card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={selected}
          initial={{ opacity: 0, y: 15, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -10, scale: 0.97 }}
          transition={{ duration: 0.3 }}
          className={`mt-8 rounded-2xl bg-gradient-to-br ${impactLevels[selected].color} p-8 text-center`}
        >
          {(() => {
            const Icon = impactLevels[selected].icon
            return <Icon className={`mx-auto h-12 w-12 ${impactLevels[selected].iconColor}`} />
          })()}
          <div className="mt-4 text-3xl font-bold">
            {impactLevels[selected].amount} €
          </div>
          <div className="mt-3 text-lg font-medium text-gray-800">
            {d.impactExamples[selected]}
          </div>
        </motion.div>
      </AnimatePresence>

      <p className="mt-6 text-center text-sm text-text-secondary">
        {d.impactNote}
      </p>
    </div>
  )
}
