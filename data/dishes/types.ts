export interface Nutrition {
  serving: string
  kcal: number
  protein: number
  fat: number
  carbs: number
  fiber: number
  note: string
}

export interface Dish {
  slug: string
  published?: boolean
  name: string
  cuisine: string
  cuisineSlug: string
  summary: string
  origin: string
  ingredients: string[]
  supplies: string[]
  process: string
  steps: string[]
  tips: string
  nutrition: Nutrition
}
