<template>
  <div class="relative">
    <div class="w-full h-8 md:h-12 bg-gradient-to-b from-transparent to-white/30 absolute -top-8 md:-top-12 left-0 z-0 pointer-events-none"></div>
    <section class="about-section flex flex-col md:flex-row items-center min-h-[50vh] md:gap-4 gap-8 px-4 md:px-8 py-8 md:py-16 relative z-10 bg-white">
    <div class="w-full md:flex-1 flex flex-col justify-center md:items-start items-center md:pr-4 pr-0 text-center md:text-left">
      <h2 class="text-3xl md:text-5xl font-bold text-blue-800 mb-4 drop-shadow">Sobre o PetWash</h2>
      <p class="text-base md:text-xl text-blue-900 mb-6 max-w-md drop-shadow-sm">
        O PetWash nasceu do amor pelos animais e do desejo de proporcionar uma experiência única de cuidado, higiene e carinho para o seu pet. Nossa equipe é apaixonada por pets e está sempre pronta para receber seu amigo de quatro patas com muita atenção e profissionalismo.<br><br>
        Aqui, cada banho é um momento de diversão, relaxamento e bem-estar. Venha nos conhecer e descubra porque somos referência em cuidado animal na região!
      </p>
    </div>
    <div class="w-full md:flex-1 flex justify-center items-center mt-4 md:mt-0">
      <div class="w-72 h-72 sm:w-96 sm:h-96 md:w-[36rem] md:h-[36rem] bg-white/30 rounded-3xl flex items-center justify-center shadow-lg overflow-hidden">
        <img
          src="/frente-loja.png"
          alt="Fachada do PetWash"
          class="object-cover w-full h-full"
        />
      </div>
    </div>
    </section>
  </div>
</template>

<script setup lang="ts">
// Nenhuma lógica necessária por enquanto
</script>

<style scoped>
.about-section {
  /* Ajuste para responsividade ou estilos extras se necessário */
}
</style>
