import { motion } from 'framer-motion'
import { CodeXml, FolderCheck, GraduationCap, Layers3, Sparkles, UserRound } from 'lucide-react'

const statistics = [
  { label: 'Projects Completed', value: '10+', icon: FolderCheck },
  { label: 'Technologies', value: '6+', icon: CodeXml },
  { label: 'Years Learning', value: '3+', icon: GraduationCap },
] as const

function About() {
  return (
    <section id="about" className="py-20 sm:py-28" aria-labelledby="about-title">
      <div className="portfolio-container">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
        >
          <p className="font-mono text-sm text-portfolio-primary">01 / About</p>
          <h2 id="about-title" className="mt-3 text-3xl font-bold tracking-tight text-portfolio-text sm:text-4xl">
            About Me
          </h2>
        </motion.div>

        <div className="mt-12 grid items-start gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(20rem,0.9fr)] lg:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
          >
            <p className="text-lg leading-8 text-portfolio-text-muted sm:text-xl sm:leading-9">
              I&apos;m <span className="font-medium text-portfolio-text">Abdulrahman Ghanem</span>, a Full Stack Developer focused on building scalable web applications that feel clear, fast and purposeful.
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
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.35, delay: index * 0.08 }}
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
            initial={{ opacity: 0, x: 18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="rounded-2xl border border-portfolio-border bg-portfolio-surface/60 p-6 shadow-xl shadow-cyan-950/15 backdrop-blur-xl sm:p-7"
            aria-label="Professional profile"
          >
            <div className="flex size-11 items-center justify-center rounded-xl bg-portfolio-primary/10 text-portfolio-primary">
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
