import { motion } from 'framer-motion'
import { Braces, Code2, Database, GitBranch, MonitorCog, ServerCog, Wrench } from 'lucide-react'

const skillCategories = [
  {
    title: 'Frontend Development',
    description: 'Responsive interfaces built for clarity, performance and maintainability.',
    icon: MonitorCog,
    skills: [
      { name: 'React.js', icon: Braces },
      { name: 'TypeScript', icon: Code2 },
      { name: 'JavaScript', icon: Code2 },
      { name: 'Tailwind CSS', icon: Wrench },
      { name: 'Bootstrap', icon: Wrench },
      { name: 'HTML5', icon: Code2 },
      { name: 'CSS3', icon: Code2 },
    ],
  },
  {
    title: 'Backend Development',
    description: 'Reliable services and APIs that support products as they grow.',
    icon: ServerCog,
    skills: [
      { name: 'Node.js', icon: ServerCog },
      { name: 'Laravel', icon: ServerCog },
      { name: 'REST APIs', icon: Database },
    ],
  },
  {
    title: 'Tools & Workflow',
    description: 'A practical development workflow for shipping with confidence.',
    icon: Wrench,
    skills: [
      { name: 'Git', icon: GitBranch },
      { name: 'GitHub', icon: GitBranch },
      { name: 'Vite', icon: Wrench },
      { name: 'Docker', icon: Database },
      { name: 'Databases', icon: Database },
    ],
  },
] as const

function Skills() {
  return (
    <section id="skills" className="border-y border-portfolio-border bg-portfolio-surface/25 py-20 sm:py-28" aria-labelledby="skills-title">
      <div className="portfolio-container">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl"
        >
          <p className="font-mono text-sm text-portfolio-primary">02 / Capabilities</p>
          <h2 id="skills-title" className="mt-3 text-3xl font-bold tracking-tight text-portfolio-text sm:text-4xl">
            Skills &amp; Technologies
          </h2>
          <p className="mt-4 leading-7 text-portfolio-text-muted">
            A full stack toolkit for turning product ideas into polished, dependable web experiences.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {skillCategories.map((category, index) => {
            const CategoryIcon = category.icon

            return (
              <motion.article
                key={category.title}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: index * 0.1 }}
                whileHover={{ y: -6 }}
                className="group rounded-2xl border border-portfolio-border bg-portfolio-bg/40 p-6 shadow-lg shadow-slate-950/10 backdrop-blur-xl transition-colors hover:border-portfolio-primary/35 sm:p-7"
              >
                <div className="flex size-11 items-center justify-center rounded-xl bg-portfolio-primary/10 text-portfolio-primary transition-transform duration-300 group-hover:scale-110">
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
