import type { QuestionSet } from '../content/types'
import type { Rng } from './types'

/**
 * The questions that can be asked this game. Impostors never learn the category,
 * so category questions are only mixed in when a single category is in play
 * (and therefore already known to everyone at the table).
 */
export function questionPool(
  set: QuestionSet,
  selectedCategoryIds: string[],
  wordCategoryId: string,
  word?: string,
): string[] {
  const specific = selectedCategoryIds.length === 1 ? (set.byCategory[wordCategoryId] ?? []) : []
  const forWord = word ? (set.byWord?.[word] ?? []) : []
  return [...new Set([...forWord, ...set.generic, ...specific])]
}

/** Picks an unused question; once all have been asked, starts over without repeating the last one. */
export function drawQuestion(
  pool: string[],
  asked: string[],
  rng: Rng,
): { question: string; asked: string[] } | null {
  if (pool.length === 0) return null
  const fresh = pool.filter((q) => !asked.includes(q))
  const last = asked.at(-1)
  const choices = fresh.length > 0 ? fresh : pool.filter((q) => q !== last)
  const candidates = choices.length > 0 ? choices : pool
  const question = candidates[Math.floor(rng() * candidates.length)]!
  return { question, asked: fresh.length > 0 ? [...asked, question] : [question] }
}

/** Picks who answers next, avoiding the previous player whenever someone else can answer. */
export function drawAskedPlayer(
  playerIds: string[],
  lastId: string | null,
  rng: Rng,
): string | null {
  const others = playerIds.filter((id) => id !== lastId)
  const candidates = others.length > 0 ? others : playerIds
  if (candidates.length === 0) return null
  return candidates[Math.floor(rng() * candidates.length)]!
}
