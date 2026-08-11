import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import Contact from './Contact'

describe('Contact', () => {
  it('renders the section heading and intro copy', () => {
    render(<Contact />)

    expect(document.querySelector('section#contact')).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent(/build something amazing together/i)
    expect(screen.getByText('05 / Contact')).toBeInTheDocument()
  })

  it('renders the email contact method as a mailto link', () => {
    render(<Contact />)

    const emailLink = screen.getByRole('link', { name: 'Email: abdalrhmanghanem907@gmail.com' })
    expect(emailLink).toHaveAttribute('href', 'mailto:abdalrhmanghanem907@gmail.com')
    expect(emailLink).not.toHaveAttribute('target')
  })

  it.each([
    ['GitHub', 'abdalrhmanghanem907-byte', 'https://github.com/abdalrhmanghanem907-byte'],
    ['LinkedIn', 'abdalrhman-ghanem-1128853b3', 'https://www.linkedin.com/in/abdalrhman-ghanem-1128853b3'],
  ])('renders the %s contact method as an external link', (label, value, href) => {
    render(<Contact />)

    const link = screen.getByRole('link', { name: `${label}: ${value}` })
    expect(link).toHaveAttribute('href', href)
    expect(link).toHaveAttribute('target', '_blank')
    expect(link).toHaveAttribute('rel', 'noopener noreferrer')
  })

  it('renders required name, email and message fields', () => {
    render(<Contact />)

    const name = screen.getByLabelText('Name')
    const email = screen.getByLabelText('Email')
    const message = screen.getByLabelText('Message')

    expect(name).toBeRequired()
    expect(name).toHaveAttribute('name', 'name')
    expect(email).toBeRequired()
    expect(email).toHaveAttribute('type', 'email')
    expect(message).toBeRequired()
    expect(message).toHaveAttribute('name', 'message')
  })

  it('accepts user input in every field', async () => {
    const user = userEvent.setup()
    render(<Contact />)

    await user.type(screen.getByLabelText('Name'), 'Ada Lovelace')
    await user.type(screen.getByLabelText('Email'), 'ada@example.com')
    await user.type(screen.getByLabelText('Message'), 'Hello there')

    expect(screen.getByLabelText('Name')).toHaveValue('Ada Lovelace')
    expect(screen.getByLabelText('Email')).toHaveValue('ada@example.com')
    expect(screen.getByLabelText('Message')).toHaveValue('Hello there')
  })

  it('prevents the default form submission so the page does not reload', async () => {
    const user = userEvent.setup()
    render(<Contact />)

    const submitted = vi.fn<(event: SubmitEvent) => void>()
    document.addEventListener('submit', submitted)

    await user.type(screen.getByLabelText('Name'), 'Ada Lovelace')
    await user.type(screen.getByLabelText('Email'), 'ada@example.com')
    await user.type(screen.getByLabelText('Message'), 'Hello there')
    await user.click(screen.getByRole('button', { name: /send message/i }))

    document.removeEventListener('submit', submitted)

    expect(submitted).toHaveBeenCalledTimes(1)
    expect(submitted.mock.calls[0]![0].defaultPrevented).toBe(true)
  })
})
