export interface NavItem {
  label: string
  href: string
}

export interface SocialLink {
  label: string
  href: string
  handle: string
  external?: boolean
}

export interface SiteConfig {
  name: string
  shortBrand: string
  role: string
  tagline: string
  location: string
  email: string
  resumeUrl: string
  availabilityNote: string
  navItems: NavItem[]
  socials: SocialLink[]
}

export type ProjectCategory = 'All' | 'Full-Stack' | 'AI / Agents' | 'Systems & IoT'

export interface ProjectEntry {
  slug: string
  title: string
  category: Exclude<ProjectCategory, 'All'>
  year: string
  oneLineProblem: string
  stack: string[]
  impactMetricOrAward: string
  isTodo?: boolean
  links: {
    repo?: string
    live?: string
  }
  detail: {
    problem: string
    approach: string
    architecture: string[]
    improvements: string[]
  }
}

export interface AchievementEntry {
  id: string
  period: string
  title: string
  eventOrOrg: string
  type: 'Hackathon' | 'Buildathon' | 'Academic' | 'Engineering'
  outcome: string
  summary: string
  highlights: string[]
}

export type SkillGroupId = 'frontend' | 'backend' | 'mobile' | 'tools'

export interface SkillGroup {
  id: SkillGroupId
  title: string
  summary: string
  items: string[]
}

export interface AboutContent {
  headline: string
  paragraphs: [string, string]
  portraitAlt: string
  focusAreas: string[]
}
