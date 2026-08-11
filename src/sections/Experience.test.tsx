import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { experienceEntries } from '../data/experience'
import Experience from './Experience'

describe('Experience', () => {
  it('renders the section heading', () => {
    render(<Experience />)

    expect(screen.getByRole('heading', { level: 2, name: 'Experience' })).toBeInTheDocument()
    expect(screen.getByText('04 / Journey')).toBeInTheDocument()
  })

  it('renders one timeline item per experience entry in order', () => {
    render(<Experience />)

    const timeline = document.querySelector('ol')
    const items = [...(timeline?.children ?? [])]
    expect(items).toHaveLength(experienceEntries.length)
    items.forEach((item, index) => {
      expect(item).toHaveTextContent(experienceEntries[index]!.title)
      expect(item).toHaveTextContent(experienceEntries[index]!.subtitle)
      expect(item).toHaveTextContent(experienceEntries[index]!.description)
    })
  })

  it('renders a technology list only for entries that declare technologies', () => {
    render(<Experience />)

    const entriesWithTechnologies = experienceEntries.filter((entry) => entry.technologies)
    expect(entriesWithTechnologies.length).toBeGreaterThan(0)

    for (const entry of entriesWithTechnologies) {
      const list = screen.getByRole('list', { name: `${entry.title} technologies` })
      for (const technology of entry.technologies!) {
        expect(list).toHaveTextContent(technology)
      }
    }

    for (const entry of experienceEntries.filter((candidate) => !candidate.technologies)) {
      expect(screen.queryByRole('list', { name: `${entry.title} technologies` })).toBeNull()
    }
  })
})
