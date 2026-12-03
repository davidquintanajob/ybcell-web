<!-- app/pages/index.vue -->
<template>
  <div class="container mx-auto px-2 md:px-4 py-8 md:py-12">
    <!-- Hero Section -->
    <div class="text-center mb-8 md:mb-12 relative">
      <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-green-500/20 blur-[100px] rounded-full"></div>
      <div class="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-blue-500/20 blur-[100px] rounded-full"></div>
      
      <h1 class="text-3xl md:text-6xl font-extrabold mb-4 relative z-10">
        Catálogo <span class="bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent">YBcell</span>
      </h1>
      <p class="text-gray-400 text-sm md:text-xl max-w-2xl mx-auto relative z-10">
        Explora nuestra selección de equipos de alta gama y accesorios tecnológicos.
      </p>
    </div>

    <!-- Barra de Búsqueda -->
    <div class="max-w-2xl mx-auto mb-6 md:mb-8 relative z-20">
      <div class="relative flex items-center">
        <input 
          v-model="busqueda" 
          @keyup.enter="realizarBusqueda"
          type="text" 
          placeholder="Buscar producto por nombre..." 
          class="w-full bg-gray-900 border border-gray-700 text-white rounded-full py-3 pl-12 pr-32 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 transition-all placeholder-gray-500"
        />
        <div class="absolute left-4 text-gray-500">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
        <button 
          @click="realizarBusqueda"
          class="absolute right-2 bg-green-500 hover:bg-green-400 text-gray-950 font-bold py-1.5 px-4 rounded-full transition-colors text-sm md:text-base"
        >
          Buscar
        </button>
      </div>
    </div>

    <!-- Filtros de Categoría -->
    <div v-if="loading" class="mx-auto mb-10 max-w-md relative z-20" aria-hidden="true">
      <div class="h-12 w-full animate-pulse rounded-xl bg-gray-800"></div>
    </div>
    <div v-else class="mb-10 relative z-20">
      <div class="mx-auto max-w-md">
        <label for="catalog-category-select" class="sr-only">Filtrar por categoría</label>
        <select
          id="catalog-category-select"
          v-model="categoriaActiva"
          @change="loadProductsForActiveCategory"
          class="w-full rounded-xl border border-gray-700 bg-gray-900 px-4 py-3 text-sm text-white focus:border-green-500 focus:outline-none focus:ring-1 focus:ring-green-500"
        >
          <option v-for="cat in categorias" :key="cat.key ?? 'todos'" :value="cat.key">
            {{ cat.optionLabel }}
          </option>
        </select>
      </div>
      <div v-if="categoriasPadre.length" class="mt-4 flex flex-wrap justify-center gap-2 md:gap-4">
        <button
          v-for="category in categoriasPadre"
          :key="category.key"
          type="button"
          :class="[
            'rounded-full border px-4 py-1.5 text-sm font-medium transition-all md:px-6 md:py-2 md:text-base',
            categoriaActiva === category.key
              ? 'border-green-500 bg-green-500 text-gray-950 shadow-[0_0_15px_rgba(74,222,128,0.3)]'
              : 'border-gray-700 bg-gray-800/50 text-gray-400 hover:border-green-500 hover:text-green-400'
          ]"
          @click="selectCategory(category.key)"
        >
          {{ category.label }}
        </button>
      </div>
      <p v-if="categoryErrorMsg" class="mt-3 text-center text-sm text-red-300" role="alert">
        {{ categoryErrorMsg }}
        <button type="button" class="ml-2 underline hover:text-white" @click="loadCategories">
          Reintentar
        </button>
      </p>
    </div>

    <!-- Grid de Productos (2 columnas en móvil) -->
    <div
      v-if="loading"
      class="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 md:gap-8"
      role="status"
      aria-label="Cargando productos"
    >
      <div
        v-for="item in 8"
        :key="item"
        class="overflow-hidden rounded-xl md:rounded-2xl border border-gray-800 bg-gray-900"
      >
        <div class="h-36 md:h-64 animate-pulse bg-gray-800"></div>
        <div class="flex flex-col gap-3 p-3 md:p-6">
          <div class="h-4 w-3/4 animate-pulse rounded bg-gray-800 md:h-6"></div>
          <div class="h-3 w-full animate-pulse rounded bg-gray-800"></div>
          <div class="h-3 w-2/3 animate-pulse rounded bg-gray-800"></div>
          <div class="mt-3 h-8 w-1/2 animate-pulse rounded bg-gray-800"></div>
        </div>
      </div>
      <span class="sr-only">Cargando catálogo e imágenes...</span>
    </div>
    <div v-else class="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 md:gap-8">
      
      <!-- Tarjeta de Producto -->
      <button
        v-for="producto in productosFiltrados"
        :key="producto.id"
        type="button"
        class="group bg-gray-900 rounded-xl md:rounded-2xl overflow-hidden border border-gray-800 hover:border-green-500/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(74,222,128,0.15)] flex flex-col cursor-pointer text-left"
        :aria-label="`Ver detalles de ${producto.nombre}`"
        @click="openProductDetails(producto)"
      >
        <!-- Imagen -->
        <div class="relative h-36 md:h-64 overflow-hidden bg-gray-800 p-2 md:p-6 flex items-center justify-center">
          <div
            v-if="producto.imagen && !isImageLoaded(producto.id)"
            class="absolute inset-0 animate-pulse bg-gray-800"
            aria-hidden="true"
          ></div>
          <img 
            v-if="producto.imagen && !hasImageError(producto.id)"
            :src="producto.imagen" 
            :alt="producto.nombre"
            :class="[
              'object-contain w-full h-full transform group-hover:scale-110 transition-transform duration-500',
              isImageLoaded(producto.id) ? 'opacity-100' : 'opacity-0'
            ]"
            @load="markImageLoaded(producto.id)"
            @error="markImageLoaded(producto.id, true)"
          />
          <div
            v-if="!producto.imagen || hasImageError(producto.id)"
            class="flex flex-col items-center gap-2 text-gray-500"
            role="img"
            :aria-label="`${producto.nombre}: sin imagen`"
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="h-12 w-12 md:h-16 md:w-16" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M2.25 15.75 7.5 10.5a2.25 2.25 0 0 1 3.182 0l5.568 5.568m-1.5-1.5 1.318-1.318a2.25 2.25 0 0 1 3.182 0L21.75 15M3.75 19.5h16.5A1.5 1.5 0 0 0 21.75 18V6A1.5 1.5 0 0 0 20.25 4.5H3.75A1.5 1.5 0 0 0 2.25 6v12a1.5 1.5 0 0 0 1.5 1.5Zm12-11.25h.008v.008H15.75V8.25Z" />
            </svg>
            <span class="text-xs">Sin imagen</span>
          </div>
          
          <!-- Etiqueta de Oferta -->
          <span v-if="producto.oferta" class="absolute top-2 left-2 md:top-4 md:left-4 bg-gradient-to-r from-red-500 to-pink-500 text-white text-[10px] md:text-xs font-bold px-2 py-1 md:px-3 rounded-full shadow-[0_0_15px_rgba(239,68,68,0.5)] animate-pulse z-10">
            ¡OFERTA!
          </span>

          <!-- Etiqueta de categoría -->
          <div class="absolute top-2 right-2 z-10 flex max-w-[70%] flex-wrap justify-end gap-1 md:top-4 md:right-4">
            <span
              v-for="category in producto.categorias"
              :key="category"
              class="rounded-full border border-gray-700 bg-gray-950/80 px-2 py-1 text-[10px] font-bold text-gray-300 backdrop-blur-sm md:px-3 md:text-xs"
            >
              {{ category }}
            </span>
          </div>
        </div>

        <!-- Contenido -->
        <div class="p-3 md:p-6 flex flex-col flex-grow">
          <h3 class="min-h-[2.5rem] text-xs md:min-h-[3.5rem] md:text-lg font-bold leading-snug text-white mb-1 md:mb-2 group-hover:text-green-400 transition-colors line-clamp-2 break-words">{{ producto.nombre }}</h3>
          
          <div class="flex flex-col md:flex-row justify-between items-start md:items-center mt-auto pt-3 md:pt-4 border-t border-gray-800 gap-2">
            <!-- Precios: USD y CUP -->
            <div class="flex flex-col">
              <span class="text-lg md:text-2xl font-bold text-blue-400 leading-none">{{ producto.precioUSD }}</span>
              <span class="text-xs md:text-sm text-gray-500 font-medium">{{ producto.precioCUP }}</span>
            </div>
            
            <span class="text-[10px] md:text-sm font-semibold bg-gray-800 text-gray-300 group-hover:bg-green-500 group-hover:text-gray-950 py-1.5 px-3 md:py-2 md:px-4 rounded-lg transition-colors w-full md:w-auto text-center mt-2 md:mt-0">
              Consultar
            </span>
          </div>
        </div>
      </button>

    </div>
    
    <div v-if="errorMsg" class="my-8 rounded-xl border border-red-500/50 bg-red-500/10 p-4 text-center text-red-300" role="alert">
      <p>{{ errorMsg }}</p>
      <button
        type="button"
        class="mt-3 rounded-lg bg-gray-800 px-4 py-2 font-semibold text-white hover:bg-gray-700"
        @click="loadProducts"
      >
        Reintentar
      </button>
    </div>

    <!-- Mensaje si no hay resultados -->
    <div v-else-if="!loading && productosFiltrados.length === 0" class="text-center py-20">
      <p class="text-gray-400 text-xl">No se encontraron productos que coincidan con los filtros seleccionados.</p>
    </div>

    <Teleport to="body">
      <div
        v-if="selectedProduct"
        class="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-3 backdrop-blur-sm md:p-6"
        role="presentation"
        @keydown.esc="closeProductDetails"
      >
        <section
          class="max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-2xl border border-gray-700 bg-gray-900 shadow-2xl"
          role="dialog"
          aria-modal="true"
          aria-labelledby="product-details-title"
        >
          <header class="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-gray-800 bg-gray-900 p-5 md:p-6">
            <div>
              <h2 id="product-details-title" class="text-xl font-bold text-white md:text-2xl">
                {{ selectedProduct.nombre }}
              </h2>
              <div class="mt-2 flex flex-wrap gap-2">
                <span
                  v-for="category in selectedProduct.categorias"
                  :key="category"
                  class="inline-flex rounded-full border border-gray-700 bg-gray-950/80 px-3 py-1 text-xs font-bold uppercase tracking-wider text-gray-300"
                >
                  {{ category }}
                </span>
              </div>
            </div>
            <button
              type="button"
              class="shrink-0 rounded-lg p-2 text-gray-400 hover:bg-gray-800 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500"
              aria-label="Cerrar detalles del producto"
              @click="closeProductDetails"
            >
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18 18 6M6 6l12 12" />
              </svg>
            </button>
          </header>

          <div class="grid gap-6 p-5 md:grid-cols-2 md:p-6">
            <div class="space-y-3">
              <div class="flex h-64 items-center justify-center overflow-hidden rounded-xl border border-gray-800 bg-gray-950 md:h-96">
                <img
                  v-if="selectedDetailImage && !detailImageError"
                  :src="selectedDetailImage"
                  :alt="selectedProduct.nombre"
                  class="h-full w-full object-contain p-4"
                  @error="detailImageError = true"
                />
                <div v-else class="flex flex-col items-center gap-3 text-gray-500" role="img" :aria-label="`${selectedProduct.nombre}: sin imagen disponible`">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-16 w-16 md:h-20 md:w-20" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M2.25 15.75 7.5 10.5a2.25 2.25 0 0 1 3.182 0l5.568 5.568m-1.5-1.5 1.318-1.318a2.25 2.25 0 0 1 3.182 0L21.75 15M3.75 19.5h16.5A1.5 1.5 0 0 0 21.75 18V6A1.5 1.5 0 0 0 20.25 4.5H3.75A1.5 1.5 0 0 0 2.25 6v12a1.5 1.5 0 0 0 1.5 1.5Zm12-11.25h.008v.008H15.75V8.25Z" />
                  </svg>
                  <span class="text-sm">Sin imagen disponible</span>
                </div>
              </div>
              <div v-if="productDetailImages.length > 1" class="flex gap-3 overflow-x-auto pb-2">
                <button
                  v-for="(image, index) in productDetailImages"
                  :key="`${image}-${index}`"
                  type="button"
                  class="h-16 w-16 shrink-0 overflow-hidden rounded-lg border-2 transition-colors md:h-20 md:w-20"
                  :class="selectedDetailImage === image ? 'border-green-500' : 'border-gray-700 hover:border-gray-500'"
                  :aria-label="`Ver imagen ${index + 1} de ${selectedProduct.nombre}`"
                  @click="selectDetailImage(image)"
                >
                  <img :src="image" :alt="`Imagen ${index + 1}`" class="h-full w-full object-cover" />
                </button>
              </div>
            </div>

            <div class="space-y-5">
              <div v-if="selectedProduct.oferta" class="inline-flex rounded-full bg-pink-500/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-pink-400">
                En oferta
              </div>
              <div class="rounded-xl border border-gray-800 bg-gray-950 p-4">
                <h3 class="mb-2 text-sm font-semibold uppercase tracking-wider text-gray-400">Precio</h3>
                <p v-if="selectedProduct.precioUSD" class="text-3xl font-bold text-green-400">
                  {{ selectedProduct.precioUSD }} <span class="text-base font-medium text-gray-500">USD</span>
                </p>
                <p v-if="selectedProduct.precioCUP" class="mt-1 text-xl font-bold text-gray-300">
                  {{ selectedProduct.precioCUP }}
                </p>
                <p v-if="!selectedProduct.precioUSD && !selectedProduct.precioCUP" class="text-gray-400">
                  Consultar precio en tienda
                </p>
              </div>
              <div>
                <h3 class="mb-2 text-lg font-bold text-white">Descripción</h3>
                <div
                  class="text-sm leading-relaxed text-gray-300 [&_blockquote]:border-l-2 [&_blockquote]:border-gray-600 [&_blockquote]:pl-4 [&_h1]:my-3 [&_h1]:text-3xl [&_h1]:font-bold [&_h2]:my-3 [&_h2]:text-2xl [&_h2]:font-bold [&_h3]:my-3 [&_h3]:text-xl [&_h3]:font-bold [&_h4]:my-2 [&_h4]:text-lg [&_h4]:font-semibold [&_h5]:my-2 [&_h5]:text-base [&_h5]:font-semibold [&_h6]:my-2 [&_h6]:text-sm [&_h6]:font-semibold [&_ol]:list-decimal [&_ol]:pl-5 [&_ul]:list-disc [&_ul]:pl-5 [&_a]:text-green-400 [&_a]:underline"
                  v-html="renderProductDescription(selectedProduct.descripcion)"
                ></div>
              </div>
              <p class="border-t border-gray-800 pt-4 text-xs text-gray-500">
                Los precios pueden variar según la tasa de cambio del día. No se realizan ventas en línea.
              </p>
            </div>
          </div>
        </section>
      </div>
    </Teleport>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { renderProductDescription } from '~/utils/product-description'

