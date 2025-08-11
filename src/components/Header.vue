<script setup lang="ts">
import logoURL from '@/uniacc_logo.png'


</script>>

<template>

  <header class="bg-gradient-to-r from-background to-muted/20 border-b border-border/50 shadow-lg">
    <div class="mx-auto max-w-7xl py-6 px-6 flex items-center gap-6">
      <img :src="logoURL" alt="logo" class="h-20 w-auto drop-shadow-sm" />
      <div class="flex flex-col">
        <span class="text-2xl font-bold text-foreground">Nueva Mesa de Ayuda UNIACC</span>
        <span class="text-sm text-muted-foreground font-medium">Portal de Solicitudes y Soporte</span>
      </div>
    </div>
    <!-- Separador visual sutil -->
    <div class="h-px bg-gradient-to-r from-transparent via-border to-transparent"></div>
  </header>

</template>