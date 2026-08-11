import { cn } from './classNames'

export const focusRing = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-portfolio-primary'

export const focusRingOffset = cn(focusRing, 'focus-visible:ring-offset-2 focus-visible:ring-offset-portfolio-bg')

/** Glassy card chrome shared by cards across sections; callers pick the radius and shadow. */
export const cardSurface = 'border border-portfolio-border backdrop-blur-xl transition-colors'

/** Rounded icon tile shared by section cards; callers pick the size. */
export const iconBadge = 'flex items-center justify-center rounded-xl bg-portfolio-primary/10 text-portfolio-primary'

export const techTag =
  'rounded-full border border-portfolio-primary/15 bg-portfolio-primary/[0.06] px-2.5 py-1 text-xs font-medium text-portfolio-text-muted'

export const techTagInteractive = cn(techTag, 'transition-colors group-hover:border-portfolio-primary/30 group-hover:text-portfolio-text')

export type ButtonVariant = 'primary' | 'outline'
export type ButtonSize = 'sm' | 'md' | 'lg'

const buttonVariants: Record<ButtonVariant, string> = {
  primary: cn('bg-portfolio-primary text-slate-950 hover:bg-portfolio-primary-strong', focusRing),
  outline: cn('border border-portfolio-border text-portfolio-text hover:border-portfolio-primary/40 hover:text-portfolio-primary', focusRing),
}

const buttonSizes: Record<ButtonSize, string> = {
  sm: 'px-3 py-2 text-xs',
  md: 'px-4 py-2 text-sm',
  lg: 'px-5 py-3 text-sm',
}

interface ButtonClassOptions {
  variant?: ButtonVariant
  size?: ButtonSize
  /** Display utility, e.g. `hidden md:inline-flex` for responsive buttons. */
  display?: string
  withRingOffset?: boolean
  className?: string
}

export function buttonClasses({
  variant = 'primary',
  size = 'md',
  display = 'inline-flex',
  withRingOffset = false,
  className,
}: ButtonClassOptions = {}): string {
  return cn(
    display,
    'items-center justify-center gap-2 rounded-md font-semibold',
    buttonVariants[variant],
    buttonSizes[size],
    withRingOffset && 'focus-visible:ring-offset-2 focus-visible:ring-offset-portfolio-bg',
    className,
  )
}
