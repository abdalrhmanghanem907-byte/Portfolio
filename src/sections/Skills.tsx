import { motion } from 'framer-motion'
import SectionHeading from '../components/SectionHeading'
import { skillCategories } from '../data/skills'
import { cardHover, reveal, staggerDelay } from '../lib/motion'
import { cn } from '../lib/classNames'
import { cardSurface, iconBadge } from '../lib/styles'

function Skills() {
  return (
    <section id="skills" className="border-y border-portfolio-border bg-portfolio-surface/25 py-20 sm:py-28" aria-labelledby="skills-title">
      <div className="portfolio-container">
        <SectionHeading
          eyebrow="02 / Capabilities"
          title="Skills & Technologies"
          titleId="skills-title"
          description="A full stack toolkit for turning product ideas into polished, dependable web experiences."
          className="max-w-2xl"
        />

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {skillCategories.map((category, index) => {
            const CategoryIcon = category.icon

            return (
              <motion.article
                key={category.title}
                {...reveal({ y: 22, duration: 0.45, delay: staggerDelay(index), amount: 0.15 })}
                whileHover={cardHover}
                className={cn(cardSurface, 'group rounded-2xl bg-portfolio-bg/40 p-6 shadow-lg shadow-slate-950/10 hover:border-portfolio-primary/35 sm:p-7')}
              >
                <div className={cn(iconBadge, 'size-11 transition-transform duration-300 group-hover:scale-110')}>
                  <CategoryIcon size={22} aria-hidden="true" />
                </div>
                <h3 className="mt-6 text-xl font-semibold text-portfolio-text">{category.title}</h3>
                <p className="mt-3 min-h-14 text-sm leading-6 text-portfolio-text-muted">{category.description}</p>

                <ul className="mt-7 flex flex-wrap gap-2" aria-label={`${category.title} skills`}>
                  {category.skills.map((skill) => {
                    const SkillIcon = skill.icon

                    return (
                      <li key={skill.name}>
                        <span className="inline-flex items-center gap-1.5 rounded-md border border-portfolio-border bg-white/[0.03] px-2.5 py-1.5 text-xs font-medium text-portfolio-text-muted transition-colors group-hover:border-portfolio-primary/20 group-hover:text-portfolio-text">
                          <SkillIcon size={13} className="text-portfolio-primary" aria-hidden="true" />
                          {skill.name}
                        </span>
                      </li>
                    )
                  })}
                </ul>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Skills
