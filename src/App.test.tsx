import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from './App'

describe('App', () => {
  it('renders the navbar, footer and the main content landmark', () => {
    render(<App />)

    expect(screen.getByRole('navigation', { name: 'Primary navigation' })).toBeInTheDocument()
    expect(screen.getByRole('main')).toHaveAttribute('id', 'main-content')
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
  })

  it('renders every section inside the main content in order', () => {
    render(<App />)

    const main = screen.getByRole('main')
    const sectionIds = [...main.querySelectorAll('section')].map((section) => section.id)

    expect(sectionIds).toEqual(['', 'about', 'skills', 'projects', 'experience', 'contact'])
  })

  it('renders exactly one level one heading', () => {
    render(<App />)

    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
  })
})
