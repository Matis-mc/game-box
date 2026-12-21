<template>
  <div class="filter-select">
    <SelectBox
      v-model="selected"
      :options="options"
      :label="label"
      :placeholder="placeholder"
    />
  </div>
</template>

<script setup lang="ts" generic="T">
import { computed, ref, watch } from 'vue'
import SelectBox, { type SelectOption } from '@/components/ui/SelectBox.vue'

const props = defineProps<{
  items: T[]
  options: SelectOption[]
  filter: (item: T, value: string) => boolean
  label?: string
  placeholder?: string
}>()

const emit = defineEmits<{
  filtered: [items: T[]]
}>()

const selected = ref('')

const filteredItems = computed(() =>
  selected.value
    ? props.items.filter((item) => props.filter(item, selected.value))
    : [...props.items]
)

watch(
  filteredItems,
  (items) => emit('filtered', items),
  { immediate: true }
)
</script>

<style scoped>
.filter-select {
  display: flex;
  justify-content: flex-end;
  width: 100%;
  padding: 0 16px;
  margin-bottom: 5px;
}

.filter-select :deep(.select-box) {
  width: min(220px, 100%);
}

.filter-select :deep(select) {
  border: none;
  box-shadow: var(--box-shadow);
}
</style>
