<!-- app/pages/producto.vue -->
<template>
  <div class="container mx-auto px-4 py-8 md:py-12">
    <!-- Botón para volver (Mejorado) -->
    <button 
      @click="$router.back()" 
      class="inline-flex items-center gap-2 bg-gray-900 hover:bg-gray-800 border border-gray-700 text-gray-300 hover:text-green-400 py-2.5 px-5 rounded-full mb-8 transition-all duration-300 shadow-sm hover:shadow-[0_0_15px_rgba(74,222,128,0.2)] group"
    >
      <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 transform group-hover:-translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
      </svg>
      <span class="font-medium">Volver al Catálogo</span>
    </button>

    <!-- Si el producto existe -->
    <div v-if="producto" class="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
      
      <!-- Columna Izquierda: Imágenes y Galería -->
      <div class="space-y-4">
        <!-- Imagen Principal -->
        <div 
          @click="abrirModal(imagenSeleccionada)"
          class="bg-gray-900 border border-gray-800 rounded-3xl p-6 md:p-8 flex items-center justify-center relative overflow-hidden group cursor-zoom-in h-[350px] md:h-[500px]"
        >
          <div class="absolute inset-0 bg-gradient-to-tr from-green-500/5 to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
          
          <img 
            :src="imagenSeleccionada" 
            :alt="producto.nombre"
            class="w-full h-full object-contain transform group-hover:scale-105 transition-transform duration-500 relative z-10"
          />
          
          <!-- Etiqueta de oferta -->
          <span v-if="producto.oferta" class="absolute top-6 left-6 bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs md:text-sm font-bold px-3 py-1.5 md:px-4 md:py-2 rounded-full shadow-[0_0_20px_rgba(239,68,68,0.6)] animate-pulse z-20">
            ¡OFERTA ESPECIAL!
          </span>
        </div>

        <!-- Miniaturas de la Galería -->
        <div class="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
          <!-- Imagen principal como primera miniatura -->
          <button 
            @click="imagenSeleccionada = producto.imagen"
            :class="['relative w-20 h-20 md:w-24 md:h-24 flex-shrink-0 rounded-xl overflow-hidden border-2 transition-all', imagenSeleccionada === producto.imagen ? 'border-green-500 shadow-[0_0_15px_rgba(74,222,128,0.4)]' : 'border-gray-700 hover:border-gray-500']"
          >
            <img :src="producto.imagen" class="w-full h-full object-cover bg-gray-800" />
          </button>
          
          <!-- Imágenes de la galería -->
          <button 
            v-for="(img, index) in producto.galeria" 
            :key="index"
            @click="imagenSeleccionada = img"
            :class="['relative w-20 h-20 md:w-24 md:h-24 flex-shrink-0 rounded-xl overflow-hidden border-2 transition-all', imagenSeleccionada === img ? 'border-green-500 shadow-[0_0_15px_rgba(74,222,128,0.4)]' : 'border-gray-700 hover:border-gray-500']"
          >
            <img :src="img" class="w-full h-full object-cover bg-gray-800" />
          </button>
        </div>
      </div>

      <!-- Columna Derecha: Información y Detalles -->
      <div class="space-y-8">
        <!-- Encabezado -->
        <div>
          <div class="flex items-center gap-3 mb-3">
            <span class="text-xs font-bold text-blue-400 tracking-wider uppercase bg-blue-500/10 px-3 py-1 rounded-full">{{ producto.categoria }}</span>
            <span v-if="producto.oferta" class="text-xs font-bold text-pink-400 tracking-wider uppercase bg-pink-500/10 px-3 py-1 rounded-full">En Oferta</span>
          </div>
          <h1 class="text-3xl md:text-5xl font-extrabold text-white leading-tight">{{ producto.nombre }}</h1>
        </div>

        <!-- Precios -->
        <div class="bg-gray-900 border border-gray-800 rounded-2xl p-6">
          <h3 class="text-gray-400 text-sm mb-2 font-semibold uppercase tracking-wider">Precio</h3>
          <div class="flex items-baseline gap-3">
            <span class="text-4xl font-bold text-green-400">{{ producto.precioUSD }}</span>
            <span class="text-gray-500 font-medium">USD</span>
          </div>
          <div class="mt-1">
            <span class="text-xl font-bold text-gray-300">{{ producto.precioCUP }}</span>
          </div>
          <p class="text-xs text-gray-500 mt-3">* Los precios pueden variar según la tasa de cambio del día.</p>
        </div>

        <!-- Descripción Detallada -->
        <div>
          <h3 class="text-xl font-bold text-white mb-3 flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Características y Detalles
          </h3>
          <div
            class="text-gray-400 leading-relaxed text-base md:text-lg whitespace-pre-line [&_blockquote]:border-l-2 [&_blockquote]:border-gray-600 [&_blockquote]:pl-4 [&_h1]:my-3 [&_h1]:text-3xl [&_h1]:font-bold [&_h2]:my-3 [&_h2]:text-2xl [&_h2]:font-bold [&_h3]:my-3 [&_h3]:text-xl [&_h3]:font-bold [&_h4]:my-2 [&_h4]:text-lg [&_h4]:font-semibold [&_h5]:my-2 [&_h5]:text-base [&_h5]:font-semibold [&_h6]:my-2 [&_h6]:text-sm [&_h6]:font-semibold [&_ol]:list-decimal [&_ol]:pl-5 [&_ul]:list-disc [&_ul]:pl-5 [&_a]:text-green-400 [&_a]:underline"
            v-html="renderProductDescription(producto.descripcion)"
          ></div>
        </div>

        <!-- Botones de Acción con Iconos -->
        <div class="flex flex-col sm:flex-row gap-4 pt-4 border-t border-gray-800">
          <a href="#" class="flex-1 flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#1DA851] text-white font-bold py-4 px-6 rounded-xl transition-colors text-lg shadow-lg hover:shadow-[#25D366]/20">
            <!-- Icono WhatsApp -->
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
            </svg>
            Contactar por WhatsApp
          </a>
          
          <NuxtLink to="/ubicacion" class="flex-1 flex items-center justify-center gap-3 bg-gray-800 hover:bg-gray-700 text-white font-bold py-4 px-6 rounded-xl transition-colors text-lg border border-gray-700 hover:border-gray-500 shadow-lg">
            <!-- Icono Ubicación -->
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            Ver Ubicación
          </NuxtLink>
        </div>
      </div>
    </div>

    <!-- Si el producto no se encuentra -->
    <div v-else class="text-center py-20">
      <h2 class="text-3xl font-bold text-white mb-4">Producto no encontrado</h2>
      <p class="text-gray-400 mb-8">El producto que buscas no existe o no has seleccionado uno válido.</p>
      <NuxtLink to="/" class="bg-green-500 text-gray-950 font-bold py-3 px-8 rounded-full hover:bg-green-400 transition-colors">
        Volver al inicio
      </NuxtLink>
    </div>

    <!-- Modal / Lightbox para ver la imagen en grande -->
    <div 
      v-if="modalAbierto" 
      class="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-sm p-4"
      @click="cerrarModal"
    >
      <!-- Botón de cerrar -->
      <button 
        @click="cerrarModal"
        class="absolute top-6 right-6 text-white hover:text-green-400 bg-gray-800/50 hover:bg-gray-800 rounded-full p-2 transition-colors z-[110]"
      >
        <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>

      <!-- Imagen en grande -->
      <img 
        :src="imagenModal" 
        class="max-w-full max-h-[90vh] object-contain rounded-xl shadow-2xl"
        @click.stop 
      />
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import { productosData } from '~/utils/productos'
import { renderProductDescription } from '~/utils/product-description'

const route = useRoute()

// Estado para la imagen seleccionada en la galería
const imagenSeleccionada = ref('')

// Estados para el modal (lightbox)
const modalAbierto = ref(false)
const imagenModal = ref('')

// Obtenemos el producto de la URL
const producto = computed(() => {
  const idParam = Number(route.query.id)
  return productosData.find(p => p.id === idParam)
})

// Inicializar la imagen principal cuando el producto carga
// Usamos un watchEffect para que se ejecute automáticamente al cargar
import { watchEffect } from 'vue'
watchEffect(() => {
  if (producto.value) {
    imagenSeleccionada.value = producto.value.imagen
  }
})

// Funciones del Modal
const abrirModal = (imagen) => {
  imagenModal.value = imagen
  modalAbierto.value = true
  // Opcional: bloquear el scroll del body cuando el modal está abierto
  document.body.style.overflow = 'hidden'
}

const cerrarModal = () => {
  modalAbierto.value = false
  // Restaurar el scroll
  document.body.style.overflow = 'auto'
}
</script>

<style scoped>
/* Ocultar la barra de scroll en la galería de miniaturas pero permitir el deslizamiento */
.scrollbar-hide::-webkit-scrollbar {
  display: none;
}
.scrollbar-hide {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
</style>