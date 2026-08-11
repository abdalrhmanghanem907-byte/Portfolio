import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Hero from './Hero'

describe('Hero', () => {
  it('renders the name as the page level heading with the role beneath it', () => {
    render(<Hero />)

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Abdalrhman Ghanem')
    expect(screen.getByText('Full Stack Developer')).toBeInTheDocument()
    expect(screen.getByText('Available for opportunities')).toBeInTheDocument()
  })

  it('links to the projects section and to the downloadable CV', () => {
    render(<Hero />)

    expect(screen.getByRole('link', { name: /view projects/i })).toHaveAttribute('href', '#projects')

    const cvLink = screen.getByRole('link', { name: /download cv/i })
    expect(cvLink).toHaveAttribute('href', '/Abdalrhman-Ghanem-CV.pdf')
    expect(cvLink).toHaveAttribute('download')
  })

  it('renders the portrait with descriptive alternative text', () => {
    render(<Hero />)

    const portrait = screen.getByAltText('Abdulrahman Ghanem in a professional portrait')
    expect(portrait).toHaveAttribute('src')
    expect(portrait).toHaveAttribute('loading', 'eager')
  })

  it('renders the floating technology badges as decorative content', () => {
    render(<Hero />)

    for (const technology of ['React', 'TypeScript', 'Node.js', 'Laravel']) {
      const badge = screen.getByText(technology)
      expect(badge.closest('[aria-hidden="true"]')).not.toBeNull()
    }
  })
})
