'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Facebook, Instagram, Youtube, Linkedin } from 'lucide-react'
import { CONTACT, SOCIAL_LINKS } from '@/lib/constants'
import { useTranslation } from '@/lib/TranslationContext'

const socialIcons = [
  { Icon: Facebook, href: SOCIAL_LINKS.facebook, label: 'Facebook' },
  { Icon: Instagram, href: SOCIAL_LINKS.instagram, label: 'Instagram' },
  { Icon: Youtube, href: SOCIAL_LINKS.youtube, label: 'YouTube' },
  { Icon: Linkedin, href: SOCIAL_LINKS.linkedin, label: 'LinkedIn' },
]

export function Footer() {
  const { t, locale } = useTranslation()
  const localePath = (href: string) => `/${locale}${href}`

  const footerNav = [
    { label: t.nav.mission, href: '/#mission' },
    { label: t.nav.pillars, href: '/#saeulen' },
    { label: t.nav.projects, href: '/projekte' },
    { label: t.nav.team, href: '/team' },
    { label: t.nav.partners, href: '/partner' },
    { label: t.nav.donate, href: '/spenden' },
  ]

  return (
    <footer className="relative overflow-hidden border-t border-gray-200 bg-[#0a3d6b] text-white">
      {/* Organic top edge blob */}
      <div className="absolute -top-16 left-0 right-0 h-20 bg-[#0a3d6b]" style={{ borderRadius: '80% 80% 0 0 / 100% 100% 0 0' }} />

      <div className="relative mx-auto max-w-7xl px-6 py-12 lg:px-8 lg:py-16">
        <div className="grid gap-8 md:grid-cols-3">
          {/* Column 1: Logo + Description + Social */}
          <div>
            <Link href={localePath('/')}>
              <Image
                src="/images/wir-logo.png"
                alt="WIR - Water Is Right Foundation"
                width={60}
                height={60}
                className="h-14 w-auto brightness-0 invert"
              />
            </Link>
            <p className="mt-2 text-sm text-gray-300">
              Water Is Right Foundation
            </p>
            <p className="mt-4 text-sm text-gray-400">
              {t.footer.description}
            </p>
            <div className="mt-6 flex gap-4">
              {socialIcons.map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="rounded-lg p-2 text-gray-400 transition-colors hover:bg-white/10 hover:text-white"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Navigation */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-300">
              {t.nav.pages}
            </h3>
            <ul className="mt-4 space-y-3">
              {footerNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={localePath(item.href)}
                    className="text-sm text-gray-400 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-300">
              {t.nav.contact}
            </h3>
            <address className="mt-4 space-y-2 text-sm not-italic text-gray-400">
              <p>{CONTACT.name}</p>
              <p>{CONTACT.address}</p>
              <p>{CONTACT.addressDetail}</p>
              <p className="mt-4">
                <a href={`mailto:${CONTACT.email}`} className="hover:text-white">
                  {CONTACT.email}
                </a>
              </p>
              <p>
                <a href={`tel:${CONTACT.phone}`} className="hover:text-white">
                  {CONTACT.phone}
                </a>
              </p>
            </address>
          </div>
        </div>

        {/* Bank Details */}
        <div className="mt-10 rounded-lg border border-[#1a5a8a] bg-white/5 px-6 py-4 text-center text-sm text-gray-400">
          <p>
            <span className="font-medium text-gray-300">{t.footer.bankConnection}:</span>{' '}
            {CONTACT.bankAccountName}
          </p>
          <p className="mt-1">
            IBAN: {CONTACT.iban} | {CONTACT.bank}
          </p>
        </div>

        {/* Bottom Bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-[#1a5a8a] pt-8 text-xs text-gray-500 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} WIR - Water Is Right Foundation</p>
          <div className="flex gap-6">
            <Link href={localePath('/impressum')} className="hover:text-gray-300">
              {t.nav.impressum}
            </Link>
            <Link href={localePath('/datenschutz')} className="hover:text-gray-300">
              {t.nav.privacy}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