useHead({
  title: 'Catálogo YBcell',
  link: [{ rel: 'icon', type: 'image/jpeg', href: '/logo.jpeg' }]
})

const config = useRuntimeConfig()
const apiBaseUrl = config.public.apiBaseUrl.replace(/\/+$/, '')
const productosData = ref([])
const categoryOptions = ref([])
const loading = ref(true)
const errorMsg = ref('')
const categoryErrorMsg = ref('')
const loadedImageIds = ref(new Set())
const imageErrorIds = ref(new Set())
const selectedProduct = ref(null)
const selectedDetailImage = ref('')
const detailImageError = ref(false)
let previousBodyOverflow = ''
const busqueda = ref('')
const filtroActivo = ref('')
const categoriaActiva = ref(null)

const normalizeCategory = (category) => String(category)
  .normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '')
  .replace(/\s+/g, '')
  .toLowerCase()

const getImageUrl = (image) => {
  const imagePath = typeof image === 'string' ? image : image?.imagen
  if (!imagePath) return ''
  if (/^(https?:|data:|blob:)/i.test(imagePath)) return imagePath
  return new URL(imagePath, `${apiBaseUrl}/`).toString()
}

const formatPrice = (value, currency) => {
  if (value === null || value === undefined || value === '') return ''
  const amount = Number(value)
  if (!Number.isFinite(amount)) return String(value)
  const formattedAmount = amount.toLocaleString('es-CU', { maximumFractionDigits: 2 })
  return currency === 'USD' ? `$${formattedAmount}` : `${formattedAmount} CUP`
}

