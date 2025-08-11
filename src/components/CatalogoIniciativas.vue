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

// Estado para filtros y búsqueda
const searchTerm = ref<string>('')
const selectedCategory = ref<string>('')

// Categorías únicas para el filtro
const categoriasUnicas = computed((): string[] => {
  return Array.from(new Set(catalogoIniciativas.map((item: Iniciativa) => item.categoria)))
})

// Filtrado de datos
const filteredIniciativas = computed((): Iniciativa[] => {
  return catalogoIniciativas.filter((iniciativa: Iniciativa) => {
    const matchesSearch = searchTerm.value === '' || 
      iniciativa.categoria.toLowerCase().includes(searchTerm.value.toLowerCase()) ||
      iniciativa.subcategoria.toLowerCase().includes(searchTerm.value.toLowerCase()) ||
      iniciativa.descripcionSubcategoria.toLowerCase().includes(searchTerm.value.toLowerCase())
    
    const matchesCategory = selectedCategory.value === '' || 
      iniciativa.categoria === selectedCategory.value
    
    return matchesSearch && matchesCategory
  })
})

// Limpiar filtros
const clearFilters = (): void => {
  searchTerm.value = ''
  selectedCategory.value = ''
}
</script>

<template>
  <Card class="w-full max-w-7xl mx-auto">
    <CardHeader>
      <CardTitle class="text-2xl text-center">Catálogo de Iniciativas - Mesa de Ayuda UNIACC</CardTitle>
    </CardHeader>
    
    <CardContent>
      <!-- Filtros y búsqueda -->
      <div class="flex flex-col sm:flex-row gap-4 mb-6">
        <div class="flex-1">
          <Input
            v-model="searchTerm"
            placeholder="Buscar por categoría, subcategoría o descripción..."
            class="w-full"
          />
        </div>
        <div class="w-full sm:w-48">
          <select
            v-model="selectedCategory"
            class="w-full px-3 py-2 border border-input rounded-md bg-background text-sm"
          >
            <option value="">Todas las categorías</option>
            <option
              v-for="categoria in categoriasUnicas"
              :key="categoria"
              :value="categoria"
            >
              {{ categoria }}
            </option>
          </select>
        </div>
        <Button @click="clearFilters" variant="outline">
          Limpiar filtros
        </Button>
      </div>

      <!-- Información de resultados -->
      <div class="mb-4 text-sm text-muted-foreground">
        Mostrando {{ filteredIniciativas.length }} de {{ catalogoIniciativas.length }} iniciativas
      </div>

      <!-- Tabla de datos -->
      <div class="border rounded-lg">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead class="w-48">Categoría</TableHead>
              <TableHead class="w-64">Subcategoría</TableHead>
              <TableHead>Descripción Subcategoría</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow
              v-for="iniciativa in filteredIniciativas"
              :key="`${iniciativa.categoria}-${iniciativa.subcategoria}`"
              class="hover:bg-muted/50"
            >
              <TableCell>
                <div class="space-y-2">
                  <Badge variant="secondary" class="text-xs">
                    {{ iniciativa.categoria }}
                  </Badge>
                  <p class="text-xs text-muted-foreground line-clamp-3">
                    {{ iniciativa.descripcionCategoria }}
                  </p>
                </div>
              </TableCell>
              <TableCell>
                <span class="font-medium">{{ iniciativa.subcategoria }}</span>
              </TableCell>
              <TableCell>
                <p class="text-sm leading-relaxed">{{ iniciativa.descripcionSubcategoria }}</p>
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </div>

      <!-- Mensaje cuando no hay resultados -->
      <div
        v-if="filteredIniciativas.length === 0"
        class="text-center py-8 text-muted-foreground"
      >
        No se encontraron iniciativas con los filtros aplicados.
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
