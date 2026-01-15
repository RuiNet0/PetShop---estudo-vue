

<template>
  <div class="flex flex-col gap-12">
    <HeroSection />
    <AboutSection />
    <ServicesSection />
    <ContactSection />
  </div>
</template>

<script setup lang="ts">
import HeroSection from '../components/HeroSection.vue';
import AboutSection from '../components/AboutSection.vue';
import ServicesSection from '../components/ServicesSection.vue';
import ContactSection from '../components/ContactSection.vue';
</script>

<style scoped>
html, body, .page {
  min-height: 100vh;
  height: 100%;
  overflow-x: hidden;
  overflow-y: auto;
}
</style>
