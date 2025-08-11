<script setup>
import Header from "@/components/Header.vue";
import Body from "@/components/Body.vue";
import Categoria from "@/components/ui/Categoria.vue";
import CatalogoIniciativas from "@/components/CatalogoIniciativas.vue";
</script>

<template>
  <Header />

  <Body />
  
  <!-- Nuevo componente de catálogo -->
  <div class="py-8">
    <CatalogoIniciativas />
  </div>
</template>

<style scoped></style>
