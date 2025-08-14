<script setup>
import { useRoute } from 'vue-router'
import { useProjectsStore } from '../stores/projects'
import { useTeamStore } from '../stores/team'
import Card from '../components/Card.vue'
import TaskCard from '../components/TaskCard.vue'
import StatusBadge from '../components/StatusBadge.vue'

const route = useRoute()
const projectsStore = useProjectsStore()
const teamStore = useTeamStore()

const project = projectsStore.getProjectById(route.params.id)
const tasks = projectsStore.tasks.filter(t => t.projectId === project?.id)

function bumpProgress() {
  // TODO: Persist progress update to Django backend
  const next = Math.min(100, project.progress + 5)
  projectsStore.updateProject(project.id, { progress: next })
}
function toggleStatus() {
  // TODO: Persist status update to Django backend
  const next = project.status === 'Active' ? 'In Review' : project.status === 'In Review' ? 'Completed' : 'Active'
  projectsStore.updateProject(project.id, { status: next })
}
</script>
<template>
  <div class="grid grid-cols-1 lg:grid-cols-3 gap-4">
    <div class="lg:col-span-2 space-y-4">
      <Card>
        <div class="flex items-start justify-between">
          <div>
            <div class="flex items-center gap-2">
              <h2 class="text-xl font-semibold">{{ project.title }}</h2>
              <StatusBadge :status="project.status" />
            </div>
            <p class="text-dark-700">{{ project.description }}</p>
          </div>
          <div class="flex gap-2">
            <button class="btn btn-secondary" @click="toggleStatus">Toggle Status</button>
            <button class="btn btn-primary" @click="bumpProgress">+5%</button>
          </div>
        </div>
        <div class="mt-3">
          <div class="h-2 bg-beige-100 rounded-full overflow-hidden">
            <div class="h-full bg-pumpkin-500" :style="{ width: project.progress + '%' }"></div>
          </div>
          <div class="text-xs text-dark-700 mt-1">Progress: {{ project.progress }}%</div>
        </div>
      </Card>
      <Card>
        <div class="flex items-center justify-between">
          <h3 class="font-semibold">Tasks</h3>
          <router-link class="btn btn-primary" to="/tasks">Open Board</router-link>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3">
          <TaskCard v-for="t in tasks" :key="t.id" :task="t" />
        </div>
      </Card>
      <Card>
        <h3 class="font-semibold">Recent Activity</h3>
        <ul class="mt-2 space-y-2 text-sm text-dark-700">
          <li>Design new homepage commented · 2h ago</li>
          <li>Task "Auth flow" moved to In Progress · 1d ago</li>
          <li>Added member Emma Wilson · 3d ago</li>
        </ul>
      </Card>
    </div>
    <div class="space-y-4">
      <Card>
        <h3 class="font-semibold">Team</h3>
        <ul class="mt-2 space-y-2">
          <li v-for="uid in project.teamMemberIds" :key="uid" class="flex items-center gap-2">
            <img :src="teamStore.memberById(uid)?.avatar" class="w-8 h-8 rounded-full" />
            <div>
              <div class="text-sm font-medium">{{ teamStore.memberById(uid)?.name }}</div>
              <div class="text-xs text-dark-700">{{ teamStore.memberById(uid)?.role }}</div>
            </div>
          </li>
        </ul>
      </Card>
      <Card>
        <h3 class="font-semibold">Meta</h3>
        <ul class="mt-2 text-sm">
          <li><strong>Status:</strong> {{ project.status }}</li>
          <li><strong>Deadline:</strong> {{ project.deadline }}</li>
          <li><strong>Tags:</strong> {{ project.tags.join(', ') }}</li>
        </ul>
      </Card>
    </div>
  </div>
</template>