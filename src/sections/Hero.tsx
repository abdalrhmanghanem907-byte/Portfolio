import { motion } from 'framer-motion'
import { ArrowDownRight, Braces, Code2, Download, Server, Sparkles } from 'lucide-react'
import portrait from '../assets/abdulrahman-ghanem-portrait.jpeg'

const technologies = [
  { name: 'React', icon: Braces, position: 'left-0 top-[17%] sm:-left-8' },
  { name: 'TypeScript', icon: Code2, position: 'right-0 top-[33%] sm:-right-10' },
  { name: 'Node.js', icon: Server, position: 'bottom-[22%] left-0 sm:-left-12' },
  { name: 'Laravel', icon: Sparkles, position: 'bottom-[8%] right-0 sm:-right-8' },
] as const

const codeParticles = ['<>', '{ }', '=>', '</>', '01']

function Hero() {
  return (
    <section className="relative isolate overflow-hidden py-20 sm:py-28 lg:min-h-[calc(100svh-4.5rem)] lg:py-20" aria-labelledby="hero-title">
      <div className="pointer-events-none absolute inset-0 -z-20 bg-portfolio-bg" />
      <div className="pointer-events-none absolute -left-48 top-8 -z-10 size-[34rem] rounded-full bg-blue-500/15 blur-[9rem]" />
      <div className="pointer-events-none absolute -right-48 top-1/4 -z-10 size-[36rem] rounded-full bg-cyan-400/14 blur-[10rem]" />
      <div className="pointer-events-none absolute bottom-0 left-1/3 -z-10 size-[28rem] rounded-full bg-sky-500/10 blur-[9rem]" />
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.16]"
        style={{
          backgroundImage: 'linear-gradient(rgba(148, 163, 184, 0.11) 1px, transparent 1px), linear-gradient(90deg, rgba(148, 163, 184, 0.11) 1px, transparent 1px)',
          backgroundSize: '3.5rem 3.5rem',
          maskImage: 'linear-gradient(to bottom, black, transparent 82%)',
        }}
      />
      {codeParticles.map((particle, index) => (
        <motion.span
          key={particle}
          aria-hidden="true"
          animate={{ y: [0, -12, 0], opacity: [0.16, 0.36, 0.16] }}
          transition={{ duration: 5 + index, repeat: Infinity, ease: 'easeInOut', delay: index * 0.45 }}
          className={`pointer-events-none absolute -z-10 hidden font-mono text-xs text-portfolio-primary/50 lg:block ${[
            'left-[8%] top-[22%]',
            'right-[13%] top-[17%]',
            'left-[43%] top-[13%]',
            'left-[18%] bottom-[16%]',
            'right-[6%] bottom-[24%]',
          ][index]}`}
        >
          {particle}
        </motion.span>
      ))}

      <div className="portfolio-container grid items-center gap-14 lg:grid-cols-[minmax(0,1.2fr)_minmax(22rem,0.98fr)] lg:gap-16 xl:gap-24">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
          className="relative z-10"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-portfolio-primary/25 bg-portfolio-primary/10 px-3 py-1.5 text-xs font-medium tracking-wide text-portfolio-primary shadow-[0_0_2rem_rgba(34,211,238,0.08)] backdrop-blur-md">
            <span className="size-1.5 rounded-full bg-portfolio-primary shadow-[0_0_0.7rem_var(--color-primary)]" />
            Available for opportunities
          </span>

          <h1 id="hero-title" className="mt-7 max-w-3xl text-5xl font-bold tracking-[-0.045em] text-portfolio-text sm:text-6xl lg:text-7xl xl:text-[5.15rem] xl:leading-[0.98]">
            Abdulrahman <span className="text-portfolio-primary">Ghanem</span>
          </h1>
          <p className="mt-5 text-xl font-medium text-portfolio-primary-strong sm:text-2xl">Full Stack Developer</p>
          <p className="mt-6 max-w-2xl text-base leading-8 text-portfolio-text-muted sm:text-lg">
            Building modern, scalable and user-friendly web applications using React, TypeScript, Node.js and Laravel.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <motion.a
              href="#projects"
              whileHover={{ y: -3, scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center justify-center gap-2 rounded-md bg-portfolio-primary px-5 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-950/25 transition-colors hover:bg-portfolio-primary-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-portfolio-primary focus-visible:ring-offset-2 focus-visible:ring-offset-portfolio-bg"
            >
              View Projects
              <ArrowDownRight size={17} aria-hidden="true" />
            </motion.a>
            <motion.a
              href="/Abdalrhman-Ghanem-CV.pdf"
              download
              whileHover={{ y: -3, scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center justify-center gap-2 rounded-md border border-portfolio-border bg-white/[0.03] px-5 py-3 text-sm font-semibold text-portfolio-text backdrop-blur-sm transition-colors hover:border-portfolio-primary/40 hover:bg-white/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-portfolio-primary focus-visible:ring-offset-2 focus-visible:ring-offset-portfolio-bg"
            >
              <Download size={17} aria-hidden="true" />
              Download CV
            </motion.a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 26, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.08, ease: 'easeOut' }}
          className="relative mx-auto w-full max-w-[31rem] pt-5 sm:pt-8 lg:pt-0"
        >
          <div className="pointer-events-none absolute inset-x-[12%] bottom-[8%] top-[16%] rounded-[2rem] bg-cyan-400/25 blur-[4rem]" />
          <motion.div
            animate={{ y: [0, -9, 0], rotate: [0, 0.25, 0] }}
            transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
            className="relative rounded-[1.8rem] border border-portfolio-primary/25 bg-portfolio-surface/50 p-2 shadow-2xl shadow-cyan-950/40 backdrop-blur-xl"
          >
            <div className="rounded-[1.35rem] border border-white/10 bg-portfolio-bg/35 p-2">
              <div className="relative overflow-hidden rounded-[1rem] border border-portfolio-border bg-[linear-gradient(145deg,rgba(34,211,238,0.15),rgba(7,17,31,0.5)_38%,rgba(12,27,45,0.82))]">
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-portfolio-primary to-transparent opacity-90" />
                <img
                  src={portrait}
                  alt="Abdulrahman Ghanem in a professional portrait"
                  className="relative z-10 h-auto w-full max-h-[40rem] object-contain object-bottom"
                  loading="eager"
                  fetchPriority="high"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-1/3 bg-gradient-to-t from-portfolio-bg/40 to-transparent" />
              </div>
            </div>
          </motion.div>

          {technologies.map((technology, index) => {
            const Icon = technology.icon

            return (
              <motion.div
                key={technology.name}
                aria-hidden="true"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1, y: [0, -6, 0] }}
                transition={{
                  opacity: { duration: 0.35, delay: 0.42 + index * 0.08 },
                  scale: { duration: 0.35, delay: 0.42 + index * 0.08 },
                  y: { duration: 4.8 + index * 0.45, repeat: Infinity, ease: 'easeInOut', delay: index * 0.3 },
                }}
                whileHover={{ scale: 1.05 }}
                className={`absolute z-20 hidden items-center gap-2 rounded-xl border border-white/15 bg-portfolio-surface/75 px-3 py-2 text-xs font-medium text-portfolio-text shadow-xl shadow-slate-950/30 backdrop-blur-xl sm:flex ${technology.position}`}
              >
                <Icon size={15} className="text-portfolio-primary" />
                {technology.name}
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}

export default Hero
