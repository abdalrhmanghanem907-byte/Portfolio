import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import About from './About'

describe('About', () => {
  it('renders the section heading', () => {
    render(<About />)

    expect(screen.getByRole('heading', { level: 2, name: 'About Me' })).toBeInTheDocument()
    expect(screen.getByText('01 / About')).toBeInTheDocument()
  })

  it.each([
    ['Projects Completed', '10+'],
    ['Technologies', '6+'],
    ['Years Learning', '3+'],
  ])('renders the %s statistic', (label, value) => {
    render(<About />)

    const statistic = screen.getByText(value).closest('div')
    expect(statistic).toHaveTextContent(label)
  })

  it('renders the core technology tags', () => {
    render(<About />)

    const tagContainer = screen.getByLabelText('Core technologies')
    for (const technology of ['React', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Node.js', 'Laravel']) {
      expect(tagContainer).toHaveTextContent(technology)
    }
  })

  it('renders the professional profile summary', () => {
    render(<About />)

    const profile = screen.getByRole('complementary', { name: 'Professional profile' })
    expect(profile).toHaveTextContent('Full Stack Developer')
    expect(profile).toHaveTextContent('Frontend Architecture & Backend APIs')
    expect(profile).toHaveTextContent('React, Node.js, Laravel')
  })
})
