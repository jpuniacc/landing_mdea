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
import * as XLSX from 'xlsx'
import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'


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

// Redirigir al portal de mesa de ayuda
const redirectToPortal = (): void => {
  window.open('https://portal-mesa-ayuda.uniacc.crm-mantis.cl/', '_blank')
}

// Exportar a Excel
const exportToExcel = (): void => {
  try {
    // Preparar datos para exportar
    const dataToExport = selectedCategory.value 
      ? filteredIniciativas.value 
      : catalogoIniciativas

    // Crear array de datos para Excel
    const excelData = dataToExport.map(iniciativa => ({
      'Categoría': iniciativa.categoria,
      'Descripción Categoría': iniciativa.descripcionCategoria,
      'Sub Categoría': iniciativa.subcategoria,
      'Descripción de SubCategoría': iniciativa.descripcionSubcategoria
    }))

    // Crear workbook y worksheet
    const wb = XLSX.utils.book_new()
    const ws = XLSX.utils.json_to_sheet(excelData)

    // Ajustar ancho de columnas
    const colWidths = [
      { wch: 20 }, // Categoría
      { wch: 50 }, // Descripción Categoría
      { wch: 35 }, // Sub Categoría
      { wch: 60 }  // Descripción de SubCategoría
    ]
    ws['!cols'] = colWidths

    // Agregar worksheet al workbook
    XLSX.utils.book_append_sheet(wb, ws, 'Catálogo Iniciativas')

    // Generar nombre del archivo
    const fileName = selectedCategory.value 
      ? `Catalogo_${selectedCategory.value.replace(/\s+/g, '_')}_${new Date().toISOString().split('T')[0]}.xlsx`
      : `Catalogo_Completo_${new Date().toISOString().split('T')[0]}.xlsx`

    // Descargar archivo
    XLSX.writeFile(wb, fileName)
  } catch (error) {
    console.error('Error al exportar Excel:', error)
    alert('Error al generar el archivo Excel. Por favor, inténtalo de nuevo.')
  }
}

// Exportar a PDF
const exportToPDF = (): void => {
  try {
    // Preparar datos para exportar
    const dataToExport = selectedCategory.value 
      ? filteredIniciativas.value 
      : catalogoIniciativas

    // Crear nuevo documento PDF
    const doc = new jsPDF('landscape', 'mm', 'a4')
    
    // Obtener dimensiones de la página
    const pageWidth = doc.internal.pageSize.getWidth()
    const pageHeight = doc.internal.pageSize.getHeight()
    const margin = 15
    
    // Agregar logo de la universidad (esquina superior izquierda)
    try {
      // Intentar cargar el logo desde el DOM si existe
      const logoElement = document.querySelector('img[src*="uniacc_logo"]') as HTMLImageElement
      if (logoElement && logoElement.src) {
        doc.addImage(logoElement.src, 'PNG', margin, margin, 35, 22)
      }
    } catch (logoError) {
      console.warn('No se pudo cargar el logo:', logoError)
    }
    
    // Título del documento (centrado)
    const title = selectedCategory.value 
      ? `Catálogo de Iniciativas - ${selectedCategory.value}`
      : 'Catálogo Completo de Iniciativas - Mesa de Ayuda UNIACC'
    
    doc.setFontSize(18)
    doc.setFont('helvetica', 'bold')
    const titleWidth = doc.getTextWidth(title)
    const titleX = (pageWidth - titleWidth) / 2
    doc.text(title, titleX, 28)

    // Subtítulo centrado
    doc.setFontSize(12)
    doc.setFont('helvetica', 'normal')
    const subtitle = 'Mesa de Ayuda UNIACC'
    const subtitleWidth = doc.getTextWidth(subtitle)
    const subtitleX = (pageWidth - subtitleWidth) / 2
    doc.text(subtitle, subtitleX, 38)

    // Información adicional (centrada debajo del subtítulo)
    doc.setFontSize(10)
    doc.setFont('helvetica', 'normal')
    const fechaText = `Generado el: ${new Date().toISOString().split('T')[0]}`
    const totalText = `Total de iniciativas: ${dataToExport.length}`
    
    // Centrar la fecha
    const fechaWidth = doc.getTextWidth(fechaText)
    const fechaX = (pageWidth - fechaWidth) / 2
    doc.text(fechaText, fechaX, 48)
    
    // Centrar el total de iniciativas
    const totalWidth = doc.getTextWidth(totalText)
    const totalX = (pageWidth - totalWidth) / 2
    doc.text(totalText, totalX, 52)

    // Línea separadora
    doc.setDrawColor(200, 200, 200)
    doc.setLineWidth(0.5)
    doc.line(margin, 58, pageWidth - margin, 58)

    // Preparar datos para la tabla
    const tableData = dataToExport.map(iniciativa => [
      iniciativa.categoria,
      iniciativa.descripcionCategoria,
      iniciativa.subcategoria,
      iniciativa.descripcionSubcategoria
    ])

    // Agregar tabla al PDF usando todo el ancho disponible
    autoTable(doc, {
      head: [['Categoría', 'Descripción Categoría', 'Sub Categoría', 'Descripción de SubCategoría']],
      body: tableData,
      startY: 65,
      margin: { left: margin, right: margin },
      styles: {
        fontSize: 8,
        cellPadding: 3
      },
      columnStyles: {
        0: { cellWidth: 'auto' }, // Categoría - ancho automático
        1: { cellWidth: 'auto' }, // Descripción Categoría - ancho automático
        2: { cellWidth: 'auto' }, // Sub Categoría - ancho automático
        3: { cellWidth: 'auto' }  // Descripción de SubCategoría - ancho automático
      },
      headStyles: {
        fillColor: [66, 139, 202],
        textColor: 255,
        fontStyle: 'bold'
      },
      alternateRowStyles: {
        fillColor: [245, 245, 245]
      },
      tableWidth: pageWidth - (margin * 2)
    })

    // Generar nombre del archivo
    const fileName = selectedCategory.value 
      ? `Catalogo_${selectedCategory.value.replace(/\s+/g, '_')}_${new Date().toISOString().split('T')[0]}.pdf`
      : `Catalogo_Completo_${new Date().toISOString().split('T')[0]}.pdf`

    // Descargar archivo
    doc.save(fileName)
  } catch (error) {
    console.error('Error al exportar PDF:', error)
    alert('Error al generar el PDF. Por favor, inténtalo de nuevo.')
  }
}
</script>

