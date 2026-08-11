import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import Navbar from './Navbar'

const navigationLabels = ['About', 'Skills', 'Projects', 'Experience', 'Contact']

describe('Navbar', () => {
  it('renders every navigation link pointing at its section anchor', () => {
    render(<Navbar />)

    const nav = screen.getByRole('navigation', { name: 'Primary navigation' })

    for (const label of navigationLabels) {
      const link = screen.getByRole('link', { name: label })
      expect(nav).toContainElement(link)
      expect(link).toHaveAttribute('href', `#${label.toLowerCase()}`)
    }
  })

  it('renders a skip link to the main content and a downloadable CV link', () => {
    render(<Navbar />)

    expect(screen.getByRole('link', { name: 'Abdulrahman Ghanem home' })).toHaveAttribute('href', '#main-content')

    const cvLink = screen.getByRole('link', { name: /download cv/i })
    expect(cvLink).toHaveAttribute('href', '/Abdalrhman-Ghanem-CV.pdf')
    expect(cvLink).toHaveAttribute('download')
  })

  it('keeps the mobile menu closed initially', () => {
    render(<Navbar />)

    const toggle = screen.getByRole('button', { name: 'Open navigation menu' })
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
    expect(toggle).toHaveAttribute('aria-controls', 'mobile-navigation')
    expect(document.getElementById('mobile-navigation')).toBeNull()
  })

  it('opens the mobile menu when the toggle is pressed', async () => {
    const user = userEvent.setup()
    render(<Navbar />)

    await user.click(screen.getByRole('button', { name: 'Open navigation menu' }))

    const toggle = screen.getByRole('button', { name: 'Close navigation menu' })
    expect(toggle).toHaveAttribute('aria-expanded', 'true')

    const mobileMenu = document.getElementById('mobile-navigation')
    expect(mobileMenu).not.toBeNull()
    for (const label of navigationLabels) {
      expect(screen.getAllByRole('link', { name: label })).toHaveLength(2)
    }
  })

  it('closes the mobile menu again when the toggle is pressed twice', async () => {
    const user = userEvent.setup()
    render(<Navbar />)

    await user.click(screen.getByRole('button', { name: 'Open navigation menu' }))
    await user.click(screen.getByRole('button', { name: 'Close navigation menu' }))

    expect(screen.getByRole('button', { name: 'Open navigation menu' })).toHaveAttribute('aria-expanded', 'false')
  })

  it('closes the mobile menu when a menu link is selected', async () => {
    const user = userEvent.setup()
    render(<Navbar />)

    await user.click(screen.getByRole('button', { name: 'Open navigation menu' }))

    const mobileMenu = document.getElementById('mobile-navigation')
    expect(mobileMenu).not.toBeNull()
    const mobileAboutLink = screen
      .getAllByRole('link', { name: 'About' })
      .find((link) => mobileMenu?.contains(link))
    expect(mobileAboutLink).toBeDefined()

    await user.click(mobileAboutLink!)

    expect(screen.getByRole('button', { name: 'Open navigation menu' })).toHaveAttribute('aria-expanded', 'false')
  })

  it('closes the mobile menu when the CV link inside it is selected', async () => {
    const user = userEvent.setup()
    render(<Navbar />)

    await user.click(screen.getByRole('button', { name: 'Open navigation menu' }))

    const mobileMenu = document.getElementById('mobile-navigation')
    const mobileCvLink = screen
      .getAllByRole('link', { name: /download cv/i })
      .find((link) => mobileMenu?.contains(link))
    expect(mobileCvLink).toBeDefined()

    await user.click(mobileCvLink!)

    expect(screen.getByRole('button', { name: 'Open navigation menu' })).toHaveAttribute('aria-expanded', 'false')
  })
})
