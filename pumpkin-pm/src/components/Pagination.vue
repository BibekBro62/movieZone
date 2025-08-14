<script setup>
import { computed } from 'vue'
const props = defineProps({ page: Number, pageSize: Number, total: Number })
const emit = defineEmits(['update:page'])
const totalPages = computed(() => Math.max(1, Math.ceil(props.total / props.pageSize)))
</script>
<template>
  <div class="flex items-center justify-between mt-4">
    <button class="btn btn-secondary" :disabled="props.page<=1" @click="$emit('update:page', props.page - 1)">Prev</button>
    <div class="text-sm">Page {{ props.page }} of {{ totalPages }}</div>
    <button class="btn btn-secondary" :disabled="props.page>=totalPages" @click="$emit('update:page', props.page + 1)">Next</button>
  </div>
</template>