<template>
  <Teleport to="body">
    <div
      class="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-3 backdrop-blur-sm md:p-6"
      role="presentation"
      tabindex="-1"
      @click.self="close"
      @keydown.esc.prevent="close"
    >
      <section
        class="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-gray-700 bg-gray-900 shadow-2xl"
        role="dialog"
        aria-modal="true"
        aria-labelledby="presentation-images-title"
      >
        <header class="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-gray-800 bg-gray-900 p-5 md:p-6">
          <div>
            <h2 id="presentation-images-title" class="text-xl font-bold text-white md:text-2xl">
              Imágenes de presentación
            </h2>
            <p class="mt-1 text-sm text-gray-400">
              Agrega las imágenes que quieres mostrar y ordénalas antes de guardar.
            </p>
          </div>
          <button
            type="button"
            class="rounded-lg p-2 text-gray-400 hover:bg-gray-800 hover:text-white disabled:opacity-50"
            aria-label="Cerrar"
            :disabled="saving || processingImages"
            @click="close"
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18 18 6M6 6l12 12" />
            </svg>
          </button>
        </header>

        <form class="space-y-5 p-5 md:p-6" @submit.prevent="saveImages">
          <p class="text-sm text-gray-400">
            Al guardar, se reemplazará la lista actual. Las imágenes se comprimen en el navegador antes de enviarse.
          </p>

          <div
            v-if="errorMsg"
            class="rounded-xl border border-red-500/50 bg-red-500/10 p-3 text-sm text-red-300"
            role="alert"
          >
            {{ errorMsg }}
            <button
              v-if="loadError"
              type="button"
              class="ml-2 underline hover:text-white"
              :disabled="loadingImages || saving || processingImages"
              @click="loadImages"
            >
              Reintentar carga
            </button>
          </div>
          <div class="flex flex-wrap items-center justify-between gap-3">
            <p class="text-sm font-medium text-gray-300">
              {{ images.length }} {{ images.length === 1 ? 'imagen' : 'imágenes' }}
            </p>
            <label
              class="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-gray-800 px-4 py-2 text-sm font-semibold text-white hover:bg-gray-700"
              :class="{ 'pointer-events-none opacity-50': saving || processingImages || loadingImages || loadError }"
            >
              Agregar imágenes
              <input
                type="file"
                accept="image/*"
                multiple
                class="sr-only"
                :disabled="saving || processingImages || loadingImages || loadError"
                @change="handleImagesSelected"
              />
            </label>
          </div>

          <p v-if="loadingImages" class="text-sm text-green-300" role="status">
            Cargando imágenes guardadas...
          </p>
          <div v-else-if="images.length" class="space-y-3">
            <article
              v-for="(image, index) in images"
              :key="image.id"
              class="flex items-center gap-3 rounded-xl border border-gray-800 bg-gray-950 p-3"
            >
              <span class="w-7 shrink-0 text-center text-sm font-semibold text-gray-400">
                {{ index + 1 }}
              </span>
              <img
                :src="image.base64 || image.url"
                :alt="image.name"
                class="h-16 w-20 shrink-0 rounded-lg bg-gray-800 object-cover"
              />
              <p class="min-w-0 flex-1 truncate text-sm text-gray-200" :title="image.name">
                {{ image.name }}
              </p>
              <div class="flex shrink-0 items-center gap-1">
                <button
                  type="button"
                  class="rounded-lg p-2 text-gray-300 hover:bg-gray-800 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
                  :aria-label="`Mover ${image.name} hacia arriba`"
                  :disabled="saving || processingImages || loadingImages || index === 0"
                  @click="moveImage(index, -1)"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m5 15 7-7 7 7" />
                  </svg>
                </button>
                <button
                  type="button"
                  class="rounded-lg p-2 text-gray-300 hover:bg-gray-800 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
                  :aria-label="`Mover ${image.name} hacia abajo`"
                  :disabled="saving || processingImages || loadingImages || index === images.length - 1"
                  @click="moveImage(index, 1)"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m19 9-7 7-7-7" />
                  </svg>
                </button>
                <button
                  type="button"
                  class="rounded-lg p-2 text-gray-400 hover:bg-red-500/10 hover:text-red-300 disabled:opacity-50"
                  :aria-label="`Quitar ${image.name}`"
                  :disabled="saving || processingImages || loadingImages"
                  @click="removeImage(index)"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18 18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </article>
          </div>
          <p v-else-if="!loadingImages && !loadError" class="rounded-xl border border-dashed border-gray-700 p-6 text-center text-sm text-gray-500">
            Aún no has agregado imágenes.
          </p>

          <p v-if="processingImages" class="text-sm text-green-300" role="status">
            Comprimiendo imágenes...
          </p>

          <footer class="flex flex-wrap justify-end gap-3 border-t border-gray-800 pt-5">
            <button
              type="button"
              class="rounded-xl bg-gray-800 px-5 py-3 font-semibold text-white hover:bg-gray-700 disabled:opacity-50"
              :disabled="saving || processingImages || loadingImages"
              @click="close"
            >
              Cancelar
            </button>
            <button
              type="submit"
              class="rounded-xl bg-green-500 px-5 py-3 font-bold text-gray-950 hover:bg-green-400 disabled:cursor-not-allowed disabled:opacity-50"
              :disabled="saving || processingImages || loadingImages || Boolean(loadError)"
            >
              {{ saving ? 'Guardando...' : 'Guardar orden' }}
            </button>
          </footer>
        </form>
      </section>
    </div>
  </Teleport>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { compressImage } from '~/utils/compress-image'

