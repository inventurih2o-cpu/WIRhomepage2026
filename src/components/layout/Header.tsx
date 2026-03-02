'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Menu, X, ChevronDown, Globe } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { useTranslation } from '@/lib/TranslationContext'
import { localeNames, locales } from '@/lib/translations'
import type { Locale } from '@/lib/translations'
import { usePathname } from 'next/navigation'

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState<string | null>(null)
  const [langOpen, setLangOpen] = useState(false)
  const { t, locale } = useTranslation()
  const pathname = usePathname()

  // Build locale-aware href
  const localePath = (href: string) => `/${locale}${href}`

  // Get path without locale prefix for language switching
  const pathWithoutLocale = pathname.replace(/^\/(de|en|fr|sw)/, '') || '/'

  const navigation = [
    { label: t.nav.mission, href: '/#mission' },
    {
      label: t.nav.pillars,
      href: '/#saeulen',
      children: [
        { label: t.nav.cultureOfMaintenance, href: '/kultur-der-wartung' },
        { label: t.nav.drinkwaterGivewater, href: '/drinkwater-givewater' },
        { label: t.nav.powerOfMusic, href: '/kraft-der-musik' },
      ],
    },
    { label: t.nav.projects, href: '/projekte' },
    { label: t.nav.news, href: '/news' },
    { label: t.nav.founder, href: '/gruender' },
    { label: t.nav.team, href: '/team' },
    { label: t.nav.partners, href: '/partner' },
  ]

  return (
    <header className="sticky top-0 z-50 border-b border-[#b8e8ff]/40 bg-[#e8f6ff]/90 backdrop-blur-md">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
        {/* Logo */}
        <Link href={localePath('/')} className="flex items-center gap-3">
          <Image
            src="/images/wir-logo.png"
            alt="WIR - Water Is Right Foundation"
            width={48}
            height={48}
            className="h-10 w-auto sm:h-12"
          />
          <span className="hidden text-sm font-medium text-text-secondary sm:block">
            Water Is Right
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-1 lg:flex">
          {navigation.map((item) => (
            <div
              key={item.label}
              className="relative"
              onMouseEnter={() => item.children && setDropdownOpen(item.label)}
              onMouseLeave={() => setDropdownOpen(null)}
            >
              <Link
                href={localePath(item.href)}
                className="flex items-center gap-1 rounded-lg px-4 py-2 text-sm font-medium text-text-primary transition-colors hover:bg-primary-50 hover:text-primary"
              >
                {item.label}
                {item.children && <ChevronDown className="h-4 w-4" />}
              </Link>

              {item.children && dropdownOpen === item.label && (
                <div className="absolute left-0 top-full w-64 rounded-xl border border-gray-100 bg-white p-2 shadow-lg">
                  {item.children.map((child) => (
                    <Link
                      key={child.href}
                      href={localePath(child.href)}
                      className="block rounded-lg px-4 py-3 text-sm text-text-primary transition-colors hover:bg-primary-50 hover:text-primary"
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Language Switcher + CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          {/* Language Switcher */}
          <div
            className="relative"
            onMouseEnter={() => setLangOpen(true)}
            onMouseLeave={() => setLangOpen(false)}
          >
            <button className="flex items-center gap-1 rounded-lg px-2 py-2 text-sm font-medium text-text-secondary transition-colors hover:bg-gray-100">
              <Globe className="h-4 w-4" />
              <span className="hidden sm:inline">{locale.toUpperCase()}</span>
            </button>
            {langOpen && (
              <div className="absolute right-0 top-full w-40 rounded-xl border border-gray-100 bg-white p-2 shadow-lg">
                {locales.map((l) => (
                  <Link
                    key={l}
                    href={`/${l}${pathWithoutLocale}`}
                    className={`block rounded-lg px-4 py-2 text-sm transition-colors hover:bg-primary-50 hover:text-primary ${
                      l === locale ? 'font-semibold text-primary' : 'text-text-primary'
                    }`}
                    onClick={() => setLangOpen(false)}
                  >
                    {localeNames[l as Locale]}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Button href={localePath('/spenden')} size="sm" className="hidden sm:inline-flex">
            {t.nav.donate}
          </Button>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="rounded-lg p-2 text-text-primary hover:bg-gray-100 lg:hidden"
            aria-label="Menu"
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation */}
      {mobileOpen && (
        <div className="border-t border-gray-100 bg-white px-6 py-4 lg:hidden">
          {navigation.map((item) => (
            <div key={item.label}>
              <Link
                href={localePath(item.href)}
                onClick={() => !item.children && setMobileOpen(false)}
                className="block py-3 text-base font-medium text-text-primary"
              >
                {item.label}
              </Link>
              {item.children && (
                <div className="ml-4 border-l-2 border-primary-light pl-4">
                  {item.children.map((child) => (
                    <Link
                      key={child.href}
                      href={localePath(child.href)}
                      onClick={() => setMobileOpen(false)}
                      className="block py-2 text-sm text-text-secondary hover:text-primary"
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}

          {/* Mobile Language Switcher */}
          <div className="mt-4 border-t border-gray-100 pt-4">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-text-secondary">
              Language
            </p>
            <div className="flex flex-wrap gap-2">
              {locales.map((l) => (
                <Link
                  key={l}
                  href={`/${l}${pathWithoutLocale}`}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-lg px-3 py-1.5 text-sm ${
                    l === locale
                      ? 'bg-primary text-white'
                      : 'bg-gray-100 text-text-primary hover:bg-gray-200'
                  }`}
                >
                  {localeNames[l as Locale]}
                </Link>
              ))}
            </div>
          </div>

          <div className="mt-4 border-t border-gray-100 pt-4">
            <Button href={localePath('/spenden')} size="md" className="w-full">
              {t.nav.donate}
            </Button>
          </div>
        </div>
      )}
    </header>
  )
}
