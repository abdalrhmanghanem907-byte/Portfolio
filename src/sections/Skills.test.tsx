import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Skills from './Skills'

describe('Skills', () => {
  it('renders the section heading', () => {
    render(<Skills />)

    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('Skills & Technologies')
    expect(screen.getByText('02 / Capabilities')).toBeInTheDocument()
  })

  it.each([
    ['Frontend Development', ['React.js', 'TypeScript', 'Tailwind CSS', 'HTML5', 'CSS3']],
    ['Backend Development', ['Node.js', 'Laravel', 'REST APIs']],
    ['Tools & Workflow', ['Git', 'GitHub', 'Vite', 'Docker', 'Databases']],
  ])('renders the %s category with its skills', (title, skills) => {
    render(<Skills />)

    expect(screen.getByRole('heading', { level: 3, name: title })).toBeInTheDocument()

    const list = screen.getByRole('list', { name: `${title} skills` })
    for (const skill of skills) {
      expect(list).toHaveTextContent(skill)
    }
  })

  it('renders exactly three skill categories', () => {
    render(<Skills />)

    expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(3)
  })
})
