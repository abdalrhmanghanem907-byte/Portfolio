import { motion } from 'framer-motion'
import { BookOpen, Boxes, Code2, GraduationCap, type LucideIcon } from 'lucide-react'
import { experienceEntries } from '../data/experience'
import type { ExperienceEntry } from '../types/portfolio'

const timelineIcons: Record<ExperienceEntry['type'], LucideIcon> = {
  education: GraduationCap,
  journey: BookOpen,
  technical: Code2,
  projects: Boxes,
}

function Experience() {
  return (
    <section id="experience" className="border-y border-portfolio-border bg-portfolio-surface/25 py-20 sm:py-28" aria-labelledby="experience-title">
      <div className="portfolio-container">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl"
        >
          <p className="font-mono text-sm text-portfolio-primary">04 / Journey</p>
          <h2 id="experience-title" className="mt-3 text-3xl font-bold tracking-tight text-portfolio-text sm:text-4xl">
            Experience
          </h2>
          <p className="mt-4 leading-7 text-portfolio-text-muted">
            A focused path of engineering education, continuous learning and hands-on application building.
          </p>
        </motion.div>

        <ol className="relative mt-12 space-y-5 before:absolute before:bottom-7 before:left-5 before:top-7 before:w-px before:bg-portfolio-border sm:before:left-7">
          {experienceEntries.map((entry, index) => {
            const Icon = timelineIcons[entry.type]

            return (
              <motion.li
                key={entry.title}
                initial={{ opacity: 0, x: -18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="relative pl-14 sm:pl-20"
              >
                <div className="absolute left-0 top-6 flex size-10 items-center justify-center rounded-xl border border-portfolio-primary/25 bg-portfolio-bg text-portfolio-primary shadow-lg shadow-cyan-950/15 sm:left-2 sm:size-11">
                  <Icon size={20} aria-hidden="true" />
                </div>

                <article className="rounded-2xl border border-portfolio-border bg-portfolio-bg/45 p-5 shadow-lg shadow-slate-950/10 backdrop-blur-xl transition-colors hover:border-portfolio-primary/30 sm:p-6">
                  <p className="font-mono text-xs uppercase tracking-[0.16em] text-portfolio-primary">{entry.subtitle}</p>
                  <h3 className="mt-2 text-xl font-semibold text-portfolio-text">{entry.title}</h3>
                  <p className="mt-3 leading-7 text-portfolio-text-muted">{entry.description}</p>

                  {entry.technologies && (
                    <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${entry.title} technologies`}>
                      {entry.technologies.map((technology) => (
                        <li key={technology}>
                          <span className="rounded-full border border-portfolio-primary/15 bg-portfolio-primary/[0.06] px-2.5 py-1 text-xs font-medium text-portfolio-text-muted">
                            {technology}
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                </article>
              </motion.li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}

export default Experience
