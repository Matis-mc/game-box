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
  border: 1px solid var(--color-border);
  flex-direction: inline;
  gap: 4px;
  align-items: center;
  padding: 8px;
  border-radius: 50px;  
  box-shadow: 0px 2px 4px rgba(0, 0, 0, 0.1);
  background-color: var(--color-background-subtle);
}

img {
  width: 16px;
  height: 16px;
  margin: 4px
}

input {
  padding: 10px 8px;
  border: none;
}
</style>