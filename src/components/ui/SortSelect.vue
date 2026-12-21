<template>
  <div class="sort-select">
    <SelectBox
      v-model="selected"
      :options="options"
      :label="label"
    />
  </div>
</template>

<script setup lang="ts">
import SelectBox, { type SelectOption } from '@/components/ui/SelectBox.vue'

defineProps<{
  options: SelectOption[]
  label?: string
}>()

const selected = defineModel<string>({ default: '' })
</script>

<style scoped>
.sort-select {
  display: flex;
  justify-content: flex-end;
  width: 100%;
  padding: 0 16px;
  margin-bottom: 5px;
}

.sort-select :deep(.select-box) {
  width: min(220px, 100%);
}

.sort-select :deep(select) {
  border: none;
  box-shadow: var(--box-shadow);
}
</style>