const getAssignedCategoryId = (category) => {
  if (typeof category === 'number' && Number.isFinite(category)) return category
  if (typeof category === 'string' && /^\d+$/.test(category.trim())) return category.trim()
  return category?.id_categoria ??
    category?.id ??
    category?.categoria_id ??
    category?.categoria?.id_categoria ??
    category?.categoria?.id ??
    null
}

const mapProduct = (product) => {
  const stores = Array.isArray(product.tiendas_servicio) ? product.tiendas_servicio : []
  const storeWithPrice = stores.find((store) => store.precio_usd != null || store.precio_cup != null) || {}
  const availability = Array.isArray(product.local?.disponibles_tienda)
    ? product.local.disponibles_tienda
    : []
  const gallery = Array.isArray(product.local?.imagenes) ? product.local.imagenes : []
  const rawCategories = [
    ...(Array.isArray(product.categorias) ? product.categorias : []),
    ...(Array.isArray(product.local?.categorias) ? product.local.categorias : [])
  ]
  if (!rawCategories.length && product.categoria) rawCategories.push(product.categoria)
  const seenCategoryKeys = new Set()
  const productCategories = rawCategories.filter((category) => {
    const id = getAssignedCategoryId(category)
    const name = typeof category === 'string' && !/^\d+$/.test(category.trim())
      ? category
      : category?.nombre || category?.categoria?.nombre || ''
    const key = id !== null && id !== undefined
      ? `id:${id}`
      : `name:${normalizeCategory(name)}`
    if (seenCategoryKeys.has(key)) return false
    seenCategoryKeys.add(key)
    return true
  })
  const categoryNames = productCategories
    .map((category) => String(
      typeof category === 'string' && !/^\d+$/.test(category.trim())
        ? category
        : category?.nombre || category?.categoria?.nombre || ''
    ).trim())
    .filter(Boolean)
  const legacyCategory = String(
    product.categoria?.nombre ||
    (typeof product.categoria === 'string' ? product.categoria : '')
  ).trim()
  const categories = categoryNames.length ? categoryNames : [legacyCategory || 'Sin categoría']

  return {
    id: product.id_servicio ?? product.id,
    nombre: product.nombre || '',
    categoria: categories[0],
    categorias: categories,
    disponible: availability.some((item) => (
      String(item?.estado || '').trim().toLowerCase() === 'disponible'
    )),
    oferta: Boolean(product.oferta || availability.some((item) => item.en_oferta)),
    descripcion: product.local?.descripcion || product.descripcion || '',
    precioUSD: product.precioUSD || formatPrice(product.precio_usd ?? storeWithPrice.precio_usd, 'USD'),
    precioCUP: product.precioCUP || formatPrice(product.precio_cup ?? storeWithPrice.precio_cup, 'CUP'),
    imagen: getImageUrl(product.local?.main_image || product.main_image || gallery[0]),
    galeria: gallery.map(getImageUrl).filter(Boolean)
  }
}

