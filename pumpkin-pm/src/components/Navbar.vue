<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { Menu, Bell, Search, ChevronDown, Settings } from 'lucide-vue-next'

const emit = defineEmits(['toggle-sidebar'])
const showNotifications = ref(false)
const showProfile = ref(false)

const notifications = ref([
  { id: 1, text: 'Task "Design new homepage" commented', time: '2h' },
  { id: 2, text: 'New project assigned: Mobile App MVP', time: '1d' },
])

function onClick(e) {
  const target = e.target
  if (!document.querySelector('#notif-dd')?.contains(target)) showNotifications.value = false
  if (!document.querySelector('#profile-dd')?.contains(target)) showProfile.value = false
}

onMounted(() => document.addEventListener('click', onClick))
onBeforeUnmount(() => document.removeEventListener('click', onClick))
</script>

<template>
  <header class="sticky top-0 z-40 bg-white/80 backdrop-blur border-b border-beige-200">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center gap-4">
      <button class="p-2 rounded-lg hover:bg-beige-100" @click="$emit('toggle-sidebar')">
        <Menu class="w-6 h-6 text-dark-900" />
      </button>
      <div class="flex-1 flex items-center gap-3">
        <div class="relative w-full max-w-lg">
          <Search class="w-5 h-5 text-dark-700 absolute left-3 top-1/2 -translate-y-1/2" />
          <input class="w-full pl-10 pr-4 py-2 bg-beige-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-pumpkin-400/30" placeholder="Search projects, tasks..." />
        </div>
      </div>
      <div class="flex items-center gap-2">
        <div id="notif-dd" class="relative">
          <button class="p-2 rounded-lg hover:bg-beige-100" @click.stop="showNotifications = !showNotifications">
            <Bell class="w-6 h-6 text-dark-900" />
          </button>
          <div v-if="showNotifications" class="absolute right-0 mt-2 w-80 bg-white border border-beige-200 rounded-xl shadow-soft p-3">
            <div class="flex items-center justify-between mb-2">
              <span class="text-sm font-medium">Notifications</span>
              <button class="text-pumpkin-600 text-sm hover:underline" @click="notifications = []">Clear</button>
            </div>
            <ul class="max-h-64 overflow-auto divide-y divide-beige-200">
              <li v-for="n in notifications" :key="n.id" class="py-2 text-sm">{{ n.text }} <span class="text-dark-700">· {{ n.time }}</span></li>
              <li v-if="!notifications.length" class="py-6 text-center text-sm text-dark-700">No notifications</li>
            </ul>
          </div>
        </div>
        <div id="profile-dd" class="relative">
          <button class="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-beige-100" @click.stop="showProfile = !showProfile">
            <img class="w-8 h-8 rounded-full" src="https://i.pravatar.cc/64?img=11" alt="User" />
            <ChevronDown class="w-4 h-4" />
          </button>
          <div v-if="showProfile" class="absolute right-0 mt-2 w-48 bg-white border border-beige-200 rounded-xl shadow-soft py-2">
            <router-link to="/settings" class="block px-3 py-2 text-sm hover:bg-beige-100 flex items-center gap-2"><Settings class="w-4 h-4"/> Settings</router-link>
            <a href="#" class="block px-3 py-2 text-sm hover:bg-beige-100">Sign out</a>
          </div>
        </div>
      </div>
    </div>
  </header>
</template>