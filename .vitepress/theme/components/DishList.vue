<script setup>
import { computed } from 'vue'
import { dishes } from '../../../data/dishes'

const props = defineProps({ cuisine: { type: String, required: true } })
const items = computed(() => dishes.filter((d) => d.cuisineSlug === props.cuisine))
</script>

<template>
  <div v-if="items.length" class="dish-list">
    <a v-for="d in items" :key="d.slug" class="dish-card" :href="`/recipes/dishes/${d.slug}`">
      <span class="dish-card-title">{{ d.name }}</span>
      <span class="dish-card-summary">{{ d.summary }}</span>
      <span class="dish-card-meta">{{ d.nutrition.kcal }} kcal / 份 · 蛋白质 {{ d.nutrition.protein }}g</span>
    </a>
  </div>
  <p v-else class="dish-empty">这一分类的菜谱尚未上线，会按发布节奏陆续补充。</p>
</template>
