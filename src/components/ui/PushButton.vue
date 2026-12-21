<template>
    <button 
    :class="['push-btn', { 'push-btn--active': active }]" 
    :aria-pressed="active"
    type="button"
    @click="emit('click', $event)">
    {{ label }}
    </button>
</template>
<script setup lang="ts">

defineProps({
  label: {
    type: String,
    required: true
  },
  active: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['click'])

</script>

<style>
.push-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  border-radius: 4px;
  border: var(--border);
  font: inherit;
  font-family: var(--videogame-label-font);
  font-size: var(--font-pixel-size);
  cursor: pointer;
  background: var(--surface-niveau-1);
  color: var(--color-on-primary);
  font-weight: 500;
  font-size: var(--font-size-sm);
  border-color: var(--item-niveau-2);

}

.push-btn--active {
  background: var(--item-niveau-2);
  color: var(--color-on-primary);
  font-weight: 600;  
  color: var(--surface-niveau-1);
}
</style>