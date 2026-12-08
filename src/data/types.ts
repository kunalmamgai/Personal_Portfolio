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

export type SkillGroupId = 'frontend' | 'languages' | 'backend' | 'ai' | 'tools' | 'mobile'

export type SkillId =
  | 'cpp'
  | 'python'
  | 'javascript'
  | 'typescript'
  | 'react'
  | 'nextjs'
  | 'vite'
  | 'tailwindcss'
  | 'threejs'
  | 'shadcn'
  | 'gsap'
  | 'fastapi'
  | 'postgresql'
  | 'sqlite'
  | 'redis'
  | 'restful-apis'
  | 'react-native'
  | 'expo'
  | 'nativewind'
  | 'zustand'
  | 'gemini'
  | 'grok'
  | 'ai-agents'
  | 'hindsight'
  | 'edge-vision'
  | 'git'
  | 'github'
  | 'cursor'
  | 'vercel'
  | 'render'
  | 'forge-cli'

export interface SkillItem {
  id: SkillId
  name: string
  iconKey: SkillId
  brandHex: string
  usage: string
  projectSlugs: string[]
  related: SkillId[]
}

export interface SkillGroup {
  id: SkillGroupId
  indexLabel: string
  colSpanClass: string
  title: string
  summary: string
  items: SkillItem[]
}

export interface AboutContent {
  headline: string
  paragraphs: [string, string]
  portraitAlt: string
  focusAreas: string[]
}

export interface ManifestoLine {
  id: string
  prefix: string
  highlight: string
  suffix?: string
}

export interface CollageItem {
  id: string
  tag: string
  year: string
  title: string
  event: string
  metric: string
  stack: string[]
  slug?: string
  offsetClass: string
  parallaxSpeed: number
}

export interface SplitColumnData {
  id: 'code' | 'life'
  eyebrow: string
  title: string
  subtitle: string
  highlights: string[]
  ctaLabel: string
  ctaHref: string
}
