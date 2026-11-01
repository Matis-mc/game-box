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
  border: 1px solid transparent;
  border-radius: 15px;
  font: inherit;
  cursor: pointer;
  background: var(--color-primary);
  color: var(--color-on-primary);
}

.push-btn:hover  { background: var(--color-primary-hover); }

.push-btn--active {
  background: var(--color-primary);
  border-color: var(--color-primary);
  color: var(--color-on-primary);
  font-weight: 600;
}
.push-btn--active:hover { background: var(--color-primary-hover); }

</style>