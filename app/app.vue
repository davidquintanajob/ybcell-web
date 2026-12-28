<!-- app/app.vue -->
<template>
  <div class="min-h-screen bg-gray-950 text-gray-100 font-sans flex flex-col">
    <!-- Navbar -->
    <header class="sticky top-0 z-50 bg-gray-950/80 backdrop-blur-md border-b border-gray-800 shadow-lg shadow-green-500/5">
      <div class="container mx-auto px-4 py-4 flex justify-between items-center relative">
        <div v-if="isSellerLink" class="flex items-center gap-3">
          <img
            src="/logo.jpeg"
            alt="YBcell Logo"
            class="w-10 h-10 md:w-12 md:h-12 rounded-full border-2 border-green-500/50 object-cover"
          />
          <span class="text-xl md:text-2xl font-bold tracking-wider bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent">
            YBcell
          </span>
        </div>
        <div v-else class="flex items-center gap-2 sm:gap-3">
          <NuxtLink to="/" class="flex items-center gap-3 group" @click="menuAbierto = false">
            <img 
              src="/logo.jpeg" 
              alt="YBcell Logo" 
              class="w-10 h-10 md:w-12 md:h-12 rounded-full border-2 border-green-500/50 group-hover:border-green-400 transition-colors object-cover"
            />
            <span class="text-xl md:text-2xl font-bold tracking-wider bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent">
              YBcell
            </span>
          </NuxtLink>
          <NuxtLink
            to="/#catalogo"
            class="inline-flex shrink-0 items-center gap-1 rounded-lg bg-green-500 px-2.5 py-2 text-xs font-semibold text-gray-950 transition-colors hover:bg-green-400 lg:hidden"
            @click="menuAbierto = false"
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2-2v-2z" />
            </svg>
            Catálogo
          </NuxtLink>
        </div>

        <!-- Navegación Desktop -->
        <nav class="hidden lg:flex gap-6 xl:gap-8 items-center">
          <NuxtLink :to="sellerCatalogUrl" class="flex items-center gap-2 hover:text-green-400 transition-colors font-medium text-sm xl:text-base group">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-gray-500 group-hover:text-green-400 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
            </svg>
            Catálogo
          </NuxtLink>
          
          <NuxtLink v-if="!isSellerLink" to="/servicios" class="flex items-center gap-2 hover:text-blue-400 transition-colors font-medium text-sm xl:text-base group">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-gray-500 group-hover:text-blue-400 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            Servicios
          </NuxtLink>

          <NuxtLink v-if="!isSellerLink" to="/quienes-somos" class="flex items-center gap-2 hover:text-purple-400 transition-colors font-medium text-sm xl:text-base group">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-gray-500 group-hover:text-purple-400 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
            Quiénes Somos
          </NuxtLink>

          <NuxtLink v-if="!isSellerLink" to="/ubicacion" class="flex items-center gap-2 hover:text-green-400 transition-colors font-medium text-sm xl:text-base group">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-gray-500 group-hover:text-green-400 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            Ubicación
          </NuxtLink>

          <button
            type="button"
            class="inline-flex items-center gap-2 rounded-full border border-gray-700 bg-gray-900 px-3 py-2 text-sm font-medium text-gray-300 transition-colors hover:border-green-500 hover:text-green-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500"
            :aria-label="modoClaro ? 'Cambiar a modo oscuro' : 'Cambiar a modo claro'"
            @click="toggleTheme"
          >
            <svg v-if="modoClaro" xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.804a6 6 0 0 0 8.268 8.268c.344-.215.826-.003.803.4Z" />
            </svg>
            <svg v-else xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <circle cx="12" cy="12" r="4" stroke-width="2" />
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
            </svg>
            <span>{{ modoClaro ? 'Modo oscuro' : 'Modo claro' }}</span>
          </button>
        </nav>

        <div class="lg:hidden flex items-center gap-2">
          <button
            type="button"
            class="rounded-full border border-gray-700 bg-gray-900 p-2 text-gray-300 transition-colors hover:border-green-500 hover:text-green-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500"
            :aria-label="modoClaro ? 'Cambiar a modo oscuro' : 'Cambiar a modo claro'"
            @click="toggleTheme"
          >
            <svg v-if="modoClaro" xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.804a6 6 0 0 0 8.268 8.268c.344-.215.826-.003.803.4Z" />
            </svg>
            <svg v-else xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <circle cx="12" cy="12" r="4" stroke-width="2" />
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
            </svg>
          </button>

          <NuxtLink
            v-if="isSellerLink"
            :to="sellerCatalogUrl"
            class="rounded-lg px-3 py-2 text-sm font-semibold text-green-300 hover:bg-gray-800"
          >
            Catálogo
          </NuxtLink>

          <button
            v-if="!isSellerLink"
            type="button"
            :aria-label="menuAbierto ? 'Cerrar menú' : 'Abrir menú'"
            :aria-expanded="menuAbierto"
            class="p-2 text-gray-300 transition-colors hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500"
            @click="menuAbierto = !menuAbierto"
          >
            <svg v-if="!menuAbierto" xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
            <svg v-else xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <!-- Menú Móvil Desplegable -->
        <div v-if="menuAbierto && !isSellerLink" class="absolute top-full left-0 right-0 bg-gray-900 border-b border-gray-800 shadow-xl lg:hidden flex flex-col py-4 px-6 gap-4 z-50">
          <NuxtLink to="/" @click="menuAbierto = false" class="flex items-center gap-3 text-gray-300 hover:text-green-400 font-medium p-2 rounded-lg hover:bg-gray-800 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" /></svg>
            Catálogo
          </NuxtLink>
          <NuxtLink to="/servicios" @click="menuAbierto = false" class="flex items-center gap-3 text-gray-300 hover:text-blue-400 font-medium p-2 rounded-lg hover:bg-gray-800 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
            Servicios
          </NuxtLink>
          <NuxtLink to="/quienes-somos" @click="menuAbierto = false" class="flex items-center gap-3 text-gray-300 hover:text-purple-400 font-medium p-2 rounded-lg hover:bg-gray-800 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
            Quiénes Somos
          </NuxtLink>
          <NuxtLink to="/ubicacion" @click="menuAbierto = false" class="flex items-center gap-3 text-gray-300 hover:text-green-400 font-medium p-2 rounded-lg hover:bg-gray-800 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
            Ubicación
          </NuxtLink>
        </div>
      </div>
    </header>

    <main class="flex-grow">
      <NuxtPage />
    </main>

    <!-- Footer Mejorado -->
    <footer class="bg-gray-900 border-t border-gray-800 py-8 mt-12">
      <div class="container mx-auto px-4 text-center md:text-left md:flex md:justify-between items-center">
        <div class="mb-4 md:mb-0">
          <p class="text-gray-400 text-sm">© 2024 YBcell - Expertos en tecnología.</p>
          <p class="text-gray-500 text-xs mt-1">Mostrando información de productos. No ventas online.</p>
        </div>
        
        <!-- Iconos Sociales -->
        <div class="flex justify-center gap-6 text-gray-400">      
          <a
            v-if="!isSellerLink || sellerContext?.num_telefono"
            :href="sellerContext?.num_telefono ? getSellerWhatsAppUrl(sellerContext.num_telefono) : '#'"
            target="_blank"
            rel="noopener noreferrer"
            class="flex items-center gap-2 hover:text-green-500 transition-colors group"
          >
            <div class="p-2 bg-gray-800 rounded-full group-hover:bg-green-500/20 transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
              </svg>
            </div>
            <span class="hidden md:inline font-medium">WhatsApp</span>
          </a>

        </div>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { computed, onMounted, ref, watch } from 'vue'
