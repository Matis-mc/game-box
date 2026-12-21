<template>
    <div class="search-bar">
        <img src="@/assets/icons/chercher.png" alt="Search Icon" />
        <input
        type="text"
        v-model="query"
        :placeholder="placeholder"
        :disabled="disabled"
        />
    </div>
</template>
<script setup lang="ts">


defineProps<{
  label?: string
  placeholder?: string
  disabled?: boolean
}>()

const query = defineModel<string>({ default: '' })

</script>
<style scoped>
.search-bar {
  display: flex;
  flex-direction: row;
  gap: 4px;
  align-items: center;
  padding: 8px;
  border-radius: 2px;  
  box-shadow: var(--box-shadow);
  background-color: var(--surface-niveau-2);
  border: var(--border);
}

img {
  width: 16px;
  height: 16px;
  margin: 4px
}

input {
  padding: 8px 8px;
  border: none;
  background: transparent;
  outline: none;
  color: var(--item-niveau-1);
}

</style>