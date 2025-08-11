<script setup lang="ts">

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import {Card, CardContent, CardHeader, CardTitle} from "@/components/ui/card";

const defaultValue = "item-1"

const accordionItems = [
  { value: "item-1",
    title: "Comunicados",
    content: "Esta categoría agrupa todos los pedidos relacionados con la creación, " +
        "diseño o envío de mensajes oficiales de la universidad, tanto internos como externos. " +
        "Sirve para mantener informada a la comunidad universitaria y al público general." ,

    subcategories: [
  {  value:"sub-1-1",
        title: "Comunicado Academico (Alumno y/ Docente)",
        content: "Solicita este servicio si necesitas que se prepare y envíe un mensaje " +
                "relacionado con temas académicos, como clases, evaluaciones, cambios de horario o avisos " +
                "importantes para estudiantes o docentes."
  }

]
},

  { value: "item-2", title: "Diseño Gráfico y Audiovisual",
    content: "Esta categoría incluye todos los servicios relacionados con diseño visual, " +
        "producción de contenido gráfico y audiovisual, así como apoyo en piezas para comunicación interna o externa. " +
        "Ideal para eventos, difusión, presentaciones o piezas institucionales." },
  { value: "item-3", title: "e-campus", content: "Esta categoría incluye todos los servicios asociados al uso y administración " +
        "de la plataforma e-campus, que es el sistema que usan estudiantes, " +
        "docentes y colaboradores para acceder a cursos, clases, evaluaciones y contenidos en línea." },

  { value: "item-4", title: "Gestión Colaboradores", content:"Esta categoría incluye solicitudes relacionadas con la activación, " +
        "suspensión o reactivación de cuentas de colaboradores en los sistemas institucionales, gestionadas por el área de TI. " +
        "Se aplica a personas que trabajan en la universidad, ya sea en áreas académicas o administrativas." },
  { value: "item-5", title: "Gestión Sitio Web y Portales", content:"Esta categoría incluye solicitudes relacionadas con la actualización, " +
        "mantenimiento o solución de problemas en los sitios web y portales institucionales que son utilizados por estudiantes, docentes, y público externo." },
  { value: "item-6", title: "Servicios Generales", content:"Esta categoría incluye solicitudes relacionadas con el funcionamiento físico y logístico de los " +
        "espacios universitarios: limpieza, instalaciones, equipamiento, reparaciones, habilitación de puestos de trabajo, seguridad, entre otros." },
  { value: "item-7", title: "Soporte Sistemas de Gestión", content:"Esta categoría agrupa todas las solicitudes relacionadas con el uso, errores o requerimientos " +
        "de acceso a los sistemas de gestión internos que utiliza la universidad en áreas como matrícula, finanzas, seguimiento académico, bibliotecas, etc." },
  { value: "item-8", title: "Soporte Técnico TI Administrativo", content:"Esta categoría incluye solicitudes relacionadas con problemas técnicos en equipos, software, " +
        "conexión a internet y herramientas digitales que utilizan los colaboradores administrativos de la universidad." },
  { value: "item-9", title: "Soporte Técnico TI Salas y Laboratorios", content:"Esta categoría incluye el soporte técnico para equipos, conectividad y dispositivos " +
        "ubicados en salas de clases, laboratorios y áreas técnicas como fotografía, televisión, radio, teatro, postproducción, entre otras." },
  { value: "item-10", title: "Reportes y Encuestas", content:"Esta categoría incluye solicitudes relacionadas con la generación de reportes, análisis de encuestas, " +
        "acceso a bases de datos internas o externas, y actualización de paneles de visualización en herramientas como SharePoint o Reporting Services." },
  { value: "item-11", title: "Problemas Acceso Docente", content:"Esta categoría reúne solicitudes de docentes que tienen problemas para acceder a plataformas " +
        "institucionales necesarias para su labor académica." },
  { value: "item-4", title: "Problemas Acceso Estudiante", content:"Esta categoría incluye los casos donde estudiantes no pueden ingresar a plataformas " +
        "digitales necesarias para su vida académica." },
]
</script>



<template>
<Card class="w-full max-w-3xl mx-auto">
    <CardHeader>
      <CardTitle class="text-xl">Categorías</CardTitle>
    </CardHeader>

    <CardContent>
      <Accordion type="single" class="w-full" collapsible :default-value="defaultValue">
        <AccordionItem v-for="item in accordionItems" :key="item.value" :value="item.value">
          <AccordionTrigger>
            <div class="flex items-center gap-2">
              <span class="text-muted-foreground">Nombre Categoría:</span>
              <span class="font-medium">{{ item.title }}</span>
            </div>
          </AccordionTrigger>
          <AccordionContent>
            <!-- Descripción principal de la categoría -->
            <p class="mb-4">{{ item.content }}</p>

            <!-- Subcategorías (solo si hay) -->
            <div v-if="item.subcategories && item.subcategories.length > 0" class="mt-4 border-t pt-4">
              <h4 class="text-sm font-medium mb-3">Subcategorías disponibles:</h4>
              <Accordion type="single" collapsible class="w-full">
                <AccordionItem
                  v-for="sub in item.subcategories"
                  :key="sub.value"
                  :value="sub.value"
                  class="border border-muted rounded-md mb-2 overflow-hidden"
                >
                  <AccordionTrigger class="px-3 py-2 hover:bg-muted/30">
                    <div class="flex items-center gap-2 text-sm">
                      <span class="text-muted-foreground">Subcategoría:</span>
                      <span class="font-medium">{{ sub.title }}</span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent class="px-3 py-2 bg-muted/10">
                    {{ sub.content }}
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </CardContent>
  </Card>


</template>