const loadCategories = async () => {
  categoryErrorMsg.value = ''

  try {
    const response = await $fetch(`${apiBaseUrl}/categorias`)
    const categoryList = Array.isArray(response) ? response : response?.data
    if (!Array.isArray(categoryList)) {
      throw new Error('La respuesta de categorías no tiene el formato esperado.')
    }
    categoryOptions.value = categoryList.filter((category) => (
      typeof category?.nombre === 'string' && category.nombre.trim()
    ))
  } catch (error) {
    console.error('Error cargando las categorías del catálogo:', error)
    categoryErrorMsg.value =
      error?.data?.message ||
      error?.message ||
      'No se pudieron cargar las categorías.'
    categoryOptions.value = []
  }
}

const loadProducts = async (categoryNames = []) => {
  loading.value = true
  errorMsg.value = ''
  loadedImageIds.value = new Set()
  imageErrorIds.value = new Set()

  try {
    const categoriesToLoad = [...new Set(categoryNames.filter(Boolean))]
    const requests = categoriesToLoad.length ? categoriesToLoad : [null]
    const responses = await Promise.all(requests.map((categoryName) => {
      const params = new URLSearchParams({ limit: '1000', page: '1' })
      if (categoryName) params.set('categoria', categoryName)
      return $fetch(`${apiBaseUrl}/productos?${params.toString()}`)
    }))
    if (responses.some((response) => !Array.isArray(response?.data))) {
      throw new Error('La respuesta del catálogo no tiene el formato esperado.')
    }

    const productsById = new Map()
    const productsWithoutId = []
    responses.flatMap((response) => response.data).forEach((product) => {
      const id = product.id_servicio ?? product.id
      if (id === null || id === undefined) {
        productsWithoutId.push(product)
      } else if (!productsById.has(String(id))) {
        productsById.set(String(id), product)
      }
    })
    productosData.value = [...productsById.values(), ...productsWithoutId].map(mapProduct)
  } catch (error) {
    console.error('Error cargando el catálogo:', error)
    errorMsg.value = error?.data?.message || error?.message || 'No se pudieron cargar los productos.'
    productosData.value = []
  } finally {
    loading.value = false
  }
}

