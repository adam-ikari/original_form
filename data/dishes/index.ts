import type { Dish } from './types'
import { chinese } from './chinese'
import { japanese } from './japanese'
import { mediterranean } from './mediterranean'
import { french } from './french'
import { indian } from './indian'
import { mexican } from './mexican'
import { korean } from './korean'
import { thai } from './thai'
import { middleeast } from './middleeast'
import { nordic } from './nordic'
import { staple } from './staple'

export type { Dish, Nutrition } from './types'

/** 全部菜品数据；published: true 的才会生成页面、出现在列表里 */
export const allDishes: Dish[] = [
  ...chinese,
  ...japanese,
  ...mediterranean,
  ...french,
  ...indian,
  ...mexican,
  ...korean,
  ...thai,
  ...middleeast,
  ...nordic,
  ...staple
]

export const dishes: Dish[] = allDishes.filter((d) => d.published)

export function findDish(slug: string): Dish | undefined {
  return dishes.find((d) => d.slug === slug)
}
