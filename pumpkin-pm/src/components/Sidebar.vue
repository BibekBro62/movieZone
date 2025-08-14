<script setup>
import { useRoute } from 'vue-router'
import { LayoutDashboard, Folder, ListTodo, Users, Settings } from 'lucide-vue-next'

const props = defineProps({ open: { type: Boolean, default: true } })
const emit = defineEmits(['close'])

const route = useRoute()

const links = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/projects', label: 'Projects', icon: Folder },
  { to: '/tasks', label: 'Tasks', icon: ListTodo },
  { to: '/team', label: 'Team', icon: Users },
  { to: '/settings', label: 'Settings', icon: Settings },
]
</script>

<template>
  <aside :class="['fixed md:sticky top-0 h-full md:h-[calc(100vh-0px)] z-30', open ? 'translate-x-0' : '-translate-x-full md:translate-x-0']" class="w-72 bg-white border-r border-beige-200 transition-transform duration-200">
    <div class="h-16 flex items-center px-4 border-b border-beige-200">
      <div class="flex items-center gap-2">
        <div class="w-8 h-8 rounded-lg bg-pumpkin-500"></div>
        <span class="font-semibold">Pumpkin PM</span>
      </div>
      <button class="ml-auto md:hidden p-2 rounded-lg hover:bg-beige-100" @click="$emit('close')">Close</button>
    </div>
    <nav class="p-3 space-y-1">
      <router-link v-for="l in links" :key="l.to" :to="l.to" class="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-beige-100" :class="{ 'bg-pumpkin-50 text-pumpkin-700': route.path === l.to }">
        <component :is="l.icon" class="w-5 h-5" />
        <span>{{ l.label }}</span>
      </router-link>
    </nav>
  </aside>
</template>