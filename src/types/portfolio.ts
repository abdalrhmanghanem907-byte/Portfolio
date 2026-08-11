import type { LucideIcon } from 'lucide-react'

export interface PortfolioProject {
  name: string
  category: string
  description: string
  technologies: string[]
  githubUrl?: string
  liveUrl?: string
  caseStudyUrl?: string
  visual: 'commerce' | 'portfolio' | 'fullstack'
}

export interface ExperienceEntry {
  title: string
  subtitle: string
  description: string
  technologies?: string[]
  type: 'education' | 'journey' | 'technical' | 'projects'
}

export interface SkillCategory {
  title: string
  description: string
  icon: LucideIcon
  skills: { name: string; icon: LucideIcon }[]
}

export interface SocialProfile {
  label: string
  value: string
  href: string
  icon: LucideIcon
  isExternal?: boolean
}
