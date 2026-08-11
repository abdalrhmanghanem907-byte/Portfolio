import { describe, expect, it } from 'vitest'
import { projects } from './projects'

const validVisuals = ['commerce', 'portfolio', 'fullstack']

describe('projects data', () => {
  it('is a non-empty list', () => {
    expect(projects.length).toBeGreaterThan(0)
  })

  it('uses unique project names', () => {
    expect(new Set(projects.map((project) => project.name)).size).toBe(projects.length)
  })

  it.each(projects.map((project) => [project.name, project] as const))(
    '%s has the required copy, technologies and a supported visual',
    (_name, project) => {
      expect(project.name.trim()).not.toBe('')
      expect(project.category.trim()).not.toBe('')
      expect(project.description.trim()).not.toBe('')
      expect(project.technologies.length).toBeGreaterThan(0)
      expect(project.technologies.every((technology) => technology.trim() !== '')).toBe(true)
      expect(validVisuals).toContain(project.visual)
    },
  )

  it('only uses absolute http(s) urls for optional links', () => {
    for (const project of projects) {
      for (const url of [project.githubUrl, project.liveUrl, project.caseStudyUrl]) {
        if (url !== undefined) {
          expect(url).toMatch(/^https?:\/\//)
        }
      }
    }
  })
})
