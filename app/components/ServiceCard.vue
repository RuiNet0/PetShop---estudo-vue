<template>
  <div class="service-card bg-white rounded-lg shadow-md p-8 min-w-[260px] min-h-[260px] flex flex-col items-center">
    <img :src="imageSrc" :alt="name" class="w-32 h-32 object-cover rounded mb-4" />
    <h3 class="text-lg font-semibold mb-1">{{ name }}</h3>
    <p class="text-gray-500 mb-1">Preço médio:</p>
    <span class="text-primary-600 font-bold text-xl">R$ {{ price }}</span>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  imageSrc: string;
  name: string;
  price: number;
}>()
</script>

<style scoped>
.service-card {
  transition: transform 0.2s;
  min-width: 260px;
  min-height: 260px;
  padding: 2rem;
}
.service-card:hover {
  transform: translateY(-4px) scale(1.03);
}
</style>
