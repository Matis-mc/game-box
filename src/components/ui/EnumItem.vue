<template>
    <div class="enum-item">
        <img :src="`/assets/icons/enum/${enumValue.toLowerCase()}.svg`" alt="Icon" class="enum-icon" :class="`enum-icon--size-${size}`" />
        <span v-if="display">{{ enumValue }}</span>
    </div>
</template>

<script setup lang="ts">

withDefaults(defineProps<{
  enumValue: string,
  display?: boolean,
  size?: 1 | 2
}>(), {
  display: true,
  size: 1
})

</script>    

<style scoped>
.enum-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}
.enum-icon {
  object-fit: contain;
}
.enum-icon--size-1 {
  width: var(--enum-icon-size-1);
  height: var(--enum-icon-size-1);
}
.enum-icon--size-2 {
  width: var(--enum-icon-size-2);
  height: var(--enum-icon-size-2);
}

</style>