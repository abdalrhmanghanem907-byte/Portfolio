import { render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import Footer from './Footer'

afterEach(() => {
  vi.useRealTimers()
})

describe('Footer', () => {
  it('renders the copyright with the current year', () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2031-04-05T00:00:00Z'))

    render(<Footer />)

    expect(screen.getByText('© 2031 Abdalrhman Ghanem.')).toBeInTheDocument()
  })

  it('links to email without opening a new tab', () => {
    render(<Footer />)

    const emailLink = screen.getByRole('link', { name: 'Email Abdulrahman Ghanem' })
    expect(emailLink).toHaveAttribute('href', 'mailto:abdalrhmanghanem907@gmail.com')
    expect(emailLink).not.toHaveAttribute('target')
    expect(emailLink).not.toHaveAttribute('rel')
  })

  it.each([
    ['GitHub', 'https://github.com/abdalrhmanghanem907-byte'],
    ['LinkedIn', 'https://www.linkedin.com/in/abdalrhman-ghanem-1128853b3'],
  ])('opens the %s profile safely in a new tab', (label, href) => {
    render(<Footer />)

    const link = screen.getByRole('link', { name: `Visit Abdulrahman Ghanem's ${label}` })
    expect(link).toHaveAttribute('href', href)
    expect(link).toHaveAttribute('target', '_blank')
    expect(link).toHaveAttribute('rel', 'noopener noreferrer')
  })

  it('renders exactly the three social links', () => {
    render(<Footer />)

    expect(screen.getAllByRole('link')).toHaveLength(3)
  })
})
