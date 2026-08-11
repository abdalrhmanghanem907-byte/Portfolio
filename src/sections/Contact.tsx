import { motion } from 'framer-motion'
import { ArrowUpRight, Send } from 'lucide-react'
import { type FormEvent } from 'react'
import { Button } from '../components/Button'
import SectionHeading from '../components/SectionHeading'
import { socialProfiles } from '../data/social'
import { cn } from '../lib/classNames'
import { externalLinkProps } from '../lib/links'
import { reveal, staggerDelay } from '../lib/motion'
import { cardSurface, iconBadge } from '../lib/styles'

const fieldClasses =
  'rounded-md border border-portfolio-border bg-portfolio-bg/50 px-3 text-sm text-portfolio-text outline-none placeholder:text-portfolio-text-muted/70 transition-colors focus:border-portfolio-primary focus:ring-2 focus:ring-portfolio-primary/20'

const fieldLabelClasses = 'grid gap-2 text-sm font-medium text-portfolio-text'

function Contact() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    // A future email service submission will be integrated here.
  }

  return (
    <section id="contact" className="py-20 sm:py-28" aria-labelledby="contact-title">
      <div className="portfolio-container">
        <SectionHeading
          eyebrow="05 / Contact"
          title="Let's build something amazing together"
          titleId="contact-title"
          description="Have an idea, a project or an opportunity? Send a message and let's start a conversation."
          className="max-w-3xl"
          titleClassName="lg:text-5xl"
          descriptionClassName="mt-5 max-w-2xl"
        />

        <div className="mt-12 grid items-start gap-6 lg:grid-cols-[minmax(16rem,0.75fr)_minmax(0,1.25fr)]">
          <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
            {socialProfiles.map((profile, index) => {
              const Icon = profile.icon

              return (
                <motion.div
                  key={profile.label}
                  {...reveal({ x: -14, duration: 0.35, delay: staggerDelay(index, 0.08), amount: 0.2 })}
                >
                  <a
                    href={profile.href}
                    {...externalLinkProps(profile.isExternal)}
                    aria-label={`${profile.label}: ${profile.value}`}
                    className={cn(
                      cardSurface,
                      'group flex min-h-22 items-center gap-3 rounded-xl bg-portfolio-surface/55 p-4 hover:border-portfolio-primary/35',
                    )}
                  >
                    <span className={cn(iconBadge, 'size-10 shrink-0 transition-transform duration-300 group-hover:scale-110')}>
                      <Icon size={19} aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span className="flex items-center gap-1.5 text-sm font-semibold text-portfolio-text">
                        {profile.label}
                        {profile.isExternal && <ArrowUpRight size={14} aria-hidden="true" />}
                      </span>
                      <span className="mt-1 block truncate text-xs text-portfolio-text-muted">{profile.value}</span>
                    </span>
                  </a>
                </motion.div>
              )
            })}
          </div>

          <motion.form
            {...reveal({ y: 18, duration: 0.5, delay: 0.1, amount: 0.2 })}
            onSubmit={handleSubmit}
            className={cn(cardSurface, 'rounded-2xl bg-portfolio-surface/60 p-5 shadow-xl shadow-cyan-950/15 sm:p-7')}
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <label className={fieldLabelClasses}>
                Name
                <input
                  type="text"
                  name="name"
                  autoComplete="name"
                  required
                  placeholder="Your name"
                  className={cn('h-11', fieldClasses)}
                />
              </label>
              <label className={fieldLabelClasses}>
                Email
                <input
                  type="email"
                  name="email"
                  autoComplete="email"
                  required
                  placeholder="you@example.com"
                  className={cn('h-11', fieldClasses)}
                />
              </label>
            </div>

            <label className={cn('mt-5', fieldLabelClasses)}>
              Message
              <textarea
                name="message"
                required
                rows={6}
                placeholder="Tell me a little about your project..."
                className={cn('resize-y py-3', fieldClasses)}
              />
            </label>

            <Button
              type="submit"
              size="lg"
              withRingOffset
              className="mt-6 transition-transform hover:-translate-y-0.5"
            >
              Send Message
              <Send size={16} aria-hidden="true" />
            </Button>
          </motion.form>
        </div>
      </div>
    </section>
  )
}

export default Contact
