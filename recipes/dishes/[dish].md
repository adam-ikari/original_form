---
layout: doc
---

<script setup>
import { computed } from 'vue'
import { useData } from 'vitepress'
import { dishes, findDish } from '../../data/dishes'

const { params } = useData()
const dish = computed(() => findDish(params.value.dish))
const others = computed(() =>
  dish.value ? dishes.filter((x) => x.cuisineSlug === dish.value.cuisineSlug && x.slug !== dish.value.slug) : []
)
</script>

<template v-if="dish">
  <div class="dish-meta">
    <a :href="`/recipes/${dish.cuisineSlug}`">{{ dish.cuisine }}</a>
    <span>·</span>
    <span>{{ dish.process }}</span>
  </div>

  <h1>{{ dish.name }}</h1>

  <p class="dish-summary">{{ dish.summary }}</p>

  <h2>来历</h2>
  <p>{{ dish.origin }}</p>

  <h2>判准核验</h2>
  <table>
    <tbody>
      <tr>
        <th>原料</th>
        <td>{{ dish.ingredients.join('、') }}</td>
      </tr>
      <tr>
        <th>辅料</th>
        <td>{{ dish.supplies.join('、') }}</td>
      </tr>
      <tr>
        <th>处理</th>
        <td>{{ dish.process }}（无裹粉、无勾芡、无浓汁、无复合酱）</td>
      </tr>
    </tbody>
  </table>
  <p class="dish-nutri-note">辅料用量：盐每日不超过 5g，烹调油每日 25–30g 并选单一好脂肪，精制糖不摄入。</p>

  <h2>做法</h2>
  <ol>
    <li v-for="(step, i) in dish.steps" :key="i">{{ step }}</li>
  </ol>
  <blockquote>
    <p><strong>要点</strong>：{{ dish.tips }}</p>
  </blockquote>

  <h2>营养成分</h2>
  <p class="dish-nutri-serving">{{ dish.nutrition.serving }}</p>
  <div class="nutri-grid">
    <div class="nutri-card">
      <span class="nutri-value">{{ dish.nutrition.kcal }}</span>
      <span class="nutri-label">热量 kcal</span>
    </div>
    <div class="nutri-card">
      <span class="nutri-value">{{ dish.nutrition.protein }}g</span>
      <span class="nutri-label">蛋白质</span>
    </div>
    <div class="nutri-card">
      <span class="nutri-value">{{ dish.nutrition.fat }}g</span>
      <span class="nutri-label">脂肪</span>
    </div>
    <div class="nutri-card">
      <span class="nutri-value">{{ dish.nutrition.carbs }}g</span>
      <span class="nutri-label">碳水</span>
    </div>
    <div class="nutri-card">
      <span class="nutri-value">{{ dish.nutrition.fiber }}g</span>
      <span class="nutri-label">膳食纤维</span>
    </div>
  </div>
  <p class="dish-nutri-note">{{ dish.nutrition.note }}</p>

  <template v-if="others.length">
    <h2>同菜系的其他菜</h2>
    <ul>
      <li v-for="d in others" :key="d.slug">
        <a :href="`/recipes/dishes/${d.slug}`">{{ d.name }}</a> — {{ d.summary }}
      </li>
    </ul>
  </template>
</template>
