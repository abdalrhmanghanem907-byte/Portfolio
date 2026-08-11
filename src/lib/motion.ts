interface RevealOptions {
  x?: number
  y?: number
  duration?: number
  delay?: number
  amount?: number
}

/**
 * Scroll-triggered fade/slide reveal shared by every section.
 * Provide `x` for a horizontal reveal, otherwise the element slides up by `y`.
 */
export function reveal({ x, y = 16, duration = 0.5, delay = 0, amount = 0.25 }: RevealOptions = {}) {
  return {
    initial: x === undefined ? { opacity: 0, y } : { opacity: 0, x },
    whileInView: x === undefined ? { opacity: 1, y: 0 } : { opacity: 1, x: 0 },
    viewport: { once: true, amount },
    transition: { duration, delay },
  }
}

export const cardHover = { y: -6 }

export function staggerDelay(index: number, step = 0.1) {
  return index * step
}
