<template>
    <h1>{{ props.jeuVideo.getTitre() }}</h1>

    <p>{{ props.jeuVideo.getDescription() }}</p>
</template>
<script setup lang="ts">
import type { JeuVideo } from '@/model/JeuVideo';


const props = defineProps<{
  jeuVideo: JeuVideo;
}>();


</script>
 