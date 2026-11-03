<template>
    <div class="enum-item">
        <img :src="`/assets/icons/enum/${enumValue.toLowerCase()}.png`" alt="Icon" class="enum-icon" />
        <span>{{ enumValue }}</span>
    </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';

const props = defineProps<{
  enumValue: string
}>()

</script>    

<style scoped>
.enum-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}
.enum-icon {
  width: 24px;
  height: 24px;
}
</style>

