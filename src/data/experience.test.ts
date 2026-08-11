import { describe, expect, it } from 'vitest'
import { experienceEntries } from './experience'

const validTypes = ['education', 'journey', 'technical', 'projects']

describe('experience data', () => {
  it('is a non-empty list', () => {
    expect(experienceEntries.length).toBeGreaterThan(0)
  })

  it('uses unique entry titles', () => {
    expect(new Set(experienceEntries.map((entry) => entry.title)).size).toBe(experienceEntries.length)
  })

  it('uses unique entry types so every timeline icon is distinct', () => {
    expect(new Set(experienceEntries.map((entry) => entry.type)).size).toBe(experienceEntries.length)
  })

  it.each(experienceEntries.map((entry) => [entry.title, entry] as const))(
    '%s has the required copy and a supported type',
    (_title, entry) => {
      expect(entry.title.trim()).not.toBe('')
      expect(entry.subtitle.trim()).not.toBe('')
      expect(entry.description.trim()).not.toBe('')
      expect(validTypes).toContain(entry.type)
    },
  )

  it('never declares an empty technology list', () => {
    for (const entry of experienceEntries) {
      if (entry.technologies !== undefined) {
        expect(entry.technologies.length).toBeGreaterThan(0)
        expect(entry.technologies.every((technology) => technology.trim() !== '')).toBe(true)
      }
    }
  })
})
