import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from 'react'
import { buttonClasses, type ButtonSize, type ButtonVariant } from '../lib/styles'

interface ButtonStyleProps {
  variant?: ButtonVariant
  size?: ButtonSize
  /** Display utility, e.g. `hidden md:inline-flex` for responsive buttons. */
  display?: string
  withRingOffset?: boolean
}

type ButtonProps = ButtonStyleProps & ButtonHTMLAttributes<HTMLButtonElement>

type ButtonLinkProps = ButtonStyleProps & AnchorHTMLAttributes<HTMLAnchorElement>

export function Button({ variant, size, display, withRingOffset, className, type = 'button', ...props }: ButtonProps) {
  return <button type={type} className={buttonClasses({ variant, size, display, withRingOffset, className })} {...props} />
}

export function ButtonLink({ variant, size, display, withRingOffset, className, ...props }: ButtonLinkProps) {
  return <a className={buttonClasses({ variant, size, display, withRingOffset, className })} {...props} />
}
