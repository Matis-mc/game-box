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
import { ORDRE_CONDITION } from '@/model/enum/Condition'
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

function trierParConditionAscendante(games: JeuVideo[]): JeuVideo[] {
  return [...games].sort((first, second) =>
    ORDRE_CONDITION[first.condition] - ORDRE_CONDITION[second.condition]
  )
}

function trierParConditionDescendante(games: JeuVideo[]): JeuVideo[] {
  return [...games].sort((first, second) =>
    ORDRE_CONDITION[second.condition] - ORDRE_CONDITION[first.condition]
  )
}

const triFunctions: Record<TriJeuxVideo, (games: JeuVideo[]) => JeuVideo[]> = {
  [TriJeuxVideo.ALPHABETIQUE]: trierAlphabetiquement,
  [TriJeuxVideo.DATE_AJOUT]: trierParDateAjout,
  [TriJeuxVideo.CONDITION_ASCENDANT]: trierParConditionAscendante,
  [TriJeuxVideo.CONDITION_DESCENDANT]: trierParConditionDescendante
}

const sortedGames = computed(() =>
  triFunctions[selectedTri.value](props.games)
)

watch(sortedGames, (games) => {
  emit('sorted', games)
}, { immediate: true })

const triOptions = [
  { label: 'Alphabetique', value: TriJeuxVideo.ALPHABETIQUE },
  { label: 'Date d’ajout', value: TriJeuxVideo.DATE_AJOUT },
  { label: 'Condition (ordre croissant)', value: TriJeuxVideo.CONDITION_ASCENDANT },
  { label: 'Condition (ordre décroissant)', value: TriJeuxVideo.CONDITION_DESCENDANT }
]
</script>
