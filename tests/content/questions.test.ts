import { describe, expect, it } from 'vitest'
import { categoryData, categoryIds } from '../../src/content/categories'
import { questionData } from '../../src/content/questions'
import type { LocaleCode } from '../../src/domain/game/types'

const locales: LocaleCode[] = ['ca', 'en', 'es', 'eu', 'gl', 'va']

describe('bundled questions', () => {
  it('covers exactly the six locales', () => {
    expect(Object.keys(questionData).sort()).toEqual([...locales].sort())
  })

  for (const locale of locales) {
    describe(`"${locale}"`, () => {
      const set = questionData[locale]

      it('has at least 15 unique, non-empty generic questions', () => {
        expect(set.generic.length).toBeGreaterThanOrEqual(15)
        expect(new Set(set.generic).size).toBe(set.generic.length)
        for (const q of set.generic) expect(q.trim().length).toBeGreaterThan(0)
      })

      it('has the same number of generic questions as English', () => {
        expect(set.generic.length).toBe(questionData.en.generic.length)
      })

      it('has unique, non-empty questions for every category, and only for real categories', () => {
        expect(Object.keys(set.byCategory).sort()).toEqual([...categoryIds].sort())
        for (const id of categoryIds) {
          const questions = set.byCategory[id]!
          expect(questions.length).toBeGreaterThanOrEqual(3)
          expect(new Set(questions).size).toBe(questions.length)
          for (const q of questions) expect(q.trim().length).toBeGreaterThan(0)
        }
      })
    })
  }

  it('covers every English word with unique, non-empty word-specific questions', () => {
    const byWord = questionData.en.byWord ?? {}
    const expectedWords = categoryIds.flatMap((id) =>
      (categoryData[id]?.en ?? []).map((entry) => entry.word),
    )
    expect(Object.keys(byWord).sort()).toEqual([...new Set(expectedWords)].sort())
    for (const word of expectedWords) {
      const questions = byWord[word]!
      expect(questions.length).toBeGreaterThanOrEqual(2)
      expect(new Set(questions).size).toBe(questions.length)
      for (const q of questions) expect(q.trim().length).toBeGreaterThan(0)
    }
  })
})
