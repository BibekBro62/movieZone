<script setup>
import StatusBadge from './StatusBadge.vue'
import { computed } from 'vue'
const props = defineProps({ project: { type: Object, required: true } })
const progressStyle = computed(() => ({ width: `${props.project.progress}%` }))
</script>
<template>
  <div v-motion="{ initial: { opacity: 0, y: 12 }, enter: { opacity: 1, y: 0 } }" class="card p-4 hover:shadow-lg transition-shadow duration-200">
    <div class="flex items-start justify-between gap-2">
      <div>
        <h3 class="font-semibold text-lg">{{ project.title }}</h3>
        <p class="text-sm text-dark-700">{{ project.description }}</p>
      </div>
      <StatusBadge :status="project.status" />
    </div>
    <div class="mt-4">
      <div class="h-2 bg-beige-100 rounded-full overflow-hidden">
        <div class="h-full bg-pumpkin-500" :style="progressStyle"></div>
      </div>
      <div class="flex justify-between text-xs text-dark-700 mt-1">
        <span>Progress</span>
        <span>{{ project.progress }}%</span>
      </div>
    </div>
  </div>
</template>