import type { LocaleCode, Rng } from '../game/types'

/** A secret word plus several short hints; impostors may each get a different one. */
export interface WordEntry {
  word: string
  hints: string[]
}

/** Conversation starters for one language: some fit any word, others a category or a specific word. */
export interface QuestionSet {
  generic: string[]
  byCategory: Record<string, string[]>
  byWord?: Record<string, string[]>
}

export type QuestionData = Record<LocaleCode, QuestionSet>

export type CategoryData = Record<string, Partial<Record<LocaleCode, WordEntry[]>>>

export interface WordBank {
  pick(
    categoryIds: string[],
    locale: LocaleCode,
    rng: Rng,
    excludeWords?: string[],
  ): { word: string; categoryId: string; hints: string[] }
}
