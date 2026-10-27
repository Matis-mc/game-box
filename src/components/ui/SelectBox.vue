<template>
  <div class="select-box">
    <label v-if="label" :for="id">{{ label }}</label>
    <select :id="id" v-model="selected" :disabled="disabled">
      <option v-if="placeholder" value="" disabled>{{ placeholder }}</option>
      <option
        v-for="option in options"
        :key="option.value"
        :value="option.value"
        :disabled="option.disabled"
      >
        {{ option.label }}
      </option>
    </select>
  </div>
</template>

<script setup lang="ts">
import { useId } from 'vue'

export interface SelectOption {
  label: string
  value: string
  disabled?: boolean
}

defineProps<{
  options: SelectOption[]
  label?: string
  placeholder?: string
  disabled?: boolean
}>()

const selected = defineModel<string>({ default: '' })
const id = useId()
</script>

<style scoped>
.select-box {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
select {
  padding: 6px 8px;
  border-radius: 4px;
}
</style>