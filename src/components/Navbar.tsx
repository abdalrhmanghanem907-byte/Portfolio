import { AnimatePresence, motion } from 'framer-motion'
import { Download, Menu, X } from 'lucide-react'
import { useState } from 'react'

const navigationItems = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
] as const

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const closeMenu = () => setIsMenuOpen(false)

  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className="sticky top-0 z-50 border-b border-portfolio-border/70 bg-portfolio-bg/70 backdrop-blur-xl"
    >
      <nav
        className="portfolio-container flex min-h-18 items-center justify-between gap-6"
        aria-label="Primary navigation"
      >
        <a
          href="#main-content"
          className="group flex items-center gap-3 rounded-sm outline-none transition-opacity hover:opacity-85 focus-visible:ring-2 focus-visible:ring-portfolio-primary focus-visible:ring-offset-2 focus-visible:ring-offset-portfolio-bg"
          aria-label="Abdulrahman Ghanem home"
        >
          <span className="font-mono text-lg font-bold tracking-[-0.08em] text-portfolio-primary">
            &lt;AG/&gt;
          </span>
          <span className="hidden text-sm font-medium tracking-wide text-portfolio-text sm:inline">
            Abdulrahman Ghanem
          </span>
        </a>

        <div className="hidden items-center gap-7 lg:flex">
          {navigationItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-portfolio-text-muted transition-colors hover:text-portfolio-primary focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-portfolio-primary"
            >
              {item.label}
            </a>
          ))}
        </div>

        <a
          href="/Abdalrhman-Ghanem-CV.pdf"
          download
          className="hidden items-center gap-2 rounded-md bg-portfolio-primary px-4 py-2 text-sm font-semibold text-slate-950 transition-transform hover:-translate-y-0.5 hover:bg-portfolio-primary-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-portfolio-primary focus-visible:ring-offset-2 focus-visible:ring-offset-portfolio-bg md:inline-flex"
        >
          <Download size={16} aria-hidden="true" />
          Download CV
        </a>

        <button
          type="button"
          className="inline-flex rounded-md p-2 text-portfolio-text transition-colors hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-portfolio-primary lg:hidden"
          aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
        >
          {isMenuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
        </button>
      </nav>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="overflow-hidden border-t border-portfolio-border/70 lg:hidden"
          >
            <div className="portfolio-container flex flex-col gap-1 py-4">
              {navigationItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={closeMenu}
                  className="rounded-md px-3 py-2.5 text-sm text-portfolio-text-muted transition-colors hover:bg-white/5 hover:text-portfolio-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-portfolio-primary"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="/Abdalrhman-Ghanem-CV.pdf"
                download
                onClick={closeMenu}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-md bg-portfolio-primary px-4 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-portfolio-primary-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-portfolio-primary"
              >
                <Download size={16} aria-hidden="true" />
                Download CV
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}

export default Navbar
