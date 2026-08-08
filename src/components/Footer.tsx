import { GitBranch, Mail, Network, type LucideIcon } from 'lucide-react'

interface SocialLink {
  label: string
  href: string
  icon: LucideIcon
  isExternal?: boolean
}

const socialLinks: SocialLink[] = [
  {
    label: 'Email',
    href: 'mailto:abdalrhmanghanem907@gmail.com',
    icon: Mail,
  },
  {
    label: 'GitHub',
    href: 'https://github.com/abdalrhmanghanem907-byte',
    icon: GitBranch,
    isExternal: true,
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/abdalrhman-ghanem-1128853b3',
    icon: Network,
    isExternal: true,
  },
] as const

function Footer() {
  return (
    <footer className="site-footer border-t border-portfolio-border py-7">
      <div className="portfolio-container flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-portfolio-text-muted">© {new Date().getFullYear()} Abdulrahman Ghanem.</p>
        <div className="flex items-center gap-2" aria-label="Social links">
          {socialLinks.map((link) => {
            const Icon = link.icon

            return (
              <a
                key={link.label}
                href={link.href}
                target={link.isExternal ? '_blank' : undefined}
                rel={link.isExternal ? 'noopener noreferrer' : undefined}
                aria-label={link.isExternal ? `Visit Abdulrahman Ghanem's ${link.label}` : 'Email Abdulrahman Ghanem'}
                className="inline-flex size-9 items-center justify-center rounded-md border border-portfolio-border text-portfolio-text-muted transition-colors hover:border-portfolio-primary/40 hover:text-portfolio-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-portfolio-primary"
              >
                <Icon size={17} aria-hidden="true" />
              </a>
            )
          })}
        </div>
      </div>
    </footer>
  )
}

export default Footer
