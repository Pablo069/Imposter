import rawWordMedia from './wordMedia.json'
import { categoryData } from './categories'

export interface WordMedia {
  description: string
  imageUrl: string
}

const wordMediaByKey = rawWordMedia as Record<string, WordMedia>

/** Finds the picture and short description for a word, mapping non-English words via the English list. */
export function lookupWordMedia(categoryId: string, word: string): WordMedia | null {
  const direct = wordMediaByKey[`${categoryId}:${word}`]
  if (direct) return direct

  const category = categoryData[categoryId]
  const enEntries = category?.en
  if (!category || !enEntries) return null

  // For non-English locales, map by array index only when lengths match so
  // misaligned categories never return the wrong picture.
  for (const [locale, entries] of Object.entries(category)) {
    if (locale === 'en' || !entries || entries.length !== enEntries.length) continue
    const idx = entries.findIndex((entry) => entry.word === word)
    if (idx !== -1) {
      const enWord = enEntries[idx]?.word
      if (enWord) return wordMediaByKey[`${categoryId}:${enWord}`] ?? null
    }
  }

  return null
}
