<script setup>
const props = defineProps({ status: [String, Number] })
const value = String(props.status)
</script>
<template>
  <span :class="['badge',
    (value==='Active' || value==='active') && 'bg-pumpkin-100 text-pumpkin-700',
    (value==='In Review' || value==='in_review') && 'bg-blue-100 text-blue-700',
    (value==='On Hold' || value==='on_hold') && 'bg-yellow-100 text-yellow-700',
    (value==='Completed' || value==='completed') && 'bg-green-100 text-green-700'
  ]">{{ value }}</span>
</template>