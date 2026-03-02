'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Droplets, Users, Home } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { IMPACT_FACTOR_DAYS_PER_EURO } from '@/lib/constants'
import { formatNumber } from '@/lib/utils'

const presetAmounts = [5, 25, 50, 100, 500, 1000]

export function ImpactCalculator() {
  const [amount, setAmount] = useState(25)
  const [customMode, setCustomMode] = useState(false)

  const days = Math.round(amount * IMPACT_FACTOR_DAYS_PER_EURO)
  const people = Math.max(1, Math.round(days / 365))
  const families = Math.max(1, Math.round(days / 120))

  return (
    <div className="rounded-2xl bg-white p-6 shadow-lg border border-gray-100 md:p-10">
      <h3 className="text-2xl font-bold text-center">
        Ihr Beitrag macht den Unterschied
      </h3>
      <p className="mt-2 text-center text-text-secondary">
        Bewegen Sie den Regler und sehen Sie sofort, was Ihre Spende bewirkt.
      </p>

      {/* Slider */}
      <div className="mt-8">
        <div className="flex items-center justify-between">
          <span className="text-sm text-text-secondary">5 &euro;</span>
          <span className="text-3xl font-bold text-primary">{formatNumber(amount)} &euro;</span>
          <span className="text-sm text-text-secondary">2.500 &euro;</span>
        </div>
        <input
          type="range"
          min={5}
          max={2500}
          step={1}
          value={amount}
          onChange={(e) => {
            setAmount(Number(e.target.value))
            setCustomMode(true)
          }}
          className="mt-3 w-full cursor-pointer accent-primary"
          aria-label="Spendenbetrag wählen"
        />
      </div>

      {/* Preset buttons */}
      <div className="mt-4 flex flex-wrap justify-center gap-2">
        {presetAmounts.map((preset) => (
          <button
            key={preset}
            onClick={() => { setAmount(preset); setCustomMode(false) }}
            className={`rounded-full px-4 py-2 text-sm font-medium transition-all ${
              amount === preset && !customMode
                ? 'bg-primary text-white shadow-sm'
                : 'bg-gray-100 text-text-secondary hover:bg-primary-50 hover:text-primary'
            }`}
          >
            {preset} &euro;
          </button>
        ))}
        <button
          onClick={() => setCustomMode(true)}
          className={`rounded-full px-4 py-2 text-sm font-medium transition-all ${
            customMode
              ? 'bg-primary text-white shadow-sm'
              : 'bg-gray-100 text-text-secondary hover:bg-primary-50 hover:text-primary'
          }`}
        >
          Frei
        </button>
      </div>

      {/* Impact visualization */}
      <AnimatePresence mode="wait">
        <motion.div
          key={amount}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
          className="mt-8 grid gap-4 sm:grid-cols-3"
        >
          <div className="rounded-xl bg-primary-50 p-5 text-center">
            <Droplets className="mx-auto h-8 w-8 text-primary" />
            <div className="mt-2 text-2xl font-bold text-primary">
              {formatNumber(days)}
            </div>
            <div className="text-sm text-text-secondary">
              Tage sauberes Wasser
            </div>
          </div>

          <div className="rounded-xl bg-primary-50 p-5 text-center">
            <Users className="mx-auto h-8 w-8 text-primary" />
            <div className="mt-2 text-2xl font-bold text-primary">
              {formatNumber(people)}
            </div>
            <div className="text-sm text-text-secondary">
              {people === 1 ? 'Mensch für 1 Jahr' : 'Menschen für 1 Jahr'}
            </div>
          </div>

          <div className="rounded-xl bg-primary-50 p-5 text-center">
            <Home className="mx-auto h-8 w-8 text-primary" />
            <div className="mt-2 text-2xl font-bold text-primary">
              {formatNumber(families)}
            </div>
            <div className="text-sm text-text-secondary">
              {families === 1 ? 'Familie für 4 Monate' : 'Familien für 4 Monate'}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* CTA */}
      <div className="mt-8 text-center">
        <Button href="/spenden#formular" size="lg" className="w-full sm:w-auto">
          Jetzt {formatNumber(amount)} &euro; spenden
        </Button>
      </div>
    </div>
  )
}
