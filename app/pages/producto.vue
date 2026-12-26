<template>
  <div class="container mx-auto px-4 py-8 md:py-12">
    <NuxtLink
      :to="sellerLandingUrl"
      class="group mb-8 inline-flex items-center gap-2 rounded-full border border-gray-700 bg-gray-900 px-5 py-2.5 text-gray-300 shadow-sm transition-all hover:bg-gray-800 hover:text-green-400 hover:shadow-[0_0_15px_rgba(74,222,128,0.2)]"
    >
      <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 transition-transform group-hover:-translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0 7-7m-7 7h18" />
      </svg>
      <span class="font-medium">Volver al catálogo</span>
    </NuxtLink>

    <div
      v-if="loading"
      class="grid animate-pulse grid-cols-1 items-start gap-8 lg:grid-cols-2 lg:gap-14"
      role="status"
      aria-label="Cargando producto"
    >
      <div class="space-y-4">
        <div class="h-[350px] rounded-3xl border border-gray-800 bg-gray-900 md:h-[500px]"></div>
        <div class="flex gap-3">
          <div v-for="item in 4" :key="item" class="h-20 w-20 shrink-0 rounded-xl bg-gray-800 md:h-24 md:w-24"></div>
        </div>
      </div>
      <div class="space-y-7">
        <div class="space-y-4">
          <div class="h-6 w-40 rounded-full bg-gray-800"></div>
          <div class="h-10 w-4/5 rounded-lg bg-gray-800 md:h-14"></div>
        </div>
        <div class="space-y-4 rounded-2xl border border-gray-800 bg-gray-900 p-6">
          <div class="h-4 w-20 rounded bg-gray-800"></div>
          <div class="h-10 w-48 rounded bg-gray-800"></div>
          <div class="h-5 w-36 rounded bg-gray-800"></div>
          <div class="h-3 w-full rounded bg-gray-800"></div>
        </div>
        <div class="space-y-3">
          <div class="h-7 w-44 rounded bg-gray-800"></div>
          <div class="h-4 w-full rounded bg-gray-800"></div>
          <div class="h-4 w-full rounded bg-gray-800"></div>
          <div class="h-4 w-3/4 rounded bg-gray-800"></div>
        </div>
        <div class="flex flex-col gap-3 border-t border-gray-800 pt-5 sm:flex-row">
          <div class="h-14 flex-1 rounded-xl bg-gray-800"></div>
          <div class="h-14 flex-1 rounded-xl bg-gray-800"></div>
          <div class="h-14 flex-1 rounded-xl bg-gray-800"></div>
        </div>
      </div>
      <span class="sr-only">Cargando detalles del producto...</span>
    </div>

    <div v-else-if="errorMsg" class="rounded-xl border border-red-500/50 bg-red-500/10 p-6 text-center text-red-300" role="alert">
      <p>{{ errorMsg }}</p>
      <button
        type="button"
        class="mt-4 rounded-lg bg-gray-800 px-4 py-2 font-semibold text-white hover:bg-gray-700"
        @click="loadProduct"
      >
        Reintentar
      </button>
    </div>

    <div v-else-if="producto" class="grid grid-cols-1 items-start gap-8 lg:grid-cols-2 lg:gap-14">
      <div class="space-y-4">
        <div class="group relative h-[350px] w-full overflow-hidden rounded-3xl border border-gray-800 bg-gray-900 md:h-[500px]">
          <button
            type="button"
            class="absolute inset-0 flex items-center justify-center p-6 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-green-500 md:p-8"
            :aria-label="`Ampliar imagen de ${producto.nombre}`"
            @click="openImagePreview"
          >
            <div class="absolute inset-0 bg-gradient-to-tr from-green-500/5 to-blue-500/5 opacity-0 transition-opacity group-hover:opacity-100"></div>
            <img
              v-if="selectedImage && !selectedImageError"
              :src="selectedImage"
              :alt="producto.nombre"
              class="relative z-10 h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
              @error="selectedImageError = true"
            />
            <div v-else class="flex flex-col items-center gap-3 text-gray-500" role="img" :aria-label="`${producto.nombre}: sin imagen disponible`">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-16 w-16 md:h-20 md:w-20" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M2.25 15.75 7.5 10.5a2.25 2.25 0 0 1 3.182 0l5.568 5.568m-1.5-1.5 1.318-1.318a2.25 2.25 0 0 1 3.182 0L21.75 15M3.75 19.5h16.5A1.5 1.5 0 0 0 21.75 18V6A1.5 1.5 0 0 0 20.25 4.5H3.75A1.5 1.5 0 0 0 2.25 6v12a1.5 1.5 0 0 0 1.5 1.5Zm12-11.25h.008v.008H15.75V8.25Z" />
              </svg>
              <span class="text-sm">Sin imagen disponible</span>
            </div>
            <span v-if="producto.oferta" class="absolute left-5 top-5 z-20 rounded-full bg-gradient-to-r from-red-500 to-pink-500 px-3 py-1.5 text-xs font-bold text-white shadow-lg md:left-6 md:top-6 md:text-sm">
              ¡OFERTA!
            </span>
          </button>

          <template v-if="productImages.length > 1">
            <button
              type="button"
              class="absolute left-3 top-1/2 z-30 -translate-y-1/2 rounded-full border border-gray-600 bg-gray-950/80 p-2 text-white shadow-lg transition-colors hover:border-green-500 hover:bg-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500 md:left-5 md:p-3"
              :aria-label="`Ver imagen anterior de ${producto.nombre}`"
              @click.stop="showPreviousImage"
            >
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 md:h-6 md:w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m15 19-7-7 7-7" />
              </svg>
            </button>
            <button
              type="button"
              class="absolute right-3 top-1/2 z-30 -translate-y-1/2 rounded-full border border-gray-600 bg-gray-950/80 p-2 text-white shadow-lg transition-colors hover:border-green-500 hover:bg-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500 md:right-5 md:p-3"
              :aria-label="`Ver imagen siguiente de ${producto.nombre}`"
              @click.stop="showNextImage"
            >
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 md:h-6 md:w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m9 5 7 7-7 7" />
              </svg>
            </button>
          </template>
        </div>

        <div v-if="productImages.length > 1" class="flex gap-3 overflow-x-auto pb-2">
          <button
            v-for="(image, index) in productImages"
            :key="`${image}-${index}`"
            type="button"
            class="h-20 w-20 shrink-0 overflow-hidden rounded-xl border-2 transition-colors md:h-24 md:w-24"
            :class="selectedImage === image ? 'border-green-500 shadow-[0_0_15px_rgba(74,222,128,0.4)]' : 'border-gray-700 hover:border-gray-500'"
            :aria-label="`Ver imagen ${index + 1} de ${producto.nombre}`"
            @click="selectImage(image)"
          >
            <img :src="image" :alt="`Imagen ${index + 1} de ${producto.nombre}`" class="h-full w-full bg-gray-800 object-cover" />
          </button>
        </div>
      </div>

      <div class="space-y-7">
        <div>
          <div class="mb-3 flex flex-wrap items-center gap-2">
            <span
              v-for="category in producto.categorias"
              :key="category"
              class="rounded-full bg-blue-500/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-blue-400"
            >
              {{ category }}
            </span>
            <span v-if="producto.oferta" class="rounded-full bg-pink-500/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-pink-400">
              En oferta
            </span>
          </div>
          <h1 class="text-3xl font-extrabold leading-tight text-white md:text-5xl">
            {{ producto.nombre }}
          </h1>
        </div>

        <section class="rounded-2xl border border-gray-800 bg-gray-900 p-6">
          <h2 class="mb-2 text-sm font-semibold uppercase tracking-wider text-gray-400">Precio</h2>
          <p v-if="producto.precioCUP" class="text-4xl font-bold text-green-400">
            {{ producto.precioCUP }} <span class="text-base font-medium text-gray-500">CUP</span>
          </p>
          <p v-if="!producto.precioUSD && !producto.precioCUP" class="text-gray-400">
            Consultar precio en tienda
          </p>
          <p class="mt-3 text-xs text-gray-500">
            Los precios pueden variar según la tasa de cambio del día. No se realizan ventas en línea.
          </p>
        </section>

        <section>
          <h2 class="mb-3 flex items-center gap-2 text-xl font-bold text-white">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Descripción
          </h2>
          <div
            class="text-base leading-relaxed text-gray-300 [&_blockquote]:border-l-2 [&_blockquote]:border-gray-600 [&_blockquote]:pl-4 [&_h1]:my-3 [&_h1]:text-3xl [&_h1]:font-bold [&_h2]:my-3 [&_h2]:text-2xl [&_h2]:font-bold [&_h3]:my-3 [&_h3]:text-xl [&_h3]:font-bold [&_h4]:my-2 [&_h4]:text-lg [&_h4]:font-semibold [&_h5]:my-2 [&_h5]:text-base [&_h5]:font-semibold [&_h6]:my-2 [&_h6]:text-sm [&_h6]:font-semibold [&_ol]:list-decimal [&_ol]:pl-5 [&_ul]:list-disc [&_ul]:pl-5 [&_a]:text-green-400 [&_a]:underline"
            v-html="renderProductDescription(producto.descripcion)"
          ></div>
        </section>

        <div class="flex flex-col gap-3 border-t border-gray-800 pt-5 sm:flex-row">
          <a
            v-if="!hasSellerContext || contactSeller?.num_telefono"
            :href="getWhatsAppUrl(producto)"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex flex-1 items-center justify-center gap-3 rounded-xl bg-[#25D366] px-5 py-4 text-lg font-bold text-white shadow-lg transition-colors hover:bg-[#1DA851]"
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
            </svg>
            Consultar por WhatsApp
          </a>
          <p
            v-else
            class="inline-flex flex-1 items-center justify-center rounded-xl border border-gray-700 bg-gray-800 px-5 py-4 text-center text-sm text-gray-400"
            role="status"
          >
            {{ sellerContextLoading ? 'Buscando vendedor para este producto...' : 'No hay vendedor oficial disponible para este producto.' }}
          </p>
          <NuxtLink
            v-if="!hasSellerContext"
            to="/ubicacion"
            class="inline-flex flex-1 items-center justify-center gap-3 rounded-xl border border-gray-700 bg-gray-800 px-5 py-4 text-lg font-bold text-white transition-colors hover:border-blue-400 hover:bg-gray-700"
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-blue-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657 13.414 20.9a1.998 1.998 0 0 1-2.827 0l-4.244-4.243a8 8 0 1 1 11.314 0Z" />
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
            </svg>
            Ver ubicación
          </NuxtLink>
          <button
            type="button"
            class="inline-flex flex-1 items-center justify-center gap-3 rounded-xl border border-gray-700 bg-gray-800 px-5 py-4 text-lg font-bold text-white transition-colors hover:border-blue-400 hover:bg-gray-700"
            @click="shareProduct"
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-blue-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7.5 12 16.5 6m-9 6 9 6M18 7.5a2.25 2.25 0 1 0 0-4.5 2.25 2.25 0 0 0 0 4.5ZM6 14.25a2.25 2.25 0 1 0 0-4.5 2.25 2.25 0 0 0 0 4.5Zm12 7.5a2.25 2.25 0 1 0 0-4.5 2.25 2.25 0 0 0 0 4.5Z" />
            </svg>
            Compartir producto
          </button>
        </div>
        <p v-if="shareStatus" class="text-sm text-gray-300" role="status" aria-live="polite">
          {{ shareStatus }}
        </p>
      </div>
    </div>

    <div v-else class="py-20 text-center">
      <h1 class="mb-4 text-3xl font-bold text-white">Producto no encontrado</h1>
      <p class="mb-8 text-gray-400">El producto no existe o el enlace no contiene un identificador válido.</p>
    </div>

    <div
      v-if="imagePreviewOpen"
      class="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      :aria-label="`Vista ampliada de ${producto?.nombre || 'la imagen'}`"
      @click.self="closeImagePreview"
      @keydown.esc.window="closeImagePreview"
    >
      <button
        type="button"
        class="absolute right-6 top-6 z-[110] rounded-full bg-gray-800/70 p-2 text-white transition-colors hover:bg-gray-800 hover:text-green-400"
        aria-label="Cerrar imagen ampliada"
        @click="closeImagePreview"
      >
        <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18 18 6M6 6l12 12" />
        </svg>
      </button>
      <img
        :src="selectedImage"
        :alt="producto?.nombre || 'Imagen del producto'"
        class="max-h-[90vh] max-w-full rounded-xl object-contain shadow-2xl"
      />
    </div>
  </div>
</template>

<script setup>
import { computed, onUnmounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { mapCatalogProduct } from '~/utils/catalog-product'
import { renderProductDescription } from '~/utils/product-description'
import { createProductContactResolver, fetchProductContactDirectory } from '~/utils/seller-category'
import { buildWhatsAppUrl } from '~/utils/whatsapp'

const route = useRoute()
const hasSellerContext = computed(() => (
  typeof route.query.vendedor === 'string' && Boolean(route.query.vendedor.trim())
))
const sellerLandingUrl = computed(() => (
  typeof route.query.vendedor === 'string' && route.query.vendedor
    ? `/${encodeURIComponent(route.query.vendedor)}`
    : '/'
))
const config = useRuntimeConfig()
const apiBaseUrl = config.public.apiBaseUrl.replace(/\/+$/, '')
const siteUrl = String(config.public.siteUrl || useRequestURL().origin).replace(/\/+$/, '')
const logoUrl = new URL('/logo.jpeg', `${siteUrl}/`).toString()
const sellerContext = useState('sellerContext', () => null)
const sellerContextLoading = useState('sellerContextLoading', () => false)
const sellerCategories = useState('sellerCategories', () => [])
const officialSellers = useState('officialSellers', () => [])
const resolveProductContactSeller = createProductContactResolver()
const initialProductId = typeof route.query.id === 'string' ? route.query.id.trim() : ''

const fetchProduct = async (productId) => {
  if (!productId) return null

  const params = new URLSearchParams({ limit: '1000', page: '1' })
  const response = await $fetch(`${apiBaseUrl}/productos?${params.toString()}`)
  if (!Array.isArray(response?.data)) {
    throw new Error('La respuesta del producto no tiene el formato esperado.')
  }

  const rawProduct = response.data.find((item) => {
    const id = item.id_servicio ?? item.id
    return id !== null && id !== undefined && String(id) === productId
  })
  return rawProduct ? mapCatalogProduct(rawProduct, apiBaseUrl) : null
}

const { data: initialProduct, error: initialProductError } = await useAsyncData(
  `catalog-product:${initialProductId || 'missing'}`,
  () => fetchProduct(initialProductId)
)
const producto = ref(initialProduct.value || null)
const loading = ref(false)
const errorMsg = ref('')
const selectedImage = ref(producto.value?.imagen || '')
const selectedImageError = ref(false)
const imagePreviewOpen = ref(false)
const shareStatus = ref('')
let previousBodyOverflow = ''
let productRequestVersion = 0

if (initialProductError.value) {
  console.error('Error cargando el producto:', initialProductError.value)
  errorMsg.value =
    initialProductError.value?.data?.message ||
    initialProductError.value?.message ||
    'No se pudo cargar el producto.'
}

if (!hasSellerContext.value) {
  const {
    data: initialContactDirectory,
    error: initialContactDirectoryError
  } = await useAsyncData(
    'catalog-product-contact-directory',
    () => fetchProductContactDirectory(apiBaseUrl, $fetch)
  )

  if (initialContactDirectoryError.value) {
    console.error('Error cargando vendedores oficiales para consultas de productos:', initialContactDirectoryError.value)
  } else if (initialContactDirectory.value) {
    sellerCategories.value = initialContactDirectory.value.categories
    officialSellers.value = initialContactDirectory.value.officialSellers
  }
}

const productMetaTitle = computed(() => (
  producto.value ? `${producto.value.nombre} | YBcell` : 'Producto | YBcell'
))
const productMetaDescription = computed(() => {
  if (!producto.value) {
    return 'Consulta detalles, precios y disponibilidad de productos tecnológicos en YBcell, Sancti Spíritus.'
  }
  const price = producto.value.precioCUP || producto.value.precioUSD
  return [
    producto.value.nombre,
    price ? `Precio: ${price}.` : '',
    'Consulta disponibilidad en YBcell, Sancti Spíritus.'
  ].filter(Boolean).join(' ')
})
const canonicalUrl = computed(() => {
  const url = new URL('/producto', `${siteUrl}/`)
  if (producto.value?.id !== null && producto.value?.id !== undefined) {
    url.searchParams.set('id', String(producto.value.id))
  }
  return url.toString()
})
const productMetaImage = computed(() => producto.value?.imagen || logoUrl)

useSeoMeta({
  title: productMetaTitle,
  description: productMetaDescription,
  robots: 'index, follow, max-image-preview:large',
  googlebot: 'index, follow, max-image-preview:large',
  ogTitle: productMetaTitle,
  ogDescription: productMetaDescription,
  ogType: 'product',
  ogUrl: canonicalUrl,
  ogSiteName: 'YBcell',
  ogLocale: 'es_CU',
  ogImage: productMetaImage,
  ogImageAlt: computed(() => producto.value?.nombre || 'Logotipo de YBcell'),
  twitterCard: 'summary_large_image',
  twitterTitle: productMetaTitle,
  twitterDescription: productMetaDescription,
  twitterImage: productMetaImage,
  twitterImageAlt: computed(() => producto.value?.nombre || 'Logotipo de YBcell')
})

useHead({
  link: [
    { rel: 'canonical', href: canonicalUrl },
    { rel: 'icon', type: 'image/jpeg', href: '/logo.jpeg' }
  ]
})

const productImages = computed(() => {
  if (!producto.value) return []
  return [...new Set([producto.value.imagen, ...producto.value.galeria].filter(Boolean))]
})

const getContactSellerForProduct = (product) => {
  return resolveProductContactSeller({
    product,
    sellerCode: hasSellerContext.value ? route.query.vendedor : '',
    sellerContext: sellerContext.value,
    categories: sellerCategories.value,
    officialSellers: officialSellers.value,
    loading: hasSellerContext.value && sellerContextLoading.value
  })
}

const contactSeller = computed(() => (
  producto.value
    ? getContactSellerForProduct(producto.value)
    : null
))

const loadProduct = async () => {
  const requestVersion = ++productRequestVersion
  loading.value = true
  errorMsg.value = ''
  producto.value = null

  const productId = route.query.id
  if (typeof productId !== 'string' || !productId.trim()) {
    loading.value = false
    return
  }

  try {
    const loadedProduct = await fetchProduct(productId.trim())
    if (requestVersion !== productRequestVersion) return
    producto.value = loadedProduct
    selectedImage.value = producto.value?.imagen || productImages.value[0] || ''
    selectedImageError.value = false
  } catch (error) {
    if (requestVersion !== productRequestVersion) return
    console.error('Error cargando el producto:', error)
    errorMsg.value = error?.data?.message || error?.message || 'No se pudo cargar el producto.'
  } finally {
    if (requestVersion === productRequestVersion) loading.value = false
  }
}

const selectImage = (image) => {
  selectedImage.value = image
  selectedImageError.value = false
}

const changeImage = (offset) => {
  const images = productImages.value
  if (images.length < 2) return

  const currentIndex = images.indexOf(selectedImage.value)
  const nextIndex = (currentIndex + offset + images.length) % images.length
  selectImage(images[nextIndex])
}

const showPreviousImage = () => changeImage(-1)

const showNextImage = () => changeImage(1)

const openImagePreview = () => {
  if (!selectedImage.value) return
  previousBodyOverflow = document.body.style.overflow
  document.body.style.overflow = 'hidden'
  imagePreviewOpen.value = true
}

const closeImagePreview = () => {
  imagePreviewOpen.value = false
  document.body.style.overflow = previousBodyOverflow
}

const getWhatsAppUrl = (product) => {
  const recipient = contactSeller.value
  if (hasSellerContext.value && !recipient) return ''

  const details = [
    `Hola, quisiera consultar por ${product.nombre}.`,
    `Precio CUP: ${product.precioCUP || 'No disponible'}`,
    `Enlace: ${getProductUrl(product)}`
  ].filter(Boolean).join('\n')
  return buildWhatsAppUrl(recipient?.num_telefono, details)
}

const getProductUrl = (product) => {
  const productUrl = new URL('/producto', `${siteUrl}/`)
  if (product.id !== null && product.id !== undefined) {
    productUrl.searchParams.set('id', String(product.id))
  }
  if (hasSellerContext.value) {
    productUrl.searchParams.set('vendedor', String(route.query.vendedor))
  }
  return productUrl.toString()
}

const shareProduct = async () => {
  if (!producto.value) return
  const productUrl = new URL('/producto', window.location.origin)
  productUrl.searchParams.set('id', String(producto.value.id))
  if (typeof route.query.vendedor === 'string') {
    productUrl.searchParams.set('vendedor', route.query.vendedor)
  }
  const shareData = {
    title: producto.value.nombre,
    text: [
      `Mira este producto: ${producto.value.nombre}`,
      producto.value.precioUSD,
      producto.value.precioCUP
    ].filter(Boolean).join('\n'),
    url: productUrl.toString()
  }

  try {
    if (navigator.share) {
      await navigator.share(shareData)
      shareStatus.value = `Producto compartido: ${producto.value.nombre}`
    } else {
      if (!navigator.clipboard?.writeText) {
        throw new Error('El navegador no permite compartir ni copiar enlaces.')
      }
      await navigator.clipboard.writeText(`${shareData.text}\n${shareData.url}`)
      shareStatus.value = `Enlace copiado: ${producto.value.nombre}`
    }
  } catch (error) {
    if (error?.name === 'AbortError') return
    console.error('Error compartiendo el producto:', error)
    shareStatus.value = 'No se pudo compartir el producto.'
  }
}

watch(() => route.query.id, loadProduct)

onUnmounted(() => {
  document.body.style.overflow = previousBodyOverflow
})
</script>
