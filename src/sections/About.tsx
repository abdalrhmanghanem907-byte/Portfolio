import { motion } from 'framer-motion'
import { CodeXml, FolderCheck, GraduationCap, Layers3, Sparkles, UserRound } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import { cn } from '../lib/classNames'
import { reveal, staggerDelay } from '../lib/motion'
import { iconBadge } from '../lib/styles'

const statistics = [
  { label: 'Projects Completed', value: '10+', icon: FolderCheck },
  { label: 'Technologies', value: '6+', icon: CodeXml },
  { label: 'Years Learning', value: '3+', icon: GraduationCap },
] as const

function About() {
  return (
    <section id="about" className="py-20 sm:py-28" aria-labelledby="about-title">
      <div className="portfolio-container">
        <SectionHeading eyebrow="01 / About" title="About Me" titleId="about-title" />

        <div className="mt-12 grid items-start gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(20rem,0.9fr)] lg:gap-16">
          <motion.div {...reveal({ x: -18, duration: 0.55, amount: 0.2 })}>
            <p className="text-lg leading-8 text-portfolio-text-muted sm:text-xl sm:leading-9">
              I&apos;m <span className="font-medium text-portfolio-text">Abdalrhman Ghanem</span>, a Full Stack Developer focused on building scalable web applications that feel clear, fast and purposeful.
            </p>
            <p className="mt-5 leading-8 text-portfolio-text-muted">
              I work across React, TypeScript, JavaScript and Tailwind CSS to create polished modern UI/UX, and use Node.js and Laravel to build dependable backend APIs. I care about clean code, thoughtful architecture and solving real problems with practical solutions.
            </p>

            <div className="mt-8 flex flex-wrap gap-2" aria-label="Core technologies">
              {['React', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Node.js', 'Laravel'].map((technology) => (
                <span key={technology} className="rounded-full border border-portfolio-border bg-white/[0.03] px-3 py-1.5 text-sm text-portfolio-text-muted">
                  {technology}
                </span>
              ))}
            </div>

            <div className="mt-10 grid gap-3 sm:grid-cols-3">
              {statistics.map((statistic, index) => {
                const Icon = statistic.icon

                return (
                  <motion.div
                    key={statistic.label}
                    {...reveal({ y: 12, duration: 0.35, delay: staggerDelay(index, 0.08), amount: 0.2 })}
                    className="rounded-xl border border-portfolio-border bg-portfolio-surface/50 p-4 backdrop-blur-sm"
                  >
                    <Icon size={18} className="text-portfolio-primary" aria-hidden="true" />
                    <p className="mt-5 text-2xl font-bold text-portfolio-text">{statistic.value}</p>
                    <p className="mt-1 text-xs leading-5 text-portfolio-text-muted">{statistic.label}</p>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>

          <motion.aside
            {...reveal({ x: 18, duration: 0.55, delay: 0.08, amount: 0.2 })}
            className="rounded-2xl border border-portfolio-border bg-portfolio-surface/60 p-6 shadow-xl shadow-cyan-950/15 backdrop-blur-xl sm:p-7"
            aria-label="Professional profile"
          >
            <div className={cn(iconBadge, 'size-11')}>
              <UserRound size={22} aria-hidden="true" />
            </div>
            <dl className="mt-7 space-y-6">
              <div>
                <dt className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-portfolio-text-muted">
                  <Sparkles size={14} className="text-portfolio-primary" aria-hidden="true" />
                  Role
                </dt>
                <dd className="mt-2 text-lg font-semibold text-portfolio-text">Full Stack Developer</dd>
              </div>
              <div className="border-t border-portfolio-border pt-6">
                <dt className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-portfolio-text-muted">
                  <Layers3 size={14} className="text-portfolio-primary" aria-hidden="true" />
                  Focus
                </dt>
                <dd className="mt-2 leading-7 text-portfolio-text">Frontend Architecture &amp; Backend APIs</dd>
              </div>
              <div className="border-t border-portfolio-border pt-6">
                <dt className="text-xs font-medium uppercase tracking-[0.16em] text-portfolio-text-muted">Technologies</dt>
                <dd className="mt-2 text-portfolio-text">React, Node.js, Laravel</dd>
              </div>
            </dl>
          </motion.aside>
        </div>
      </div>
    </section>
  )
}

export default About
