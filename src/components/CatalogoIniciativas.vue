<script setup lang="ts">
import { ref, computed } from 'vue'
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { catalogoIniciativas, type Iniciativa } from '@/data/catalogoIniciativas'

// Estado para filtros, búsqueda y paginación
const searchTerm = ref<string>('')
const selectedCategory = ref<string>('')
const currentPage = ref<number>(1)
const itemsPerPage = 5

// Categorías únicas para el filtro
const categoriasUnicas = computed((): string[] => {
  return Array.from(new Set(catalogoIniciativas.map((item: Iniciativa) => item.categoria)))
})

// Descripción de la categoría seleccionada
const descripcionCategoriaSeleccionada = computed((): string => {
  if (!selectedCategory.value) return ''
  const iniciativa = catalogoIniciativas.find(item => item.categoria === selectedCategory.value)
  return iniciativa?.descripcionCategoria || ''
})

// Filtrado de datos
const filteredIniciativas = computed((): Iniciativa[] => {
  // Si no hay categoría seleccionada, no mostrar nada
  if (!selectedCategory.value) {
    return []
  }
  
  return catalogoIniciativas.filter((iniciativa: Iniciativa) => {
    // Solo mostrar iniciativas de la categoría seleccionada
    if (iniciativa.categoria !== selectedCategory.value) {
      return false
    }
    
    // Aplicar búsqueda solo si hay término de búsqueda
    if (searchTerm.value) {
      return iniciativa.subcategoria.toLowerCase().includes(searchTerm.value.toLowerCase()) ||
             iniciativa.descripcionSubcategoria.toLowerCase().includes(searchTerm.value.toLowerCase())
    }
    
    return true
  })
})

// Datos paginados
const paginatedIniciativas = computed((): Iniciativa[] => {
  const startIndex = (currentPage.value - 1) * itemsPerPage
  const endIndex = startIndex + itemsPerPage
  return filteredIniciativas.value.slice(startIndex, endIndex)
})

// Total de páginas
const totalPages = computed((): number => {
  return Math.ceil(filteredIniciativas.value.length / itemsPerPage)
})

// Información de paginación
const paginationInfo = computed((): string => {
  const start = (currentPage.value - 1) * itemsPerPage + 1
  const end = Math.min(currentPage.value * itemsPerPage, filteredIniciativas.value.length)
  return `Mostrando ${start}-${end} de ${filteredIniciativas.value.length} iniciativas (5 por página)`
})

// Limpiar filtros y resetear página
const clearFilters = (): void => {
  searchTerm.value = ''
  selectedCategory.value = ''
  currentPage.value = 1
}

// Navegación de páginas
const goToPage = (page: number): void => {
  if (page >= 1 && page <= totalPages.value) {
    currentPage.value = page
  }
}

const nextPage = (): void => {
  if (currentPage.value < totalPages.value) {
    currentPage.value++
  }
}

const prevPage = (): void => {
  if (currentPage.value > 1) {
    currentPage.value--
  }
}

// Resetear a página 1 cuando cambien los filtros
const handleFilterChange = (): void => {
  currentPage.value = 1
}
</script>

