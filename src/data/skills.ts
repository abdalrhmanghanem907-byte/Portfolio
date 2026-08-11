import { Braces, Code2, Database, GitBranch, MonitorCog, ServerCog, Wrench } from 'lucide-react'
import type { SkillCategory } from '../types/portfolio'

export const skillCategories: SkillCategory[] = [
  {
    title: 'Frontend Development',
    description: 'Responsive interfaces built for clarity, performance and maintainability.',
    icon: MonitorCog,
    skills: [
      { name: 'React.js', icon: Braces },
      { name: 'TypeScript', icon: Code2 },
      { name: 'JavaScript', icon: Code2 },
      { name: 'Tailwind CSS', icon: Wrench },
      { name: 'Bootstrap', icon: Wrench },
      { name: 'HTML5', icon: Code2 },
      { name: 'CSS3', icon: Code2 },
    ],
  },
  {
    title: 'Backend Development',
    description: 'Reliable services and APIs that support products as they grow.',
    icon: ServerCog,
    skills: [
      { name: 'Node.js', icon: ServerCog },
      { name: 'Laravel', icon: ServerCog },
      { name: 'REST APIs', icon: Database },
    ],
  },
  {
    title: 'Tools & Workflow',
    description: 'A practical development workflow for shipping with confidence.',
    icon: Wrench,
    skills: [
      { name: 'Git', icon: GitBranch },
      { name: 'GitHub', icon: GitBranch },
      { name: 'Vite', icon: Wrench },
      { name: 'Docker', icon: Database },
      { name: 'Databases', icon: Database },
    ],
  },
]