const props = defineProps({
  apiBaseUrl: {
    type: String,
    required: true
  },
  token: {
    type: String,
    required: true
  }
})

const emit = defineEmits(['close', 'auth-error'])

const images = ref([])
const loadingImages = ref(true)
const processingImages = ref(false)
const saving = ref(false)
const errorMsg = ref('')
const loadError = ref(false)

const close = () => {
  if (!saving.value && !processingImages.value) emit('close')
}

const loadImages = async () => {
  loadingImages.value = true
  loadError.value = false
  errorMsg.value = ''
  try {
    const response = await $fetch(`${props.apiBaseUrl}/config/images-presentation`)
    if (!Array.isArray(response?.images) || !response.images.every((url) => typeof url === 'string' && url.trim())) {
      throw new Error('La respuesta de imágenes de presentación no tiene el formato esperado.')
    }
    images.value = response.images.map((url, index) => ({
      id: `saved-${index}-${url}`,
      name: `Imagen guardada ${index + 1}`,
      url,
      base64: ''
    }))
  } catch (error) {
    const status = error?.status || error?.statusCode || error?.response?.status || error?.data?.statusCode
    if (status === 401) {
      emit('auth-error', error)
    } else {
      console.error('Error cargando imágenes de presentación:', error)
      errorMsg.value =
        error?.data?.message ||
        error?.message ||
        'No se pudieron cargar las imágenes de presentación.'
    }
    loadError.value = true
  } finally {
    loadingImages.value = false
  }
}

const handleImagesSelected = async (event) => {
  const files = Array.from(event.target.files || [])
  event.target.value = ''
  if (!files.length) return

  errorMsg.value = ''
  processingImages.value = true
  try {
    const additions = await Promise.all(files.map(async (file) => ({
      id: `${file.name}-${file.lastModified}-${Math.random()}`,
      name: file.name,
      base64: await compressImage(file)
    })))
    images.value = [...images.value, ...additions]
  } catch (error) {
    errorMsg.value = error.message || 'No se pudieron procesar las imágenes seleccionadas.'
  } finally {
    processingImages.value = false
  }
}

const moveImage = (index, offset) => {
  const targetIndex = index + offset
  if (targetIndex < 0 || targetIndex >= images.value.length) return
  const reordered = [...images.value]
  const [image] = reordered.splice(index, 1)
  reordered.splice(targetIndex, 0, image)
  images.value = reordered
}

const removeImage = (index) => {
  images.value = images.value.filter((_, imageIndex) => imageIndex !== index)
}

const saveImages = async () => {
  if (saving.value || processingImages.value || loadingImages.value || loadError.value) return
  saving.value = true
  errorMsg.value = ''
  try {
    const imagesAsBase64 = await Promise.all(images.value.map(async (image) => {
      if (image.base64) return image.base64

      let response
      try {
        response = await fetch(image.url)
      } catch (error) {
        throw new Error(`No se pudo recuperar ${image.name}: ${error.message || 'error de conexión'}`)
      }
      if (!response.ok) {
        throw new Error(`No se pudo recuperar ${image.name} (HTTP ${response.status}).`)
      }

      const blob = await response.blob()
      if (!blob.type.startsWith('image/')) {
        throw new Error(`${image.name} no devolvió un archivo de imagen válido.`)
      }
      const reader = new FileReader()
      return new Promise((resolve, reject) => {
        reader.onload = () => resolve(reader.result)
        reader.onerror = () => reject(new Error(`No se pudo leer ${image.name}.`))
        reader.readAsDataURL(blob)
      })
    }))

    await $fetch(`${props.apiBaseUrl}/config/images-presentation`, {
      method: 'PUT',
      headers: { Authorization: `Bearer ${props.token}` },
      body: { images: imagesAsBase64 }
    })
    emit('close')
  } catch (error) {
    const status = error?.status || error?.statusCode || error?.response?.status || error?.data?.statusCode
    if (status === 401) {
      emit('auth-error', error)
    } else {
      console.error('Error guardando imágenes de presentación:', error)
      errorMsg.value =
        error?.data?.message ||
        error?.message ||
        'No se pudieron guardar las imágenes de presentación.'
    }
  } finally {
    saving.value = false
  }
}

onMounted(loadImages)
</script>
