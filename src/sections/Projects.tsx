import { motion } from 'framer-motion'
import { ArrowUpRight, Code2, ExternalLink, GitBranch, ShoppingBag, SquareTerminal } from 'lucide-react'
import { projects } from '../data/projects'
import type { PortfolioProject } from '../types/portfolio'

const projectVisuals: Record<PortfolioProject['visual'], typeof ShoppingBag> = {
  commerce: ShoppingBag,
  portfolio: Code2,
  fullstack: SquareTerminal,
}

const visualThemes: Record<PortfolioProject['visual'], { orb: string; panel: string; accent: string }> = {
  commerce: {
    orb: 'bg-cyan-400/25',
    panel: 'border-cyan-300/20 bg-cyan-300/[0.04]',
    accent: 'bg-cyan-300',
  },
  portfolio: {
    orb: 'bg-blue-400/25',
    panel: 'border-blue-300/20 bg-blue-300/[0.04]',
    accent: 'bg-blue-300',
  },
  fullstack: {
    orb: 'bg-emerald-400/25',
    panel: 'border-emerald-300/20 bg-emerald-300/[0.04]',
    accent: 'bg-emerald-300',
  },
}

function Projects() {
  return (
    <section id="projects" className="py-20 sm:py-28" aria-labelledby="projects-title">
      <div className="portfolio-container">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end"
        >
          <div>
            <p className="font-mono text-sm text-portfolio-primary">03 / Selected work</p>
            <h2 id="projects-title" className="mt-3 text-3xl font-bold tracking-tight text-portfolio-text sm:text-4xl">
              Featured Projects
            </h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-portfolio-text-muted sm:text-right">
            A selection of product-focused work across frontend systems and full stack applications.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project, index) => {
            const VisualIcon = projectVisuals[project.visual]
            const visualTheme = visualThemes[project.visual]

            return (
              <motion.article
                key={project.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: index * 0.1 }}
                whileHover={{ y: -6 }}
                className="group flex overflow-hidden rounded-2xl border border-portfolio-border bg-portfolio-surface/55 shadow-xl shadow-slate-950/10 backdrop-blur-xl transition-colors hover:border-portfolio-primary/35"
              >
                <div className="flex w-full flex-col">
                  <div className="relative aspect-[16/9] overflow-hidden border-b border-portfolio-border bg-[linear-gradient(135deg,rgba(12,27,45,0.96),rgba(7,17,31,0.99))] p-5">
                    <div className={`absolute -right-12 -top-12 size-48 rounded-full blur-3xl ${visualTheme.orb}`} />
                    <div className={`relative h-full overflow-hidden rounded-xl border p-4 ${visualTheme.panel}`}>
                      <div className="flex items-center gap-1.5">
                        <span className="size-1.5 rounded-full bg-rose-300/70" />
                        <span className="size-1.5 rounded-full bg-amber-300/70" />
                        <span className="size-1.5 rounded-full bg-emerald-300/70" />
                        <span className="ml-2 h-1.5 w-20 rounded-full bg-white/10" />
                      </div>
                      <div className="mt-5 grid grid-cols-[0.65fr_1fr] gap-3">
                        <div className="space-y-2">
                          <div className={`h-2 rounded-full ${visualTheme.accent} opacity-75`} />
                          <div className="h-2 w-4/5 rounded-full bg-white/10" />
                          <div className="h-2 w-3/5 rounded-full bg-white/[0.07]" />
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                          <div className="rounded-md bg-white/[0.08]" />
                          <div className="rounded-md bg-white/[0.05]" />
                        </div>
                      </div>
                      <div className="absolute bottom-4 right-4 flex size-10 items-center justify-center rounded-xl border border-white/10 bg-portfolio-bg/65 text-portfolio-primary shadow-lg backdrop-blur transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                        <VisualIcon size={20} aria-hidden="true" />
                      </div>
                    </div>
                    <span className="absolute bottom-7 left-7 font-mono text-[0.65rem] uppercase tracking-[0.18em] text-portfolio-text-muted">
                      {project.category}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="text-xl font-semibold text-portfolio-text">{project.name}</h3>
                      <span className="shrink-0 font-mono text-[0.65rem] uppercase tracking-[0.16em] text-portfolio-primary">Featured</span>
                    </div>
                    <p className="mt-3 text-sm leading-6 text-portfolio-text-muted">{project.description}</p>

                    <ul className="mt-6 flex flex-wrap gap-2" aria-label={`${project.name} technologies`}>
                      {project.technologies.map((technology) => (
                        <li key={technology}>
                          <span className="rounded-full border border-portfolio-primary/15 bg-portfolio-primary/[0.06] px-2.5 py-1 text-xs font-medium text-portfolio-text-muted transition-colors group-hover:border-portfolio-primary/30 group-hover:text-portfolio-text">
                            {technology}
                          </span>
                        </li>
                      ))}
                    </ul>

                    {(project.githubUrl || project.liveUrl) && (
                      <div className="mt-7 flex flex-wrap gap-2">
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-md border border-portfolio-border px-3 py-2 text-xs font-semibold text-portfolio-text transition-colors hover:border-portfolio-primary/40 hover:text-portfolio-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-portfolio-primary"
                            aria-label={`View ${project.name} source on GitHub`}
                          >
                            <GitBranch size={15} aria-hidden="true" />
                            GitHub
                          </a>
                        )}
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-md bg-portfolio-primary px-3 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-portfolio-primary-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-portfolio-primary"
                            aria-label={`View ${project.name} live demo`}
                          >
                            Live Demo
                            <ExternalLink size={15} aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    )}
                    {project.caseStudyUrl && (
                      <a
                        href={project.caseStudyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-6 inline-flex w-fit items-center gap-2 text-sm font-semibold text-portfolio-primary transition-colors hover:text-portfolio-primary-strong focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-portfolio-primary"
                        aria-label={`View ${project.name} case study`}
                      >
                        View Case Study
                        <ArrowUpRight size={16} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Projects