const isImageLoaded = (productId) => loadedImageIds.value.has(productId)

const hasImageError = (productId) => imageErrorIds.value.has(productId)

const markImageLoaded = (productId, hasError = false) => {
  loadedImageIds.value = new Set(loadedImageIds.value).add(productId)
  if (hasError) imageErrorIds.value = new Set(imageErrorIds.value).add(productId)
}

onMounted(() => {
  loadProducts()
  loadCategories()
})

const productDetailImages = computed(() => {
  if (!selectedProduct.value) return []
  return [...new Set([selectedProduct.value.imagen, ...selectedProduct.value.galeria].filter(Boolean))]
})

const openProductDetails = (product) => {
  selectedProduct.value = product
  selectedDetailImage.value = product.imagen || product.galeria[0] || ''
  detailImageError.value = false
  previousBodyOverflow = document.body.style.overflow
  document.body.style.overflow = 'hidden'
}

const selectDetailImage = (image) => {
  selectedDetailImage.value = image
  detailImageError.value = false
}

const closeProductDetails = () => {
  selectedProduct.value = null
  selectedDetailImage.value = ''
  detailImageError.value = false
  document.body.style.overflow = previousBodyOverflow
}

onUnmounted(() => {
  document.body.style.overflow = previousBodyOverflow
})