import { isOfficialSeller } from '~/utils/seller-category'
import { buildWhatsAppUrl } from '~/utils/whatsapp'

const menuAbierto = ref(false)
const modoClaro = ref(false)
const themeStorageKey = 'ybcell-theme'
const route = useRoute()
const config = useRuntimeConfig()
const sellerContext = useState('sellerContext', () => null)
const sellerContextLoading = useState('sellerContextLoading', () => false)
const sellerCategories = useState('sellerCategories', () => [])
const officialSellers = useState('officialSellers', () => [])
const sellerCode = computed(() => {
  const routeCode = route.params.seller || route.query.vendedor
  return Array.isArray(routeCode) ? routeCode[0] || '' : String(routeCode || '')
})
const isSellerLink = computed(() => Boolean(sellerCode.value))
const sellerCatalogUrl = computed(() => (
  sellerCode.value ? `/${encodeURIComponent(sellerCode.value)}` : '/'
))

const getSellerWhatsAppUrl = (phone) => buildWhatsAppUrl(phone, `Hola, quisiera contactar con ${sellerContext.value?.nombre || 'este vendedor'}.`)

const loadSellerContext = async (code) => {
  sellerContext.value = null
  sellerCategories.value = []
  officialSellers.value = []
  if (!code) {
    sellerContextLoading.value = false
    return
  }
  sellerContextLoading.value = true

  try {
    const apiBaseUrl = config.public.apiBaseUrl.replace(/\/+$/, '')
    const params = new URLSearchParams({ url: code, limit: '1', page: '1' })
    const response = await $fetch(`${apiBaseUrl}/vendedores?${params.toString()}`)
    const sellers = Array.isArray(response) ? response : response?.data
    if (!Array.isArray(sellers)) {
      throw new Error('La respuesta del vendedor no tiene el formato esperado.')
    }

    const seller = sellers.find((item) => String(item.url || '') === code)
    if (!seller) {
      console.error(`No se encontró el vendedor correspondiente al enlace "${code}".`)
      return
    }
    if (sellerCode.value !== code) return
    sellerContext.value = {
      nombre: seller.nombre || '',
      num_telefono: seller.num_telefono || '',
      url: seller.url,
      categorias: Array.isArray(seller.categorias) ? seller.categorias : []
    }

    const [categoriesResult, sellersResult] = await Promise.allSettled([
      $fetch(`${apiBaseUrl}/categorias`),
      $fetch(`${apiBaseUrl}/vendedores?${new URLSearchParams({
        is_oficial: 'true',
        limit: '1000',
        page: '1'
      }).toString()}`)
    ])

    if (sellerCode.value !== code) return

    if (categoriesResult.status === 'fulfilled') {
      const categories = Array.isArray(categoriesResult.value)
        ? categoriesResult.value
        : categoriesResult.value?.data
      if (Array.isArray(categories)) {
        sellerCategories.value = categories
      } else {
        console.error('La respuesta de categorías para vendedores no tiene el formato esperado.')
      }
    } else {
      console.error('Error cargando categorías para determinar el vendedor por producto:', categoriesResult.reason)
    }

    if (sellersResult.status === 'fulfilled') {
      const sellers = Array.isArray(sellersResult.value)
        ? sellersResult.value
        : sellersResult.value?.data
      if (Array.isArray(sellers)) {
        officialSellers.value = sellers.filter((item) => (
          isOfficialSeller(item) && String(item.num_telefono || '').trim()
        ))
      } else {
        console.error('La respuesta de vendedores oficiales no tiene el formato esperado.')
      }
    } else {
      console.error('Error cargando vendedores oficiales para el contacto alternativo:', sellersResult.reason)
    }
  } catch (error) {
    console.error('Error cargando el vendedor del enlace:', error)
  } finally {
    if (sellerCode.value === code) sellerContextLoading.value = false
  }
}

const applyTheme = (isLight) => {
  const theme = isLight ? 'light' : 'dark'
  document.documentElement.dataset.theme = theme
  document.documentElement.style.colorScheme = theme
}

const toggleTheme = () => {
  modoClaro.value = !modoClaro.value
  applyTheme(modoClaro.value)
  localStorage.setItem(themeStorageKey, modoClaro.value ? 'light' : 'dark')
}

watch(sellerCode, (code) => {
  if (import.meta.client) loadSellerContext(code)
}, { immediate: true })

onMounted(() => {
  modoClaro.value = localStorage.getItem(themeStorageKey) === 'light'
  applyTheme(modoClaro.value)
})
</script>