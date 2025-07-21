<template>
  <div class="flex-shrink-0 w-64 bg-white/80 backdrop-blur-md rounded-xl shadow-lg p-4 text-gray-800">
    <div class="flex items-center mb-2">
      <div :class="['w-12 h-12 rounded-lg flex items-center justify-center text-white text-2xl font-bold mr-4', colorClass]">
        {{ initial }}
      </div>
      <div>
        <h3 class="font-bold">{{ name }}</h3>
      </div>
    </div>
    <p class="text-sm text-gray-600 mb-2">{{ description }}</p>
    <p class="text-xs text-gray-400">{{ coords }}</p>
  </div>
</template>

<script setup>
import { computed } from 'vue';

const props = defineProps({
  initial: String,
  name: String,
  description: String,
  coords: String,
  color: String,
});

const colorClass = computed(() => `bg-gradient-to-br ${props.color}`);
</script>

<style scoped>
/* Add any necessary styles here if needed */
</style>