const getCategoryId = (category) => {
  if (typeof category === 'number' || (typeof category === 'string' && /^\d+$/.test(category.trim()))) {
    return category
  }
  return category?.id_categoria ?? category?.id
}

const getCategoryKey = (category) => {
  const id = getCategoryId(category)
  return id === null || id === undefined
    ? `name:${normalizeCategory(category.nombre)}`
    : `id:${id}`
}

const getCategoryChildren = (category) => {
  const parentId = getCategoryId(category)
  const childrenById = new Map(categoryOptions.value.map((item) => [
    String(getCategoryId(item)),
    item
  ]))
  const children = new Map()
  const addChild = (child) => {
    const id = getCategoryId(child)
    const resolved = id === null || id === undefined
      ? child
      : childrenById.get(String(id)) || child
    children.set(getCategoryKey(resolved), resolved)
  }

  const directChildren = Array.isArray(category.subcategorias) ? category.subcategorias : []
  directChildren.forEach(addChild)
  if (parentId !== null && parentId !== undefined) {
    categoryOptions.value.forEach((candidate) => {
      const parentIds = Array.isArray(candidate.categorias_padre)
        ? candidate.categorias_padre.map(getCategoryId)
        : []
      if (parentIds.some((id) => String(id) === String(parentId))) addChild(candidate)
    })
  }
  return [...children.values()]
}

