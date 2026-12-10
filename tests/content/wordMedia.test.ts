import { describe, expect, it } from 'vitest'
import { categoryData, categoryIds } from '../../src/content/categories'
import { lookupWordMedia, type WordMedia } from '../../src/content/wordMedia'

describe('wordMedia', () => {
  it('provides a description and HTTPS image URL for every English word in every category', () => {
    for (const id of categoryIds) {
      const entries = categoryData[id]?.en ?? []
      expect(entries.length).toBeGreaterThan(0)
      for (const entry of entries) {
        const media: WordMedia | null = lookupWordMedia(id, entry.word)
        expect(media, `missing media for ${id}:${entry.word}`).not.toBeNull()
        expect(media!.description.trim().length).toBeGreaterThan(0)
        expect(media!.imageUrl).toMatch(/^https:\/\//)
      }
    }
  })

  it('maps non-English words via the English entry when category lengths match', () => {
    const enBeach = lookupWordMedia('places', 'Beach')
    const esPlaya = lookupWordMedia('places', 'Playa')
    expect(enBeach).not.toBeNull()
    expect(esPlaya).toEqual(enBeach)
  })

  it('returns null for unknown categories or words', () => {
    expect(lookupWordMedia('unknown_category', 'Beach')).toBeNull()
    expect(lookupWordMedia('places', 'NonexistentWord')).toBeNull()
  })
})
