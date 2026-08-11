import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import type { PortfolioProject } from '../types/portfolio'

vi.mock('../data/projects', () => ({
  projects: [
    {
      name: 'Fully Linked Project',
      category: 'Test category',
      description: 'A project exposing every optional link.',
      technologies: ['React', 'Vitest'],
      githubUrl: 'https://github.com/example/repo',
      liveUrl: 'https://example.com',
      caseStudyUrl: 'https://example.com/case-study',
      visual: 'commerce',
    },
    {
      name: 'Link Free Project',
      category: 'Another category',
      description: 'A project without any optional links.',
      technologies: ['Laravel'],
      visual: 'fullstack',
    },
    {
      name: 'Live Only Project',
      category: 'Third category',
      description: 'A project with only a live demo.',
      technologies: ['Vite'],
      liveUrl: 'https://live-only.example.com',
      visual: 'portfolio',
    },
  ] satisfies PortfolioProject[],
}))

const { default: Projects } = await import('./Projects')

describe('Projects', () => {
  it('renders a card for every project with its category, description and technologies', () => {
    render(<Projects />)

    expect(screen.getByRole('heading', { level: 3, name: 'Fully Linked Project' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 3, name: 'Link Free Project' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 3, name: 'Live Only Project' })).toBeInTheDocument()

    expect(screen.getByText('Test category')).toBeInTheDocument()
    expect(screen.getByText('A project exposing every optional link.')).toBeInTheDocument()

    const technologyList = screen.getByRole('list', { name: 'Fully Linked Project technologies' })
    expect(technologyList).toHaveTextContent('React')
    expect(technologyList).toHaveTextContent('Vitest')
  })

  it('renders GitHub, live demo and case study links when the project provides them', () => {
    render(<Projects />)

    expect(screen.getByRole('link', { name: 'View Fully Linked Project source on GitHub' })).toHaveAttribute(
      'href',
      'https://github.com/example/repo',
    )
    expect(screen.getByRole('link', { name: 'View Fully Linked Project live demo' })).toHaveAttribute(
      'href',
      'https://example.com',
    )
    expect(screen.getByRole('link', { name: 'View Fully Linked Project case study' })).toHaveAttribute(
      'href',
      'https://example.com/case-study',
    )
  })

  it('omits optional links for a project that has none', () => {
    render(<Projects />)

    expect(screen.queryByRole('link', { name: 'View Link Free Project source on GitHub' })).toBeNull()
    expect(screen.queryByRole('link', { name: 'View Link Free Project live demo' })).toBeNull()
    expect(screen.queryByRole('link', { name: 'View Link Free Project case study' })).toBeNull()
  })

  it('renders only the live demo link for a project without a repository or case study', () => {
    render(<Projects />)

    expect(screen.getByRole('link', { name: 'View Live Only Project live demo' })).toHaveAttribute(
      'href',
      'https://live-only.example.com',
    )
    expect(screen.queryByRole('link', { name: 'View Live Only Project source on GitHub' })).toBeNull()
    expect(screen.queryByRole('link', { name: 'View Live Only Project case study' })).toBeNull()
  })
})
