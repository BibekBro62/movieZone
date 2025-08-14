import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { projects as seedProjects } from '../data/projects'
import { tasks as seedTasks } from '../data/tasks'

export const useProjectsStore = defineStore('projects', () => {
  // TODO: Replace static data fetch with API call to Django backend
  const projects = ref([...seedProjects])
  const tasks = ref([...seedTasks])

  const activeCount = computed(() => projects.value.filter(p => p.status === 'Active').length)
  const completedTasksCount = computed(() => tasks.value.filter(t => t.status === 'completed').length)
  const inProgressTasksCount = computed(() => tasks.value.filter(t => t.status === 'in_progress').length)
  const deadlinesApproaching = computed(() => {
    const now = new Date()
    const in7 = new Date(now.getTime() + 7*24*60*60*1000)
    return projects.value.filter(p => new Date(p.deadline) <= in7 && p.status !== 'Completed').length
  })

  function getProjectById(id) {
    return projects.value.find(p => p.id === id)
  }

  function addProject(newProject) {
    projects.value.unshift(newProject)
  }

  function updateProject(id, updates) {
    const index = projects.value.findIndex(p => p.id === id)
    if (index !== -1) projects.value[index] = { ...projects.value[index], ...updates, updatedAt: new Date().toISOString() }
  }

  function deleteProject(id) {
    const index = projects.value.findIndex(p => p.id === id)
    if (index !== -1) projects.value.splice(index, 1)
  }

  const byStatus = computed(() => (status) => projects.value.filter(p => p.status === status))

  return {
    projects,
    tasks,
    activeCount,
    completedTasksCount,
    inProgressTasksCount,
    deadlinesApproaching,
    byStatus,
    getProjectById,
    addProject,
    updateProject,
    deleteProject,
  }
})