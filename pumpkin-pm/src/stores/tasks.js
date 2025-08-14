import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { tasks as seedTasks } from '../data/tasks'

export const useTasksStore = defineStore('tasks', () => {
  // TODO: Replace static data fetch with API call to Django backend
  const tasks = ref([...seedTasks])

  const tasksByProject = computed(() => (projectId) => tasks.value.filter(t => t.projectId === projectId))
  const grouped = computed(() => ({
    todo: tasks.value.filter(t => t.status === 'todo'),
    in_progress: tasks.value.filter(t => t.status === 'in_progress'),
    completed: tasks.value.filter(t => t.status === 'completed'),
  }))

  function moveTask(taskId, newStatus, newIndex) {
    const idx = tasks.value.findIndex(t => t.id === taskId)
    if (idx === -1) return
    tasks.value[idx] = { ...tasks.value[idx], status: newStatus, updatedAt: new Date().toISOString() }
  }

  function addTask(task) {
    tasks.value.unshift(task)
  }

  function updateTask(taskId, updates) {
    const idx = tasks.value.findIndex(t => t.id === taskId)
    if (idx !== -1) tasks.value[idx] = { ...tasks.value[idx], ...updates, updatedAt: new Date().toISOString() }
  }

  function deleteTask(taskId) {
    const idx = tasks.value.findIndex(t => t.id === taskId)
    if (idx !== -1) tasks.value.splice(idx, 1)
  }

  return { tasks, tasksByProject, grouped, moveTask, addTask, updateTask, deleteTask }
})