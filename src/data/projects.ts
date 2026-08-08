import type { PortfolioProject } from '../types/portfolio'

export const projects: PortfolioProject[] = [
  {
    name: 'ShopHub',
    category: 'E-commerce platform',
    description: 'A responsive storefront experience with product discovery, API-powered catalog data and a scalable component architecture built for a seamless shopping journey.',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'API Integration'],
    visual: 'commerce',
  },
  {
    name: 'Developer Portfolio',
    category: 'Personal brand platform',
    description: 'A high-performance developer portfolio that pairs thoughtful content structure with refined motion, responsive layouts and a reusable design system.',
    technologies: ['React', 'Vite', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    visual: 'portfolio',
  },
  {
    name: 'Full Stack Application',
    category: 'Full stack system',
    description: 'A scalable web application that connects a modern client experience to structured backend APIs, persistent data and maintainable service boundaries.',
    technologies: ['Laravel', 'Node.js', 'REST API', 'Database'],
    visual: 'fullstack',
  },
]
