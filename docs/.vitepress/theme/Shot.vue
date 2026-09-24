<script setup lang="ts">
import { withBase } from "vitepress";

// A screenshot with an optional caption. `narrow` limits the width for tall (phone/dialog) shots.
defineProps<{ src: string; alt: string; caption?: string; narrow?: boolean }>();
</script>

<template>
  <figure class="shot" :class="{ narrow }">
    <img :src="withBase(src)" :alt="alt" loading="lazy" />
    <figcaption v-if="caption">{{ caption }}</figcaption>
  </figure>
</template>
