<script setup>
import draggable from 'vuedraggable'
import TaskCard from './TaskCard.vue'

const props = defineProps({
  columns: { type: Array, required: true },
  tasks: { type: Object, required: true },
})
const emit = defineEmits(['move'])

function onEnd(evt, status) {
  const task = evt.item.__vueParentComponent.props.task
  emit('move', task.id, status, evt.newIndex)
}
</script>
<template>
  <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
    <div v-for="col in columns" :key="col.key" class="bg-beige-100 p-2 rounded-xl" :aria-label="col.title">
      <h3 class="font-semibold mb-2 text-sm px-1">{{ col.title }}</h3>
      <draggable :list="tasks[col.key]" group="tasks" item-key="id" class="space-y-2" @end="(e) => onEnd(e, col.key)">
        <template #item="{ element }">
          <TaskCard :task="element" />
        </template>
      </draggable>
    </div>
  </div>
</template>