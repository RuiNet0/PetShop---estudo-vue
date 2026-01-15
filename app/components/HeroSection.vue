<template>
  <section class="hero-section flex flex-col md:flex-row items-center min-h-[60vh] md:gap-4 gap-8 px-4 md:px-8 py-8 md:py-16">
    <div class="w-full md:flex-1 flex flex-col justify-center md:items-start items-center md:pr-4 pr-0 text-center md:text-left">
      <h1 class="text-3xl md:text-5xl font-bold text-white mb-4 drop-shadow-lg">
        Bem-vindo ao PetWash!
      </h1>
      <p class="text-base md:text-xl text-white/90 mb-6 max-w-md drop-shadow">
        O melhor banho para o seu pet, com carinho, diversão e muita espuma!<br>
        Deixe seu amigo peludo ainda mais feliz e cheiroso.
      </p>
      <div class="flex flex-col md:flex-row gap-4 mt-4 w-full md:w-auto justify-center md:justify-start">
        <BaseButton primary>Agendar horário</BaseButton>
        <BaseButton>Ver serviços</BaseButton>
      </div>
    </div>
    <div class="w-full md:flex-1 flex justify-center items-center mt-4 md:mt-0">
      <div class="w-72 h-72 sm:w-96 sm:h-96 md:w-[36rem] md:h-[36rem] bg-white/30 rounded-3xl flex items-center justify-center shadow-lg overflow-hidden">
        <img
          src="/dog-bath-cartoon.png"
          alt="Cachorro tomando banho cartoon"
          class="object-contain w-full h-full"
        />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import BaseButton from './BaseButton.vue';
</script>

<style scoped>
.hero-section {
  /* Ajuste para um degrade mais moderno se necessário */
}
</style>