<template>
     <Card class="w-full max-w-7xl mx-auto shadow-xl border-0 bg-gradient-to-br from-background to-muted/20">
     <CardHeader class="text-center pb-8">
       <CardTitle class="text-3xl font-bold text-foreground mb-3">Catálogo de servicios</CardTitle>
       <p class="text-muted-foreground text-lg">Mesa de Ayuda UNIACC - Explora todos los servicios disponibles</p>
     </CardHeader>
    
    <CardContent>
             <!-- Selección de categoría (obligatoria) -->
       <div class="mb-6">
         <div class="text-center mb-4">
           <h3 class="text-lg font-medium text-muted-foreground">
             Selecciona una categoría para ver el catálogo de servicios disponibles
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
        <p class="text-lg mb-2">No se encontraron servicios en "{{ selectedCategory }}"</p>
        <p class="text-sm">Intenta con otros términos de búsqueda o contacta a soporte.</p>
      </div>

             <!-- Mensaje inicial cuando no hay categoría seleccionada -->
       <div
         v-if="!selectedCategory"
         class="text-center py-16 text-muted-foreground"
       >
         <div class="max-w-md mx-auto">
           <div class="text-6xl mb-4">📋</div>
           <h3 class="text-xl font-medium mb-2">Catálogo de Servicios</h3>
           <p class="text-sm">Selecciona una categoría arriba para comenzar a explorar los servicios disponibles.</p>
         </div>
       </div>

               <!-- Botón de acceso al portal -->
        <div class="text-center pt-8 border-t border-border/50">
          <div class="max-w-md mx-auto">
            <h4 class="text-lg font-medium text-foreground mb-3">¿Listo para crear una solicitud?</h4>
            <p class="text-sm text-muted-foreground mb-6">Accede al portal de la Mesa de Ayuda para generar tu solicitud</p>
            <Button 
              @click="redirectToPortal" 
              size="lg" 
              class="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8 py-3 text-base"
            >
              <span class="mr-2">🚀</span>
              Acceder al Portal de Mesa de Ayuda
            </Button>
          </div>
        </div>

        <!-- Botones de exportación -->
        <div class="text-center pt-6">
          <div class="max-w-lg mx-auto">
            <h4 class="text-lg font-medium text-foreground mb-3">Exportar Catálogo</h4>
            <p class="text-sm text-muted-foreground mb-4">Descarga el catálogo en el formato que prefieras</p>
            <div class="flex flex-col sm:flex-row gap-3 justify-center">
              <Button 
                @click="exportToExcel" 
                variant="outline" 
                size="lg"
                class="border-green-500 text-green-600 hover:bg-green-50 hover:border-green-600"
              >
                <span class="mr-2">📊</span>
                Exportar a Excel
              </Button>
              <Button 
                @click="exportToPDF" 
                variant="outline" 
                size="lg"
                class="border-red-500 text-red-600 hover:bg-red-50 hover:border-red-600"
              >
                <span class="mr-2">📄</span>
                Exportar a PDF
              </Button>
            </div>
            <p class="text-xs text-muted-foreground mt-3">
              {{ selectedCategory ? `Se exportará solo la categoría: ${selectedCategory}` : 'Se exportará el catálogo completo' }}
            </p>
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
