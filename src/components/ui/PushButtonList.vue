<template>
    <div class="push-btn-list">
        <PushButton 
        v-for="(button, index) in buttons" 
        :key="index" 
        :label="button" 
        :active="selected === button" 
        @click="selected = button" />
    </div>
</template>
<script setup lang="ts">
import PushButton from './PushButton.vue'   

const props = defineProps<{
  buttons: string[];
}>();

const selected = defineModel<string>({ default: '' })
  //  dans le parent, definir un selected = ref() et le passer en v-model:selected

</script>
<style scoped>
.push-btn-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}
</style>    