<template>
  <section id="contato" class="py-16 bg-white">
    <div class="container mx-auto px-4">
      <h2 class="text-3xl font-bold text-center mb-10">Contato</h2>
      <div class="flex flex-col md:flex-row gap-8 items-stretch">
        <!-- Coluna Esquerda: Informações -->
        <div class="flex-1 bg-gray-50 rounded-2xl shadow p-8 flex flex-col justify-center">
          <h3 class="text-xl font-semibold mb-4">PetWash - Unidade Centro</h3>
          <p class="mb-2"><span class="font-semibold">Telefone:</span> (11) 99999-8888</p>
          <p class="mb-2"><span class="font-semibold">WhatsApp:</span> (11) 98888-7777</p>
          <p class="mb-2"><span class="font-semibold">Endereço:</span> Rua dos Pets, 123 - Centro, São Paulo - SP</p>
          <p class="mb-2"><span class="font-semibold">E-mail:</span> contato@petwash.com.br</p>
          <p class="mb-2"><span class="font-semibold">Horário:</span> Seg a Sáb, 8h às 18h</p>
        </div>
        <!-- Coluna Direita: Mapa -->
        <div class="flex-1 rounded-2xl overflow-hidden shadow flex items-center justify-center min-h-[320px] bg-gray-100">
          <iframe
            src="https://www.google.com/maps?q=Av.+Brigadeiro+Faria+Lima,+1811+-+Jardim+Paulistano,+São+Paulo+-+SP,+01452-001&output=embed"
            class="w-full h-80 md:h-full border-0"
            allowfullscreen
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
            title="Mapa PetWash"
          ></iframe>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
// Nenhuma lógica necessária
</script>
