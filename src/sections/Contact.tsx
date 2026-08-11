import { motion } from 'framer-motion'
import { ArrowUpRight, GitBranch, Mail, Network, Send, type LucideIcon } from 'lucide-react'
import { useState, type FormEvent } from 'react'

interface ContactMethod {
  label: string
  value: string
  icon: LucideIcon
  href: string
  isExternal?: boolean
}

const contactMethods: ContactMethod[] = [
  { label: 'Email', value: 'abdalrhmanghanem907@gmail.com', icon: Mail, href: 'mailto:abdalrhmanghanem907@gmail.com' },
  {
    label: 'GitHub',
    value: 'abdalrhmanghanem907-byte',
    icon: GitBranch,
    href: 'https://github.com/abdalrhmanghanem907-byte',
    isExternal: true,
  },
  {
    label: 'LinkedIn',
    value: 'abdalrhman-ghanem-1128853b3',
    icon: Network,
    href: 'https://www.linkedin.com/in/abdalrhman-ghanem-1128853b3',
    isExternal: true,
  },
]

const contactEndpoint = import.meta.env.VITE_CONTACT_ENDPOINT
const contactEmail = 'abdalrhmanghanem907@gmail.com'

type SubmitStatus = { state: 'idle' | 'sending' } | { state: 'sent' | 'failed'; message: string }

function Contact() {
  const [status, setStatus] = useState<SubmitStatus>({ state: 'idle' })

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const form = event.currentTarget
    const formData = new FormData(form)

    if (!contactEndpoint) {
      const name = String(formData.get('name') ?? '')
      const message = String(formData.get('message') ?? '')
      const mailto = `mailto:${contactEmail}?subject=${encodeURIComponent(`Portfolio enquiry from ${name}`)}&body=${encodeURIComponent(message)}`

      window.location.href = mailto
      setStatus({ state: 'sent', message: `Opening your email client to send this message to ${contactEmail}.` })
      return
    }

    setStatus({ state: 'sending' })

    try {
      const response = await fetch(contactEndpoint, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: formData,
      })

      if (!response.ok) {
        throw new Error(`The message service responded with ${response.status} ${response.statusText}.`)
      }

      form.reset()
      setStatus({ state: 'sent', message: 'Thanks for reaching out, your message was sent successfully.' })
    } catch (error) {
      console.error('Contact form submission failed:', error)
      setStatus({
        state: 'failed',
        message: `${error instanceof Error ? error.message : 'The message could not be sent.'} Please email ${contactEmail} directly.`,
      })
    }
  }

  return (
    <section id="contact" className="py-20 sm:py-28" aria-labelledby="contact-title">
      <div className="portfolio-container">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl"
        >
          <p className="font-mono text-sm text-portfolio-primary">05 / Contact</p>
          <h2 id="contact-title" className="mt-3 text-3xl font-bold tracking-tight text-portfolio-text sm:text-4xl lg:text-5xl">
            Let&apos;s build something amazing together
          </h2>
          <p className="mt-5 max-w-2xl leading-7 text-portfolio-text-muted">
            Have an idea, a project or an opportunity? Send a message and let&apos;s start a conversation.
          </p>
        </motion.div>

        <div className="mt-12 grid items-start gap-6 lg:grid-cols-[minmax(16rem,0.75fr)_minmax(0,1.25fr)]">
          <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
            {contactMethods.map((method, index) => {
              const Icon = method.icon
              const content = (
                <>
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-portfolio-primary/10 text-portfolio-primary transition-transform duration-300 group-hover:scale-110">
                    <Icon size={19} aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="flex items-center gap-1.5 text-sm font-semibold text-portfolio-text">
                      {method.label}
                      {method.isExternal && <ArrowUpRight size={14} aria-hidden="true" />}
                    </span>
                    <span className="mt-1 block truncate text-xs text-portfolio-text-muted">{method.value}</span>
                  </span>
                </>
              )

              return (
                <motion.div
                  key={method.label}
                  initial={{ opacity: 0, x: -14 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: index * 0.08 }}
                >
                  <a
                    href={method.href}
                    target={method.isExternal ? '_blank' : undefined}
                    rel={method.isExternal ? 'noopener noreferrer' : undefined}
                    aria-label={`${method.label}: ${method.value}`}
                    className="group flex min-h-22 items-center gap-3 rounded-xl border border-portfolio-border bg-portfolio-surface/55 p-4 backdrop-blur-xl transition-colors hover:border-portfolio-primary/35"
                  >
                    {content}
                  </a>
                </motion.div>
              )
            })}
          </div>

          <motion.form
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            onSubmit={handleSubmit}
            className="rounded-2xl border border-portfolio-border bg-portfolio-surface/60 p-5 shadow-xl shadow-cyan-950/15 backdrop-blur-xl sm:p-7"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="grid gap-2 text-sm font-medium text-portfolio-text">
                Name
                <input
                  type="text"
                  name="name"
                  autoComplete="name"
                  required
                  placeholder="Your name"
                  className="h-11 rounded-md border border-portfolio-border bg-portfolio-bg/50 px-3 text-sm text-portfolio-text outline-none placeholder:text-portfolio-text-muted/70 transition-colors focus:border-portfolio-primary focus:ring-2 focus:ring-portfolio-primary/20"
                />
              </label>
              <label className="grid gap-2 text-sm font-medium text-portfolio-text">
                Email
                <input
                  type="email"
                  name="email"
                  autoComplete="email"
                  required
                  placeholder="you@example.com"
                  className="h-11 rounded-md border border-portfolio-border bg-portfolio-bg/50 px-3 text-sm text-portfolio-text outline-none placeholder:text-portfolio-text-muted/70 transition-colors focus:border-portfolio-primary focus:ring-2 focus:ring-portfolio-primary/20"
                />
              </label>
            </div>

            <label className="mt-5 grid gap-2 text-sm font-medium text-portfolio-text">
              Message
              <textarea
                name="message"
                required
                rows={6}
                placeholder="Tell me a little about your project..."
                className="resize-y rounded-md border border-portfolio-border bg-portfolio-bg/50 px-3 py-3 text-sm text-portfolio-text outline-none placeholder:text-portfolio-text-muted/70 transition-colors focus:border-portfolio-primary focus:ring-2 focus:ring-portfolio-primary/20"
              />
            </label>

            <button
              type="submit"
              disabled={status.state === 'sending'}
              className="mt-6 inline-flex disabled:cursor-not-allowed disabled:opacity-60 items-center justify-center gap-2 rounded-md bg-portfolio-primary px-5 py-3 text-sm font-semibold text-slate-950 transition-transform hover:-translate-y-0.5 hover:bg-portfolio-primary-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-portfolio-primary focus-visible:ring-offset-2 focus-visible:ring-offset-portfolio-bg"
            >
              {status.state === 'sending' ? 'Sending...' : 'Send Message'}
              <Send size={16} aria-hidden="true" />
            </button>

            <p
              role={status.state === 'failed' ? 'alert' : 'status'}
              aria-live="polite"
              className={`mt-4 min-h-5 text-sm ${status.state === 'failed' ? 'text-rose-300' : 'text-portfolio-primary'}`}
            >
              {status.state === 'sent' || status.state === 'failed' ? status.message : ''}
            </p>
          </motion.form>
        </div>
      </div>
    </section>
  )
}

export default Contact
