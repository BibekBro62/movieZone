<script setup>
import { ref, computed } from 'vue'
import { useProjectsStore } from '../stores/projects'
import ProjectCard from '../components/ProjectCard.vue'
import Pagination from '../components/Pagination.vue'

// TODO: Replace local store with API-backed pagination, search, and filters from Django backend
const store = useProjectsStore()

const query = ref('')
const status = ref('')
const page = ref(1)
const pageSize = ref(6)

const filtered = computed(() => store.projects.filter(p => {
  const q = query.value.toLowerCase()
  const matchesQuery = !q || p.title.toLowerCase().includes(q) || p.description.toLowerCase().includes(q)
  const matchesStatus = !status.value || p.status === status.value
  return matchesQuery && matchesStatus
}))

const paginated = computed(() => filtered.value.slice((page.value-1)*pageSize.value, page.value*pageSize.value))

function clearFilters() {
  query.value = ''
  status.value = ''
  page.value = 1
}

const showNew = ref(false)
const draft = ref({ title: '', description: '', status: 'Active', deadline: '' })

function createProject() {
  // TODO: Persist project creation to Django backend
  const id = 'p-' + Math.floor(Math.random()*100000)
  store.addProject({ id, title: draft.value.title, description: draft.value.description, status: draft.value.status, progress: 0, deadline: draft.value.deadline || '', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(), teamMemberIds: [], taskIds: [], tags: [] })
  draft.value = { title: '', description: '', status: 'Active', deadline: '' }
  showNew.value = false
}
</script>
<template>
  <div class="flex flex-col gap-4">
    <div class="card p-4 flex flex-col sm:flex-row gap-3 sm:items-center">
      <input v-model="query" placeholder="Search projects..." class="w-full sm:w-64 bg-beige-100 rounded-lg px-3 py-2" />
      <select v-model="status" class="w-full sm:w-40 bg-beige-100 rounded-lg px-3 py-2">
        <option value="">All Statuses</option>
        <option>Active</option>
        <option>In Review</option>
        <option>On Hold</option>
        <option>Completed</option>
      </select>
      <div class="sm:ml-auto flex gap-2">
        <button class="btn btn-secondary" @click="clearFilters">Clear</button>
        <button class="btn btn-primary" @click="showNew = !showNew">New Project</button>
      </div>
    </div>

    <div v-if="showNew" class="card p-4">
      <div class="grid grid-cols-1 sm:grid-cols-4 gap-3">
        <input v-model="draft.title" placeholder="Title" class="bg-beige-100 rounded-lg px-3 py-2" />
        <input v-model="draft.description" placeholder="Description" class="bg-beige-100 rounded-lg px-3 py-2" />
        <select v-model="draft.status" class="bg-beige-100 rounded-lg px-3 py-2">
          <option>Active</option>
          <option>In Review</option>
          <option>On Hold</option>
          <option>Completed</option>
        </select>
        <input v-model="draft.deadline" type="date" class="bg-beige-100 rounded-lg px-3 py-2" />
      </div>
      <div class="mt-3 flex gap-2">
        <button class="btn btn-secondary" @click="showNew=false">Cancel</button>
        <button class="btn btn-primary" @click="createProject" :disabled="!draft.title">Create</button>
      </div>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      <router-link v-for="p in paginated" :key="p.id" :to="`/projects/${p.id}`">
        <ProjectCard :project="p" />
      </router-link>
    </div>

    <Pagination :page="page" :page-size="pageSize" :total="filtered.length" @update:page="(v) => page=v" />
  </div>
</template>