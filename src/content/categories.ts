import type { CategoryData } from '../domain/content/types'
import { home } from './categories/home'
import { food } from './categories/food'
import { animals } from './categories/animals'
import { music } from './categories/music'
import { places } from './categories/places'
import { cinema } from './categories/cinema'
import { nature } from './categories/nature'
import { transport } from './categories/transport'
import { sports } from './categories/sports'
import { jobs } from './categories/jobs'
import { clothes } from './categories/clothes'
import { festivities } from './categories/festivities'
import { moroccan_cuisine } from './categories/moroccan_cuisine'
import { disney_characters } from './categories/disney_characters'
import { disney_movies } from './categories/disney_movies'

export const categoryIds = [
  'home',
  'food',
  'animals',
  'music',
  'places',
  'cinema',
  'nature',
  'transport',
  'sports',
  'jobs',
  'clothes',
  'festivities',
  'moroccan_cuisine',
  'disney_characters',
  'disney_movies',
] as const

export const categoryData: CategoryData = {
  home,
  food,
  animals,
  music,
  places,
  cinema,
  nature,
  transport,
  sports,
  jobs,
  clothes,
  festivities,
  moroccan_cuisine,
  disney_characters,
  disney_movies,
}
