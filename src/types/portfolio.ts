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