const categorias = computed(() => {
  const visited = new Set()
  const flattened = []
  const appendCategory = (category, depth) => {
    const label = String(category?.nombre || '').trim()
    if (!label) return
    const key = getCategoryKey(category)
    if (visited.has(key)) return
    visited.add(key)
    flattened.push({
      label,
      optionLabel: `${'— '.repeat(depth)}${label}`,
      key,
      id: getCategoryId(category),
      name: category.nombre
    })
    getCategoryChildren(category).forEach((child) => appendCategory(child, depth + 1))
  }

  const roots = categoryOptions.value.filter((category) => (
    !Array.isArray(category.categorias_padre) || category.categorias_padre.length === 0
  ))
  roots.forEach((category) => appendCategory(category, 0))
  categoryOptions.value.forEach((category) => appendCategory(category, 0))

  return [{ label: 'Todos', optionLabel: 'Todas las categorías', key: null }, ...flattened]
})

const categoriasPadre = computed(() => categoryOptions.value
  .filter((category) => getCategoryChildren(category).length > 0)
  .map((category) => ({
    label: category.nombre.trim(),
    key: getCategoryKey(category)
  })))

const selectedCategoryScope = computed(() => {
  if (categoriaActiva.value === null) return null
  const selected = categorias.value.find((category) => category.key === categoriaActiva.value)
  if (!selected) return { queryNames: [] }

  const queryNames = new Set()
  const visit = (category, visited) => {
    const key = getCategoryKey(category)
    if (visited.has(key)) return
    visited.add(key)
    if (category.nombre) queryNames.add(category.nombre.trim())
    getCategoryChildren(category).forEach((child) => visit(child, visited))
  }
  const selectedCategory = selected.id === null || selected.id === undefined
    ? categoryOptions.value.find((category) => `name:${normalizeCategory(category.nombre)}` === selected.key)
    : categoryOptions.value.find((category) => String(getCategoryId(category)) === String(selected.id))
  if (selectedCategory) visit(selectedCategory, new Set())
  return { queryNames: [...queryNames] }
})

const loadProductsForActiveCategory = () => {
  loadProducts(selectedCategoryScope.value?.queryNames || [])
}

const selectCategory = (categoryKey) => {
  categoriaActiva.value = categoryKey
  loadProductsForActiveCategory()
}

// Función para aplicar la búsqueda
const realizarBusqueda = () => {
  filtroActivo.value = busqueda.value
}

// Filtrado combinado (Texto + Categoría)
const productosFiltrados = computed(() => {
  return productosData.value.filter(producto => {
    // Los resultados llegan filtrados por categoría desde el endpoint.
    const cumpleBusqueda = !filtroActivo.value || 
      producto.nombre.toLowerCase().includes(filtroActivo.value.toLowerCase())

    return producto.disponible && cumpleBusqueda
  })
})
</script>