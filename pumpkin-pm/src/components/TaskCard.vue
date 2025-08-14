<script setup>
import { computed } from 'vue'
import { team as teamSeed } from '../data/team'
const props = defineProps({ task: Object })
const assignee = computed(() => teamSeed.find(m => m.id === props.task.assigneeId))
</script>
<template>
  <div class="card p-3 hover:shadow-lg transition">
    <div class="flex items-center justify-between">
      <h4 class="font-medium">{{ task.title }}</h4>
      <span class="text-xs px-2 py-0.5 rounded bg-beige-100">{{ task.priority }}</span>
    </div>
    <p class="text-sm text-dark-700 mt-1">{{ task.description }}</p>
    <div class="flex items-center gap-2 mt-2">
      <img :src="assignee?.avatar" class="w-6 h-6 rounded-full" />
      <span class="text-xs text-dark-700">{{ assignee?.name }}</span>
    </div>
  </div>
</template>