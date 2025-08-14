import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { team as seedTeam } from '../data/team'
import { tasks as seedTasks } from '../data/tasks'

export const useTeamStore = defineStore('team', () => {
  // TODO: Replace static data fetch with API call to Django backend
  const members = ref([...seedTeam])
  const tasks = ref([...seedTasks])

  const memberById = computed(() => (id) => members.value.find(m => m.id === id))
  const tasksByMember = computed(() => (uid) => tasks.value.filter(t => t.assigneeId === uid))

  function updateMember(id, updates) {
    const idx = members.value.findIndex(m => m.id === id)
    if (idx !== -1) members.value[idx] = { ...members.value[idx], ...updates }
  }

  return { members, memberById, tasksByMember, updateMember }
})