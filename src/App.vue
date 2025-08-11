<script setup>
import Header from "@/components/Header.vue";
import Body from "@/components/Body.vue";
import Categoria from "@/components/ui/Categoria.vue";
import CatalogoIniciativas from "@/components/CatalogoIniciativas.vue";
</script>

<template>
  <Header />

  <!-- Separador visual y espaciado -->
  <div class="bg-gradient-to-b from-muted/20 to-transparent h-8"></div>
  
  <!-- Sección principal del body -->
  <div class="px-6 py-8">
    <Body />
  </div>
  
  <!-- Separador visual entre secciones -->
  <div class="bg-gradient-to-b from-transparent via-muted/10 to-transparent h-16"></div>
  
  <!-- Nuevo componente de catálogo -->
  <div class="px-6 pb-12">
    <CatalogoIniciativas />
  </div>
</template>

<style scoped></style>
