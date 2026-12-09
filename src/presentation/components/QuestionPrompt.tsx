import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { MessageCircleQuestionMark } from 'lucide-react'
import { drawAskedPlayer, drawQuestion } from '../../domain/game/questionPrompts'
import type { Player, Rng } from '../../domain/game/types'
import { Button } from './Button'
import { Card } from './Card'

interface QuestionPromptProps {
  questions: string[]
  players: Player[] // the players still in the game
  rng: Rng
}

interface Prompt {
  playerId: string
  question: string
}

/** Breaks a silent debate: names a player and a question for them to answer out loud. */
export function QuestionPrompt({ questions, players, rng }: QuestionPromptProps) {
  const { t } = useTranslation()
  const [prompt, setPrompt] = useState<Prompt | null>(null)
  const [asked, setAsked] = useState<string[]>([])

  if (questions.length === 0 || players.length === 0) return null

  function next() {
    const drawn = drawQuestion(questions, asked, rng)
    const playerId = drawAskedPlayer(
      players.map((p) => p.id),
      prompt?.playerId ?? null,
      rng,
    )
    if (!drawn || !playerId) return
    setAsked(drawn.asked)
    setPrompt({ playerId, question: drawn.question })
  }

  const name = players.find((p) => p.id === prompt?.playerId)?.name

  return (
    <Card className="flex flex-col gap-3 p-4">
      <div aria-live="polite" className="flex flex-col gap-1">
        {prompt && name ? (
          <>
            <p className="text-base font-bold text-muted [overflow-wrap:anywhere]">
              {t('round.askPlayer', { name })}
            </p>
            <p className="text-2xl leading-snug font-extrabold text-ink">{prompt.question}</p>
          </>
        ) : (
          <p className="text-lg text-muted">{t('round.questionHint')}</p>
        )}
      </div>
      <Button variant="secondary" className="w-full" onClick={next}>
        <MessageCircleQuestionMark aria-hidden size={20} strokeWidth={2.5} />
        {prompt ? t('round.nextQuestion') : t('round.askQuestion')}
      </Button>
    </Card>
  )
}
