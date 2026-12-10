import type { TFunction } from 'i18next'
import { lookupWordMedia } from '../../content/wordMedia'
import type { Assignment, Player } from '../../domain/game/types'

export interface RoleCardFace {
  title: string
  display: string
  support: string
  imageUrl?: string
  description?: string
}

/** What the back of a player's card says; every role fills the same slots. */
export function roleCardFace(
  player: Player,
  assignment: Assignment,
  impostorsSeeEachOther: boolean,
  t: TFunction,
): RoleCardFace {
  if (!player.isImpostor) {
    const media = lookupWordMedia(assignment.categoryId, assignment.word)
    return {
      title: t('reveal.crew'),
      display: assignment.word,
      support: t('reveal.crewHint'),
      ...(media ? { imageUrl: media.imageUrl, description: media.description } : {}),
    }
  }
  const others = assignment.players.filter((p) => p.isImpostor && p.id !== player.id)
  const names = impostorsSeeEachOther ? others.map((p) => p.name).join(', ') : ''
  return {
    title: t('reveal.impostor'),
    display: player.clue ?? t('reveal.noClueWord'),
    support: [
      player.clue ? t('reveal.clueHint') : t('reveal.noClueHint'),
      names && t('reveal.withImpostors', { names }),
    ]
      .filter(Boolean)
      .join(' · '),
  }
}
