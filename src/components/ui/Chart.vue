<!-- eslint-disable vue/multi-word-component-names -->
<script setup lang="ts">
import { ArcElement, Chart as ChartJS, PieController, Tooltip } from 'chart.js'
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'

ChartJS.register(PieController, ArcElement, Tooltip)

const props = defineProps<{
  data: Map<string, number>
}>()

const COLORS = ['#c62828', '#1565c0', '#b7791f', '#2e7d32', '#7b1fa2', '#ef6c00']

const canvas = ref<HTMLCanvasElement | null>(null)
let chart: ChartJS | null = null

const numberFormatter = new Intl.NumberFormat()
const percentFormatter = new Intl.NumberFormat(undefined, {
  style: 'percent',
  maximumFractionDigits: 1,
})

const slices = computed(() => {
  const entries = Array.from(props.data.entries()).filter(
    ([, value]) => Number.isFinite(value) && value > 0,
  )
  const total = entries.reduce((sum, [, value]) => sum + value, 0)

  return entries.map(([label, value], index) => ({
    label,
    value,
    percentage: value / total,
    color: COLORS[index % COLORS.length],
  }))
})

function updateChart() {
  if (!slices.value.length) {
    chart?.destroy()
    chart = null
    return
  }

  if (!canvas.value) return

  if (!chart) {
    chart = new ChartJS(canvas.value, {
      type: 'pie',
      data: { labels: [], datasets: [{ data: [], backgroundColor: [] }] },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: (context) => {
                const slice = slices.value[context.dataIndex]
                const value = Number(context.raw)
                return `${context.label}: ${numberFormatter.format(value)} (${percentFormatter.format(slice?.percentage ?? 0)})`
              },
            },
          },
        },
      },
    })
  }

  chart.data.labels = slices.value.map((slice) => slice.label)
  chart.data.datasets[0].data = slices.value.map((slice) => slice.value)
  chart.data.datasets[0].backgroundColor = slices.value.map((slice) => slice.color)
  chart.data.datasets[0].borderColor = getComputedStyle(canvas.value)
    .getPropertyValue('--surface-niveau-2')
    .trim()
  chart.data.datasets[0].borderWidth = 2
  chart.update()
}

onMounted(updateChart)
watch(slices, updateChart, { flush: 'post' })

onBeforeUnmount(() => {
  chart?.destroy()
  chart = null
})
</script>

<template>
  <div class="chart">
    <div v-show="slices.length" class="chart__canvas-container">
      <canvas
        ref="canvas"
        class="chart__canvas"
        role="img"
        aria-label="Graphique circulaire présentant la répartition des données"
      />
    </div>
    <p v-if="!slices.length" class="chart__empty">Aucune donnée positive à afficher.</p>

    <ul v-if="slices.length" class="chart__legend">
      <li v-for="slice in slices" :key="slice.label" class="chart__legend-item">
        <span
          class="chart__swatch"
          :style="{ backgroundColor: slice.color }"
          aria-hidden="true"
        />
        <span class="chart__label">{{ slice.label }}</span>
        <span class="chart__value">
          {{ numberFormatter.format(slice.value) }} ({{ percentFormatter.format(slice.percentage) }})
        </span>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.chart {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  align-items: center;
  gap: 1rem;
  width: 100%;
  font-family: var(--videogame-label-font);
}

.chart__canvas-container {
  position: relative;
  width: min(100%, 18rem);
  aspect-ratio: 1;
  justify-self: center;
}

.chart__canvas {
  display: block;
  width: 100%;
  height: 100%;
}

.chart__legend {
  display: grid;
  gap: 0.5rem;
  margin: 0;
  padding: 0;
  list-style: none;
  font-family: var(--videogame-label-font);
  font-size: var(--font-pixel-size);
}

.chart__legend-item {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: center;
  gap: 0.5rem;
  min-width: 0;
}

.chart__swatch {
  width: 0.75rem;
  aspect-ratio: 1;
  border-radius: 50%;
}

.chart__label {
  overflow-wrap: anywhere;
    font-family: var(--videogame-label-font);

}

.chart__value {
  color: var(--color-text-muted);
  text-align: right;
  white-space: nowrap;
}

.chart__empty {
  grid-column: 1 / -1;
  margin: 0;
  color: var(--color-text-muted);
  text-align: center;
}

@media (max-width: 30rem) {
  .chart {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