<template>
  <Card class="w-full max-w-7xl mx-auto">
    <CardHeader>
      <CardTitle class="text-2xl text-center">Catálogo de Iniciativas - Mesa de Ayuda UNIACC</CardTitle>
    </CardHeader>
    
    <CardContent>
             <!-- Selección de categoría (obligatoria) -->
       <div class="mb-6">
         <div class="text-center mb-4">
           <h3 class="text-lg font-medium text-muted-foreground">
             Selecciona una categoría para ver las iniciativas disponibles
           </h3>
         </div>
         <div class="flex justify-center">
           <select
             v-model="selectedCategory"
             class="w-full max-w-md px-4 py-3 border border-input rounded-lg bg-background text-base font-medium"
             @change="handleFilterChange"
             required
           >
             <option value="" disabled>Selecciona una categoría</option>
             <option
               v-for="categoria in categoriasUnicas"
               :key="categoria"
               :value="categoria"
             >
               {{ categoria }}
             </option>
           </select>
         </div>
       </div>

       <!-- Descripción de la categoría seleccionada -->
       <div v-if="selectedCategory && descripcionCategoriaSeleccionada" class="mb-6">
         <div class="bg-muted/30 p-4 rounded-lg border-l-4 border-primary">
           <h4 class="font-medium text-lg mb-2 text-foreground">{{ selectedCategory }}</h4>
           <p class="text-sm text-muted-foreground leading-relaxed">
             {{ descripcionCategoriaSeleccionada }}
           </p>
         </div>
       </div>

      <!-- Búsqueda (solo visible cuando hay categoría seleccionada) -->
      <div v-if="selectedCategory" class="mb-6">
        <div class="flex flex-col sm:flex-row gap-4">
          <div class="flex-1">
            <Input
              v-model="searchTerm"
              :placeholder="`Buscar en ${selectedCategory}...`"
              class="w-full"
              @input="handleFilterChange"
            />
          </div>
          <Button @click="clearFilters" variant="outline">
            Limpiar filtros
          </Button>
        </div>
      </div>

      <!-- Información de resultados y paginación -->
      <div v-if="selectedCategory" class="mb-4 text-sm text-muted-foreground">
        {{ paginationInfo }}
      </div>

      <!-- Tabla de datos -->
      <div v-if="selectedCategory" class="border rounded-lg">
        <Table>
                     <TableHeader>
             <TableRow>
               <TableHead class="w-48">Categoría</TableHead>
               <TableHead class="w-64">Subcategoría</TableHead>
               <TableHead>Descripción de Subcategoría</TableHead>
             </TableRow>
           </TableHeader>
           <TableBody>
             <TableRow
               v-for="iniciativa in paginatedIniciativas"
               :key="`${iniciativa.categoria}-${iniciativa.subcategoria}`"
               class="hover:bg-muted/50"
             >
               <TableCell>
                 <Badge variant="secondary" class="text-sm font-medium">
                   {{ iniciativa.categoria }}
                 </Badge>
               </TableCell>
               <TableCell>
                 <span class="font-medium text-sm">{{ iniciativa.subcategoria }}</span>
               </TableCell>
               <TableCell>
                 <p class="text-sm leading-relaxed text-foreground">{{ iniciativa.descripcionSubcategoria }}</p>
               </TableCell>
             </TableRow>
           </TableBody>
        </Table>
      </div>

      <!-- Paginación -->
      <div v-if="selectedCategory && totalPages > 1" class="flex items-center justify-between mt-6">
        <div class="text-sm text-muted-foreground">
          Página {{ currentPage }} de {{ totalPages }}
        </div>
        
        <div class="flex items-center gap-2">
          <Button
            @click="prevPage"
            :disabled="currentPage === 1"
            variant="outline"
            size="sm"
          >
            Anterior
          </Button>
          
          <div class="flex items-center gap-1">
            <Button
              v-for="page in Math.min(5, totalPages)"
              :key="page"
              @click="goToPage(page)"
              :variant="currentPage === page ? 'default' : 'outline'"
              size="sm"
              class="w-8 h-8 p-0"
            >
              {{ page }}
            </Button>
            
            <span v-if="totalPages > 5" class="px-2 text-muted-foreground">...</span>
            
            <Button
              v-if="totalPages > 5"
              @click="goToPage(totalPages)"
              :variant="currentPage === totalPages ? 'default' : 'outline'"
              size="sm"
              class="w-8 h-8 p-0"
            >
              {{ totalPages }}
            </Button>
          </div>
          
          <Button
            @click="nextPage"
            :disabled="currentPage === totalPages"
            variant="outline"
            size="sm"
          >
            Siguiente
          </Button>
        </div>
      </div>

      <!-- Mensaje cuando no hay resultados -->
      <div
        v-if="selectedCategory && filteredIniciativas.length === 0"
        class="text-center py-8 text-muted-foreground"
      >
        <p class="text-lg mb-2">No se encontraron iniciativas en "{{ selectedCategory }}"</p>
        <p class="text-sm">Intenta con otros términos de búsqueda o contacta a soporte.</p>
      </div>

      <!-- Mensaje inicial cuando no hay categoría seleccionada -->
      <div
        v-if="!selectedCategory"
        class="text-center py-16 text-muted-foreground"
      >
        <div class="max-w-md mx-auto">
          <div class="text-6xl mb-4">📋</div>
          <h3 class="text-xl font-medium mb-2">Catálogo de Iniciativas</h3>
          <p class="text-sm">Selecciona una categoría arriba para comenzar a explorar los servicios disponibles.</p>
        </div>
      </div>
    </CardContent>
  </Card>
</template>

<style scoped>
.line-clamp-3 {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
