<script setup>
import { ref } from 'vue'
import { useTeamStore } from '../stores/team'
import { useTasksStore } from '../stores/tasks'
import Card from '../components/Card.vue'

const teamStore = useTeamStore()
const tasksStore = useTasksStore()

const showAssignFor = ref(null)
const draft = ref({ title: '', description: '', priority: 'medium' })

function assignTo(memberId) {
  // TODO: Persist assignment to Django backend
  const id = 't-' + Math.floor(Math.random()*100000)
  tasksStore.addTask({ id, title: draft.value.title, description: draft.value.description, status: 'todo', priority: draft.value.priority, assigneeId: memberId, projectId: 'p-101', dueDate: '', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(), comments: 0 })
  showAssignFor.value = null
  draft.value = { title: '', description: '', priority: 'medium' }
}
</script>
<template>
  <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
    <Card v-for="m in teamStore.members" :key="m.id">
      <div class="flex items-center gap-3">
        <img :src="m.avatar" class="w-12 h-12 rounded-full" />
        <div>
          <div class="font-medium">{{ m.name }}</div>
          <div class="text-sm text-dark-700">{{ m.role }}</div>
        </div>
      </div>
      <div class="mt-3 text-sm text-dark-700">Assigned tasks: {{ teamStore.tasksByMember(m.id).length }}</div>
      <div class="mt-3 flex gap-2">
        <button class="btn btn-secondary">Message</button>
        <button class="btn btn-primary" @click="showAssignFor = m.id">Assign</button>
      </div>
      <div v-if="showAssignFor===m.id" class="mt-3 p-3 bg-beige-100 rounded-lg">
        <div class="text-sm font-medium mb-2">Assign new task</div>
        <input v-model="draft.title" placeholder="Title" class="w-full bg-white rounded-lg px-3 py-2" />
        <input v-model="draft.description" placeholder="Description" class="w-full bg-white rounded-lg px-3 py-2 mt-2" />
        <div class="mt-2 flex gap-2">
          <select v-model="draft.priority" class="bg-white rounded-lg px-3 py-2">
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
          <button class="btn btn-secondary" @click="showAssignFor=null">Cancel</button>
          <button class="btn btn-primary" @click="assignTo(m.id)" :disabled="!draft.title">Assign</button>
        </div>
      </div>
    </Card>
  </div>
</template>