<script setup>
import VueCal from 'vue-cal'
import 'vue-cal/dist/vuecal.css'

const props = defineProps({
  events: { type: Array, default: () => [] }
})
</script>
<template>
  <div class="card p-3">
    <VueCal style="height: 320px" :time="false" default-view="month" :events="events" />
  </div>
</template>