<script setup lang="ts" >
import {Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
</script>

<template>

  <!-- Card centrado y con un ancho máximo -->
  <Card class="w-full max-w-4xl mx-auto shadow-xl border-0 bg-gradient-to-br from-background to-muted/30">
    <CardHeader class="text-center pb-6">
      <CardTitle class="text-2xl font-bold text-foreground mb-2">MIRA COMO PUEDES GENERAR UNA SOLICITUD</CardTitle>
      <CardDescription class="text-muted-foreground">Video tutorial paso a paso para crear solicitudes en la Mesa de Ayuda</CardDescription>
    </CardHeader>

    <!-- Quita padding para que el video use todo el ancho -->
    <CardContent class="p-0">
      <!-- Contenedor responsive 16:9 -->
      <div class="relative w-full aspect-[16/9] overflow-hidden rounded-b-xl">
        <iframe
          class="absolute inset-0 h-full w-full"
          src="https://www.youtube.com/embed/lXqKkLmsXOU?si=i3mwUjx_vQVte6fL"
          title="YouTube video"
          frameborder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerpolicy="strict-origin-when-cross-origin"
          allowfullscreen
        ></iframe>
      </div>
    </CardContent>
  </Card>



</template>