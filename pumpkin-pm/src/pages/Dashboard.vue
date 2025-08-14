<script setup>
import Card from '../components/Card.vue'
import ProgressChart from '../components/ProgressChart.vue'
import CalendarWidget from '../components/CalendarWidget.vue'
import { useProjectsStore } from '../stores/projects'
import { ref, computed } from 'vue'

// TODO: Replace store seeded from static data with API-backed fetch from Django backend
const store = useProjectsStore()

const chartLabels = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun']
const chartData = [10, 20, 30, 45, 50, 60, 70]

const calendarEvents = computed(() => store.projects.map(p => ({
  start: p.deadline,
  end: p.deadline,
  title: p.title,
  content: p.description
})))

const quickTitle = ref('')
function quickAdd() {
  if (!quickTitle.value) return
  const id = 'p-' + Math.floor(Math.random()*100000)
  store.addProject({ id, title: quickTitle.value, description: 'Quick project', status: 'Active', progress: 0, deadline: '', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(), teamMemberIds: [], taskIds: [], tags: [] })
  quickTitle.value = ''
}
</script>
<template>
  <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
    <Card>
      <div class="flex items-center justify-between">
        <div>
          <p class="text-sm text-dark-700">Active Projects</p>
          <p class="text-2xl font-semibold">{{ store.activeCount }}</p>
        </div>
        <div class="w-10 h-10 rounded-lg bg-pumpkin-100" />
      </div>
    </Card>
    <Card>
      <div class="flex items-center justify-between">
        <div>
          <p class="text-sm text-dark-700">Tasks In Progress</p>
          <p class="text-2xl font-semibold">{{ store.inProgressTasksCount }}</p>
        </div>
        <div class="w-10 h-10 rounded-lg bg-pumpkin-100" />
      </div>
    </Card>
    <Card>
      <div class="flex items-center justify-between">
        <div>
          <p class="text-sm text-dark-700">Completed Tasks</p>
          <p class="text-2xl font-semibold">{{ store.completedTasksCount }}</p>
        </div>
        <div class="w-10 h-10 rounded-lg bg-pumpkin-100" />
      </div>
    </Card>
    <Card>
      <div class="flex items-center justify-between">
        <div>
          <p class="text-sm text-dark-700">Deadlines This Week</p>
          <p class="text-2xl font-semibold">{{ store.deadlinesApproaching }}</p>
        </div>
        <div class="w-10 h-10 rounded-lg bg-pumpkin-100" />
      </div>
    </Card>
  </div>

  <div class="card p-4 mt-4 flex items-center gap-3">
    <input v-model="quickTitle" placeholder="Quick add project" class="bg-beige-100 rounded-lg px-3 py-2 flex-1" />
    <button class="btn btn-primary" @click="quickAdd" :disabled="!quickTitle">Add</button>
  </div>

  <div class="grid grid-cols-1 lg:grid-cols-3 gap-4 mt-4">
    <Card class="lg:col-span-2">
      <h3 class="font-semibold mb-3">Weekly Progress</h3>
      <ProgressChart :labels="chartLabels" :dataset="chartData" />
    </Card>
    <CalendarWidget :events="calendarEvents" />
  </div>
</template>