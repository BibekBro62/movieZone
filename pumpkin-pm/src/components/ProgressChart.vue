<script setup>
import { Line } from 'vue-chartjs'
import { Chart, CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend } from 'chart.js'
Chart.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend)

const props = defineProps({ labels: Array, dataset: Array, title: String })

const data = {
  labels: props.labels,
  datasets: [
    {
      label: props.title || 'Progress',
      data: props.dataset,
      borderColor: '#FF7518',
      backgroundColor: 'rgba(255,117,24,0.2)',
      tension: 0.4,
      fill: true,
    }
  ]
}

const options = {
  responsive: true,
  plugins: { legend: { display: false } },
  scales: { y: { beginAtZero: true } }
}
</script>
<template>
  <Line :data="data" :options="options" />
</template>