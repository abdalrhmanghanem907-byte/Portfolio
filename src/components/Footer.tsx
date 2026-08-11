import { socialProfiles } from '../data/social'
import { externalLinkProps } from '../lib/links'
import { focusRing } from '../lib/styles'

function Footer() {
  return (
    <footer className="site-footer border-t border-portfolio-border py-7">
      <div className="portfolio-container flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-portfolio-text-muted">© {new Date().getFullYear()} Abdalrhman Ghanem.</p>
        <div className="flex items-center gap-2" aria-label="Social links">
          {socialProfiles.map((profile) => {
            const Icon = profile.icon

            return (
              <a
                key={profile.label}
                href={profile.href}
                {...externalLinkProps(profile.isExternal)}
                aria-label={profile.isExternal ? `Visit Abdulrahman Ghanem's ${profile.label}` : 'Email Abdulrahman Ghanem'}
                className={`inline-flex size-9 items-center justify-center rounded-md border border-portfolio-border text-portfolio-text-muted transition-colors hover:border-portfolio-primary/40 hover:text-portfolio-primary ${focusRing}`}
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
