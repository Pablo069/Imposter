import type { QuestionData } from '../domain/content/types'
import { ca } from './questions/ca'
import { en } from './questions/en'
import { es } from './questions/es'
import { eu } from './questions/eu'
import { gl } from './questions/gl'
import { va } from './questions/va'

export const questionData: QuestionData = { ca, en, es, eu, gl, va }
