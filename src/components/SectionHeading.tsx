import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { cn } from '../lib/classNames'
import { reveal } from '../lib/motion'

interface SectionHeadingProps {
  /** Numbered label above the title, e.g. `01 / About`. */
  eyebrow: string
  title: ReactNode
  /** Id referenced by the section's `aria-labelledby`. */
  titleId: string
  description?: ReactNode
  /** Content rendered beside the title, which switches the heading to a split layout. */
  aside?: ReactNode
  className?: string
  titleClassName?: string
  descriptionClassName?: string
}

function SectionHeading({
  eyebrow,
  title,
  titleId,
  description,
  aside,
  className,
  titleClassName,
  descriptionClassName,
}: SectionHeadingProps) {
  const heading = (
    <>
      <p className="font-mono text-sm text-portfolio-primary">{eyebrow}</p>
      <h2 id={titleId} className={cn('mt-3 text-3xl font-bold tracking-tight text-portfolio-text sm:text-4xl', titleClassName)}>
        {title}
      </h2>
    </>
  )

  return (
    <motion.div {...reveal()} className={className}>
      {aside ? <div>{heading}</div> : heading}
      {description && (
        <p className={cn('mt-4 leading-7 text-portfolio-text-muted', descriptionClassName)}>{description}</p>
      )}
      {aside}
    </motion.div>
  )
}

export default SectionHeading
