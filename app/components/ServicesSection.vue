<template>
  <section id="servicos" class="py-16 bg-gray-50">
    <div class="container mx-auto px-4">
      <h2 class="text-3xl font-bold text-center mb-10">Nossos Serviços</h2>
      <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        <ServiceCard
          v-for="service in services"
          :key="service.name"
          :image-src="service.imageSrc"
          :name="service.name"
          :price="service.price"
        />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import ServiceCard from '../components/ServiceCard.vue'

const services = [
  {
    name: 'Banho & Tosa',
    imageSrc: '/banho_tosa.png',
    price: 60,
  },
  {
    name: 'Clínica Veterinária',
    imageSrc: '/clinica_veterinaria.png',
    price: 120,
  },
  {
    name: 'Corte de Unha',
    imageSrc: '/corte_unha.png',
    price: 25,
  },
  {
    name: 'Hidratação de Pelos',
    imageSrc: '/hidratacao_pelos.png',
    price: 80,
  },
  {
    name: 'Ração & Acessórios',
    imageSrc: '/racao_acessorio.png',
    price: 50,
  },
  {
    name: 'Tosa Higiênica',
    imageSrc: '/tosa_higienica.png',
    price: 45,
  },
]
</script>
