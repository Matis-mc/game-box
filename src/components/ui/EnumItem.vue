<template>
    <div class="enum-item">
        <img :src="`/assets/icons/enum/${enumValue.toLowerCase()}.svg`" alt="Icon" class="enum-icon" />
        <span v-if="display">{{ enumValue }}</span>
    </div>
</template>

<script setup lang="ts">

const props = withDefaults(defineProps<{
  enumValue: string,
  display?: boolean
}>(), {
  display: true
})

</script>    

<style scoped>
.enum-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}
.enum-icon {
  width: 32px;
  height: 32px;
}

</style>