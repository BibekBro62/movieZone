<script setup>
import { ref, computed } from 'vue'
import { useTasksStore } from '../stores/tasks'
import TaskBoard from '../components/TaskBoard.vue'

const store = useTasksStore()

const columns = [
  { key: 'todo', title: 'To Do' },
  { key: 'in_progress', title: 'In Progress' },
  { key: 'completed', title: 'Completed' },
]

const grouped = computed(() => store.grouped)

function onMove(taskId, newStatus, newIndex) {
  // TODO: Send status change to Django backend
  store.moveTask(taskId, newStatus, newIndex)
}

const showNew = ref(false)
const draft = ref({ title: '', description: '', priority: 'medium' })

function createTask() {
  // TODO: Persist task creation to Django backend
  const id = 't-' + Math.floor(Math.random()*100000)
  store.addTask({ id, title: draft.value.title, description: draft.value.description, status: 'todo', priority: draft.value.priority, assigneeId: 'u-1', projectId: 'p-101', dueDate: '', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(), comments: 0 })
  draft.value = { title: '', description: '', priority: 'medium' }
  showNew.value = false
}
</script>
<template>
  <div class="space-y-4">
    <div class="flex items-center justify-between">
      <h2 class="text-xl font-semibold">Task Board</h2>
      <button class="btn btn-primary" @click="showNew = !showNew">New Task</button>
    </div>
    <div v-if="showNew" class="card p-4">
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <input v-model="draft.title" placeholder="Title" class="bg-beige-100 rounded-lg px-3 py-2" />
        <input v-model="draft.description" placeholder="Description" class="bg-beige-100 rounded-lg px-3 py-2" />
        <select v-model="draft.priority" class="bg-beige-100 rounded-lg px-3 py-2">
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </div>
      <div class="mt-3 flex gap-2">
        <button class="btn btn-secondary" @click="showNew=false">Cancel</button>
        <button class="btn btn-primary" @click="createTask" :disabled="!draft.title">Create</button>
      </div>
    </div>
    <TaskBoard :columns="columns" :tasks="grouped" @move="onMove" />
  </div>
</template>