import { describe, expect, it } from 'vitest'
import { drawAskedPlayer, drawQuestion, questionPool } from '../../src/domain/game/questionPrompts'
import type { QuestionSet } from '../../src/domain/content/types'
import { mulberry32 } from '../helpers/mulberry32'

const set: QuestionSet = {
  generic: ['G1', 'G2'],
  byCategory: { food: ['F1', 'G1'], animals: ['A1'] },
  byWord: { Pizza: ['W1', 'G1'] },
}

describe('questionPool', () => {
  it('only uses generic questions when several categories are in play', () => {
    expect(questionPool(set, ['food', 'animals'], 'food')).toEqual(['G1', 'G2'])
  })

  it("adds the word's category questions, without duplicates, when it is the only category", () => {
    expect(questionPool(set, ['food'], 'food')).toEqual(['G1', 'G2', 'F1'])
  })

  it('adds word-specific questions without duplicates when available', () => {
    expect(questionPool(set, ['food', 'animals'], 'food', 'Pizza')).toEqual(['W1', 'G1', 'G2'])
    expect(questionPool(set, ['food'], 'food', 'Pizza')).toEqual(['W1', 'G1', 'G2', 'F1'])
  })

  it('falls back to generic questions when the category or word has none', () => {
    expect(questionPool(set, ['places'], 'places', 'Unknown')).toEqual(['G1', 'G2'])
  })
})

describe('drawQuestion', () => {
  it('returns null for an empty pool', () => {
    expect(drawQuestion([], [], () => 0)).toBeNull()
  })

  it('picks with the rng among the questions not asked yet', () => {
    expect(drawQuestion(['a', 'b', 'c'], ['a'], () => 0)).toEqual({
      question: 'b',
      asked: ['a', 'b'],
    })
    expect(drawQuestion(['a', 'b', 'c'], ['a'], () => 0.99)).toEqual({
      question: 'c',
      asked: ['a', 'c'],
    })
  })

  it('asks every question once before repeating any', () => {
    const pool = ['a', 'b', 'c', 'd']
    const rng = mulberry32(7)
    let asked: string[] = []
    const seen: string[] = []
    for (let i = 0; i < pool.length; i++) {
      const drawn = drawQuestion(pool, asked, rng)!
      seen.push(drawn.question)
      asked = drawn.asked
    }
    expect([...seen].sort()).toEqual(pool)
  })

  it('starts a new cycle without repeating the last question', () => {
    const drawn = drawQuestion(['a', 'b'], ['a', 'b'], () => 0)
    expect(drawn).toEqual({ question: 'a', asked: ['a'] })
    expect(drawQuestion(['a', 'b'], ['b', 'a'], () => 0)).toEqual({ question: 'b', asked: ['b'] })
  })

  it('repeats the only question when there is nothing else', () => {
    expect(drawQuestion(['a'], ['a'], () => 0)).toEqual({ question: 'a', asked: ['a'] })
  })
})

describe('drawAskedPlayer', () => {
  it('returns null when nobody can answer', () => {
    expect(drawAskedPlayer([], null, () => 0)).toBeNull()
  })

  it('never asks the same player twice in a row when someone else can answer', () => {
    const rng = mulberry32(3)
    let last: string | null = null
    for (let i = 0; i < 50; i++) {
      const next = drawAskedPlayer(['p0', 'p1', 'p2'], last, rng)
      expect(next).not.toBe(last)
      last = next
    }
  })

  it('picks with the rng among the other players', () => {
    expect(drawAskedPlayer(['p0', 'p1', 'p2'], 'p0', () => 0)).toBe('p1')
    expect(drawAskedPlayer(['p0', 'p1', 'p2'], 'p0', () => 0.99)).toBe('p2')
  })

  it('asks the only remaining player again', () => {
    expect(drawAskedPlayer(['p0'], 'p0', () => 0)).toBe('p0')
  })
})
