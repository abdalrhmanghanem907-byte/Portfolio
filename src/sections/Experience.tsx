import { motion } from 'framer-motion'
import { BookOpen, Boxes, Code2, GraduationCap, type LucideIcon } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import TagList from '../components/TagList'
import { experienceEntries } from '../data/experience'
import { cn } from '../lib/classNames'
import { reveal, staggerDelay } from '../lib/motion'
import { cardSurface } from '../lib/styles'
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
        <SectionHeading
          eyebrow="04 / Journey"
          title="Experience"
          titleId="experience-title"
          description="A focused path of engineering education, continuous learning and hands-on application building."
          className="max-w-2xl"
        />

        <ol className="relative mt-12 space-y-5 before:absolute before:bottom-7 before:left-5 before:top-7 before:w-px before:bg-portfolio-border sm:before:left-7">
          {experienceEntries.map((entry, index) => {
            const Icon = timelineIcons[entry.type]

            return (
              <motion.li
                key={entry.title}
                {...reveal({ x: -18, duration: 0.45, delay: staggerDelay(index, 0.08), amount: 0.15 })}
                className="relative pl-14 sm:pl-20"
              >
                <div className="absolute left-0 top-6 flex size-10 items-center justify-center rounded-xl border border-portfolio-primary/25 bg-portfolio-bg text-portfolio-primary shadow-lg shadow-cyan-950/15 sm:left-2 sm:size-11">
                  <Icon size={20} aria-hidden="true" />
                </div>

                <article className={cn(cardSurface, 'rounded-2xl bg-portfolio-bg/45 p-5 shadow-lg shadow-slate-950/10 hover:border-portfolio-primary/30 sm:p-6')}>
                  <p className="font-mono text-xs uppercase tracking-[0.16em] text-portfolio-primary">{entry.subtitle}</p>
                  <h3 className="mt-2 text-xl font-semibold text-portfolio-text">{entry.title}</h3>
                  <p className="mt-3 leading-7 text-portfolio-text-muted">{entry.description}</p>

                  {entry.technologies && (
                    <TagList items={entry.technologies} label={`${entry.title} technologies`} className="mt-5" />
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
