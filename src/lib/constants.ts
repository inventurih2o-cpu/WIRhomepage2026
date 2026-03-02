import type { NavItem } from './types'

export const SITE_NAME = 'WIR - Water Is Right Foundation'
export const SITE_URL = 'https://waterisright.org'
export const SITE_DESCRIPTION = 'Sauberes Wasser ist ein Menschenrecht. Die Water Is Right Foundation setzt sich weltweit für nachhaltige Wasserversorgung ein.'

export const CONTACT = {
  name: 'WIR - Water Is Right Foundation',
  address: '60325 Frankfurt am Main',
  addressDetail: 'Im stillen Winkel 10, Essen, Germany',
  email: 'contact@waterisright.org',
  phone: '+49 175 4000818',
  iban: 'DE 86 3605 0105 0002 7348 12',
  bank: 'Sparkasse Essen',
  bankAccountName: 'WIR - Water Is Right Stiftung',
}

export const NAVIGATION: NavItem[] = [
  { label: 'Mission', href: '/#mission' },
  {
    label: 'Säulen',
    href: '/#saeulen',
    children: [
      { label: 'Culture of Maintenance', href: '/kultur-der-wartung' },
      { label: 'Drinkwater GiveWater', href: '/drinkwater-givewater' },
      { label: 'Die Kraft der Musik', href: '/kraft-der-musik' },
    ],
  },
  { label: 'Projekte', href: '/projekte' },
  { label: 'Gründer', href: '/gruender' },
  { label: 'Team', href: '/team' },
  { label: 'Partner', href: '/partner' },
]

export const IMPACT_FACTOR_DAYS_PER_EURO = 3.2 // 5€ = 16 Tage

export const SOCIAL_LINKS = {
  facebook: 'https://facebook.com/waterisright',
  instagram: 'https://instagram.com/waterisright',
  youtube: 'https://youtube.com/@waterisright',
  linkedin: 'https://linkedin.com/company/waterisright',
}
