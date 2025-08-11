<script setup lang="ts" >
import {Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
</script>

<template>

  <!-- Card centrado y con un ancho máximo -->
  <Card class="w-full max-w-3xl mx-auto">
    <CardHeader class="text-center font-bold">MIRA COMO PUEDES GENERAR UNA SOLICITUD</CardHeader>

    <!-- Quita padding para que el video use todo el ancho -->
    <CardContent class="p-0">
      <!-- Contenedor responsive 16:9 -->
      <div class="relative w-full aspect-[16/9] overflow-hidden rounded-b-xl">
        <iframe
          class="absolute inset-0 h-full w-full"
          src="https://www.youtube-nocookie.com/embed/wLkK9fRKAf0?si=N7sKVkg7sW_qY47b"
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