<template>
  <SortSelect
    v-model="selectedTri"
    :options="triOptions"
    label=""
  />
</template>

<script setup lang="ts">
import { computed, ref, watch, type PropType } from 'vue'
import SortSelect from '@/components/ui/SortSelect.vue'
import { TriJeuxVideo } from '@/model/enum/TriJeuxVideo'
import type { JeuVideo } from '@/model/JeuVideo'

const props = defineProps({
  games: {
    type: Array as PropType<JeuVideo[]>,
    required: true
  }
})

const emit = defineEmits<{
  sorted: [games: JeuVideo[]]
}>()

const selectedTri = ref<TriJeuxVideo>(TriJeuxVideo.ALPHABETIQUE)

function trierAlphabetiquement(games: JeuVideo[]): JeuVideo[] {
  return [...games].sort((first, second) =>
    first.titre.localeCompare(second.titre, 'fr', { sensitivity: 'base' })
  )
}

function trierParDateAjout(games: JeuVideo[]): JeuVideo[] {
  return [...games].sort((first, second) => {
    const firstDate = new Date(first.dateAjout).getTime()
    const secondDate = new Date(second.dateAjout).getTime()
    return (Number.isNaN(secondDate) ? 0 : secondDate) - (Number.isNaN(firstDate) ? 0 : firstDate)
  })
}

const triFunctions: Record<TriJeuxVideo, (games: JeuVideo[]) => JeuVideo[]> = {
  [TriJeuxVideo.ALPHABETIQUE]: trierAlphabetiquement,
  [TriJeuxVideo.DATE_AJOUT]: trierParDateAjout
}

const sortedGames = computed(() =>
  triFunctions[selectedTri.value](props.games)
)

watch(sortedGames, (games) => {
  emit('sorted', games)
}, { immediate: true })

const triOptions = [
  { label: 'Ordre alphabetique', value: TriJeuxVideo.ALPHABETIQUE },
  { label: 'Date d’ajout', value: TriJeuxVideo.DATE_AJOUT }
]
</script>
