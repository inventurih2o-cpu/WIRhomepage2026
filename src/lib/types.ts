export interface TeamMember {
  id: string
  name: string
  role: string
  roleDE: string
  bio: string
  image: string
  type: 'core' | 'ambassador'
  socialLinks?: { platform: string; url: string }[]
  quote?: string
}

export interface Project {
  slug: string
  title: string
  description: string
  region: string
  country: string
  status: 'active' | 'completed' | 'planned'
  fundingGoal?: number
  fundingCurrent?: number
  impactPeople?: number
  images: string[]
  date: string
  tags: string[]
}

export interface Partner {
  id: string
  name: string
  description: string
  logo: string
  url: string
  contactPerson?: string
}

export interface NewsItem {
  slug: string
  title: string
  excerpt: string
  date: string
  image?: string
  category: 'project' | 'event' | 'press' | 'general'
  tags: string[]
}

export interface NavItem {
  label: string
  href: string
  children?: NavItem[]
}
