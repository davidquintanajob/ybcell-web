<!-- pages/ubicacion.vue -->
<template>
  <div class="container mx-auto px-4 py-16">
    <div class="text-center mb-16 relative">
      <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-blue-500/20 blur-[100px] rounded-full"></div>
      <h1 class="text-4xl md:text-5xl font-extrabold mb-4 relative z-10 text-white">
        ¿Dónde <span class="text-blue-400">estamos</span>?
      </h1>
      <p class="text-gray-400 text-lg max-w-2xl mx-auto relative z-10">
        Visítanos en nuestra tienda física para ver los equipos en persona y recibir asesoría personalizada.
      </p>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
      <!-- Información de contacto -->
      <div class="space-y-8">
        <div class="bg-gray-900 border border-gray-800 rounded-2xl p-8 hover:border-green-500/30 transition-colors">
          <div class="flex items-start gap-4">
            <div class="bg-green-500/10 p-3 rounded-xl text-green-400">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <div>
              <h3 class="text-xl font-bold text-white mb-2">Dirección</h3>
              <p class="text-gray-400">Cuba, Municipio Sancti Spíritus, Ciudad de Sancti Spíritus, Agramonte 1 / Manuelico Díaz y Llano</p>
            </div>
          </div>
        </div>

        <div class="bg-gray-900 border border-gray-800 rounded-2xl p-8 hover:border-blue-500/30 transition-colors">
          <div class="flex items-start gap-4">
            <div class="bg-blue-500/10 p-3 rounded-xl text-blue-400">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <h3 class="text-xl font-bold text-white mb-2">Horario</h3>
              <p class="text-gray-400">Lunes a Sábado: 8:00 AM - 6:00 PM<br>Domingo: 8:00 AM - 12:00 PM</p>
            </div>
          </div>
        </div>

        <div class="bg-gray-900 border border-gray-800 rounded-2xl p-8 hover:border-purple-500/30 transition-colors">
          <div class="flex items-start gap-4">
            <div class="bg-purple-500/10 p-3 rounded-xl text-purple-400">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
            </div>
            <div>
              <h3 class="text-xl font-bold text-white mb-2">Contacto</h3>
              <p v-if="loadingOfficialSeller" class="text-gray-400" role="status">Cargando contacto...</p>
              <div v-else-if="officialSeller" class="flex flex-wrap items-center gap-3">
                <p class="text-gray-400">Teléfono: {{ officialSeller.num_telefono }}</p>
                <a
                  :href="officialSellerWhatsAppUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-green-500/10 px-3 py-1.5 text-sm font-semibold text-green-300 transition-colors hover:bg-green-500/20 hover:text-green-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500"
                  aria-label="Contactar por WhatsApp"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
                  </svg>
                  WhatsApp
                </a>
              </div>
              <p v-else class="text-sm text-gray-400" role="status">
                {{ officialSellerError || 'No hay vendedores oficiales disponibles.' }}
              </p>
            </div>
          </div>
        </div>
      </div>

      <!-- Mapa Simulado / Imagen -->
      <div class="bg-gray-900 border border-gray-800 rounded-2xl p-2 h-full min-h-[400px] flex items-center justify-center relative overflow-hidden group">
        <!-- Efecto de mapa simulado -->
        <div class="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=1000&auto=format&fit=crop')] bg-cover bg-center opacity-30 group-hover:opacity-40 transition-opacity"></div>
        <div class="absolute inset-0 bg-gradient-to-t from-gray-950 to-transparent"></div>
        
        <div class="relative z-10 text-center">
          <div class="bg-green-500 text-gray-950 p-4 rounded-full inline-block mb-4 animate-bounce shadow-[0_0_20px_rgba(74,222,128,0.5)]">
             <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
          </div>
          <h3 class="text-2xl font-bold text-white mb-2">¡Ven a visitarnos!</h3>
          <p class="text-gray-300">Estamos listos para atenderte.</p>
          <a href="https://maps.app.goo.gl/FSz5H1a9a11LXrYv9?g_st=aw" target="_blank" rel="noopener noreferrer" class="inline-block mt-6 bg-white text-gray-900 font-bold py-3 px-8 rounded-full hover:bg-gray-200 transition-colors">
            Abrir en Google Maps
          </a>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import { isOfficialSeller } from '~/utils/seller-category'
import { buildWhatsAppUrl } from '~/utils/whatsapp'

usePageSeo({
  title: 'Ubicación y horario de YBcell en Sancti Spíritus',
  description: 'Encuentra la tienda YBcell en Sancti Spíritus, consulta nuestro horario de atención y contáctanos por WhatsApp.',
  structuredData: ({ siteUrl: baseUrl, logoUrl: storeLogoUrl }) => [{
    '@context': 'https://schema.org',
    '@type': 'Store',
    '@id': `${baseUrl}/#store`,
    name: 'YBcell',
    url: `${baseUrl}/ubicacion`,
    image: storeLogoUrl,
    logo: storeLogoUrl,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Agramonte 1 / Manuelico Díaz y Llano',
      addressLocality: 'Sancti Spíritus',
      addressRegion: 'Sancti Spíritus',
      addressCountry: 'CU'
    },
    openingHoursSpecification: [{
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: [
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday'
      ],
      opens: '09:00',
      closes: '17:00'
    }]
  }]
})

const config = useRuntimeConfig()
const officialSeller = ref(null)
const loadingOfficialSeller = ref(true)
const officialSellerError = ref('')

const officialSellerWhatsAppUrl = computed(() => (
  officialSeller.value
    ? buildWhatsAppUrl(
        officialSeller.value.num_telefono,
        `Hola, quisiera contactar con ${officialSeller.value.nombre || 'YBcell'}.`
      )
    : ''
))

const loadOfficialSeller = async () => {
  const apiBaseUrl = config.public.apiBaseUrl.replace(/\/+$/, '')
  const params = new URLSearchParams({
    is_oficial: 'true',
    limit: '1000',
    page: '1'
  })

  try {
    const response = await $fetch(`${apiBaseUrl}/vendedores?${params.toString()}`)
    const sellers = Array.isArray(response) ? response : response?.data
    if (!Array.isArray(sellers)) {
      throw new Error('La respuesta de vendedores oficiales no tiene el formato esperado.')
    }

    const candidates = sellers.filter((seller) => (
      isOfficialSeller(seller) && String(seller.num_telefono || '').trim()
    ))
    if (candidates.length) {
      officialSeller.value = candidates[Math.floor(Math.random() * candidates.length)]
    }
  } catch (error) {
    console.error('Error cargando el contacto oficial:', error)
    officialSellerError.value =
      error?.data?.message ||
      error?.message ||
      'No se pudo cargar el contacto.'
  } finally {
    loadingOfficialSeller.value = false
  }
}

onMounted(loadOfficialSeller)
</script>