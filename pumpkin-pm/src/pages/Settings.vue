<script setup>
import Card from '../components/Card.vue'
import { ref } from 'vue'

const theme = ref('pumpkin')
const notifications = ref({ email: true, push: true })
const profile = ref({ name: 'Ava Thompson', email: 'ava@example.com' })

// TODO: Persist settings to Django backend via API
function saveSettings() { /* placeholder */ }
function updateProfile() { /* TODO: POST to backend */ }
</script>
<template>
  <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
    <Card>
      <h3 class="font-semibold mb-3">Theme</h3>
      <select v-model="theme" class="bg-beige-100 rounded-lg px-3 py-2">
        <option value="pumpkin">Pumpkin</option>
        <option value="dark">Dark</option>
      </select>
      <p class="text-sm text-dark-700 mt-2">Note: Theming options are placeholders. TODO: wire to Tailwind config or CSS vars.</p>
    </Card>

    <Card>
      <h3 class="font-semibold mb-3">Notifications</h3>
      <label class="flex items-center gap-2">
        <input type="checkbox" v-model="notifications.email" /> Email
      </label>
      <label class="flex items-center gap-2 mt-2">
        <input type="checkbox" v-model="notifications.push" /> Push
      </label>
      <button class="btn btn-primary mt-3" @click="saveSettings">Save</button>
    </Card>

    <Card class="lg:col-span-2">
      <h3 class="font-semibold mb-3">Profile</h3>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <input v-model="profile.name" class="bg-beige-100 rounded-lg px-3 py-2" placeholder="Name" />
        <input v-model="profile.email" class="bg-beige-100 rounded-lg px-3 py-2" placeholder="Email" />
      </div>
      <button class="btn btn-primary mt-3" @click="updateProfile">Update Profile</button>
    </Card>
  </div>
</template>