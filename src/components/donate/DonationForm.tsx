'use client'

import { useState } from 'react'
import { Send, CreditCard, Building } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { CONTACT } from '@/lib/constants'
import { cn } from '@/lib/utils'

type PaymentMethod = 'transfer' | 'online'

export function DonationForm() {
  const [method, setMethod] = useState<PaymentMethod>('transfer')
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    amount: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // In production: send to API route
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="rounded-2xl bg-white p-8 text-center shadow-sm border border-gray-100 md:p-12">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-success/10">
          <Send className="h-8 w-8 text-success" />
        </div>
        <h3 className="mt-4 text-2xl font-bold">Vielen Dank!</h3>
        <p className="mt-2 text-text-secondary">
          Ihre Anfrage ist eingegangen. Wir melden uns schnellstmöglich bei Ihnen.
        </p>
      </div>
    )
  }

  return (
    <div id="formular" className="rounded-2xl bg-white p-6 shadow-sm border border-gray-100 md:p-10">
      <h3 className="text-2xl font-bold text-center">Spendenformular</h3>

      {/* Payment method toggle */}
      <div className="mt-6 flex rounded-xl bg-gray-100 p-1">
        <button
          onClick={() => setMethod('transfer')}
          className={cn(
            'flex flex-1 items-center justify-center gap-2 rounded-lg py-3 text-sm font-medium transition-all',
            method === 'transfer' ? 'bg-white shadow-sm text-primary' : 'text-text-secondary'
          )}
        >
          <Building className="h-4 w-4" />
          Überweisung
        </button>
        <button
          onClick={() => setMethod('online')}
          className={cn(
            'flex flex-1 items-center justify-center gap-2 rounded-lg py-3 text-sm font-medium transition-all',
            method === 'online' ? 'bg-white shadow-sm text-primary' : 'text-text-secondary'
          )}
        >
          <CreditCard className="h-4 w-4" />
          Online
        </button>
      </div>

      {method === 'transfer' ? (
        <div className="mt-6 space-y-4">
          <p className="text-text-secondary">
            Überweisen Sie Ihren Beitrag direkt an unser Stiftungskonto:
          </p>
          <div className="rounded-xl bg-primary-50 p-6 space-y-2">
            <div className="flex justify-between">
              <span className="text-sm text-text-secondary">Empfänger:</span>
              <span className="font-medium">{CONTACT.bankAccountName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-text-secondary">IBAN:</span>
              <span className="font-mono font-medium">{CONTACT.iban}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-text-secondary">Bank:</span>
              <span className="font-medium">{CONTACT.bank}</span>
            </div>
          </div>
          <p className="text-sm text-text-secondary">
            Bitte geben Sie als Verwendungszweck &ldquo;Spende&rdquo; und Ihren Namen an,
            damit wir Ihnen eine Spendenquittung ausstellen können.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium">
              Name *
            </label>
            <input
              id="name"
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="mt-1 w-full rounded-lg border border-gray-200 px-4 py-3 text-sm transition-colors focus:border-primary focus:ring-1 focus:ring-primary"
              placeholder="Ihr vollständiger Name"
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium">
              E-Mail *
            </label>
            <input
              id="email"
              type="email"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="mt-1 w-full rounded-lg border border-gray-200 px-4 py-3 text-sm transition-colors focus:border-primary focus:ring-1 focus:ring-primary"
              placeholder="ihre@email.de"
            />
          </div>

          <div>
            <label htmlFor="amount" className="block text-sm font-medium">
              Betrag (&euro;) *
            </label>
            <input
              id="amount"
              type="number"
              min={1}
              required
              value={formData.amount}
              onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
              className="mt-1 w-full rounded-lg border border-gray-200 px-4 py-3 text-sm transition-colors focus:border-primary focus:ring-1 focus:ring-primary"
              placeholder="25"
            />
          </div>

          <div>
            <label htmlFor="message" className="block text-sm font-medium">
              Nachricht (optional)
            </label>
            <textarea
              id="message"
              rows={3}
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              className="mt-1 w-full rounded-lg border border-gray-200 px-4 py-3 text-sm transition-colors focus:border-primary focus:ring-1 focus:ring-primary"
              placeholder="Ihre persönliche Nachricht..."
            />
          </div>

          <Button type="submit" size="lg" className="w-full">
            Jetzt spenden
          </Button>

          <p className="text-xs text-text-secondary text-center">
            Ihre Daten werden sicher übertragen und ausschließlich für die
            Spendenabwicklung verwendet.
          </p>
        </form>
      )}
    </div>
  )
}
