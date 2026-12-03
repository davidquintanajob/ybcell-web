<template>
  <Teleport to="body">
    <div
      class="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-3 md:p-6"
      role="presentation"
      @keydown.esc="close"
    >
      <section
        class="w-full max-w-5xl max-h-[92vh] overflow-y-auto bg-gray-900 border border-gray-700 rounded-2xl shadow-2xl"
        role="dialog"
        aria-modal="true"
        aria-labelledby="edit-product-title"
      >
        <header class="sticky top-0 z-10 flex items-start justify-between gap-4 bg-gray-900 border-b border-gray-800 p-5 md:p-6">
          <div>
            <h2 id="edit-product-title" class="text-xl md:text-2xl font-bold text-white">
              Editar producto
            </h2>
            <p class="mt-1 text-sm text-gray-400">{{ product.nombre }}</p>
          </div>
          <button
            type="button"
            class="rounded-lg p-2 text-gray-400 hover:bg-gray-800 hover:text-white disabled:opacity-50"
            aria-label="Cerrar"
            :disabled="saving || processingImages"
            @click="close"
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18 18 6M6 6l12 12" />
            </svg>
          </button>
        </header>

        <form class="space-y-7 p-5 md:p-6" @submit.prevent="saveProduct">
          <div
            v-if="errorMsg"
            class="rounded-xl border border-red-500/50 bg-red-500/10 p-3 text-sm text-red-300"
            role="alert"
          >
            {{ errorMsg }}
          </div>

          <section class="space-y-3">
            <div>
              <h3 class="font-semibold text-white">Descripción</h3>
              <p class="mt-1 text-xs text-gray-500">
                Edita el contenido y aplica formato con las herramientas del editor.
              </p>
            </div>

            <div class="flex flex-wrap gap-2">
              <button
                type="button"
                class="rounded-lg border border-gray-700 bg-gray-800 px-3 py-2 text-sm font-semibold text-gray-200 hover:border-green-500"
                aria-label="Negrita"
                title="Negrita (Ctrl+B)"
                :disabled="!editor || saving"
                @mousedown.prevent
                @click="toggleBold"
              >
                B
              </button>
              <button
                type="button"
                class="rounded-lg border border-gray-700 bg-gray-800 px-3 py-2 text-sm italic text-gray-200 hover:border-green-500"
                aria-label="Cursiva"
                title="Cursiva (Ctrl+I)"
                :disabled="!editor || saving"
                @mousedown.prevent
                @click="toggleItalic"
              >
                I
              </button>
              <button
                type="button"
                class="rounded-lg border border-gray-700 bg-gray-800 px-3 py-2 text-sm text-gray-200 underline hover:border-green-500"
                aria-label="Subrayado"
                title="Subrayado"
                :disabled="!editor || saving"
                @mousedown.prevent
                @click="toggleUnderline"
              >
                U
              </button>
              <button
                type="button"
                class="rounded-lg border border-gray-700 bg-gray-800 px-3 py-2 text-sm text-gray-200 line-through hover:border-green-500"
                aria-label="Tachado"
                title="Tachado"
                :disabled="!editor || saving"
                @mousedown.prevent
                @click="toggleStrike"
              >
                S
              </button>
              <select
                class="rounded-lg border border-gray-700 bg-gray-800 px-3 py-2 text-sm text-gray-200"
                aria-label="Formato de párrafo o título"
                :disabled="!editor || saving"
                @change="setDescriptionHeading"
              >
                <option value="">Párrafo normal</option>
                <option v-for="level in 6" :key="level" :value="level">
                  Título {{ level }}
                </option>
              </select>
              <button
                type="button"
                class="rounded-lg border border-gray-700 bg-gray-800 px-3 py-2 text-sm text-gray-200 hover:border-green-500"
                aria-label="Lista con viñetas"
                title="Lista con viñetas"
                :disabled="!editor || saving"
                @mousedown.prevent
                @click="toggleBulletList"
              >
                • Lista
              </button>
              <button
                type="button"
                class="rounded-lg border border-gray-700 bg-gray-800 px-3 py-2 text-sm text-gray-200 hover:border-green-500"
                aria-label="Lista numerada"
                title="Lista numerada"
                :disabled="!editor || saving"
                @mousedown.prevent
                @click="toggleOrderedList"
              >
                1. Lista
              </button>
              <button
                type="button"
                class="rounded-lg border border-gray-700 bg-gray-800 px-3 py-2 text-sm text-gray-200 hover:border-green-500"
                aria-label="Cita"
                title="Cita"
                :disabled="!editor || saving"
                @mousedown.prevent
                @click="toggleBlockquote"
              >
                Cita
              </button>
              <button
                type="button"
                class="rounded-lg border border-gray-700 bg-gray-800 px-3 py-2 text-sm text-gray-200 hover:border-green-500"
                aria-label="Agregar enlace"
                title="Agregar enlace"
                :disabled="!editor || saving"
                @mousedown.prevent
                @click="addDescriptionLink"
              >
                Enlace
              </button>
              <button
                type="button"
                class="rounded-lg border border-gray-700 bg-gray-800 px-3 py-2 text-sm text-gray-200 hover:border-green-500"
                aria-label="Quitar enlace"
                title="Quitar enlace"
                :disabled="!editor || saving"
                @mousedown.prevent
                @click="removeDescriptionLink"
              >
                Quitar enlace
              </button>
              <div class="relative">
                <button
                  type="button"
                  class="rounded-lg border border-gray-700 bg-gray-800 px-3 py-2 text-sm text-gray-200 hover:border-green-500"
                  aria-label="Agregar ícono"
                  aria-haspopup="true"
                  :aria-expanded="iconPickerOpen"
                  :disabled="!editor || saving"
                  @mousedown.prevent
                  @click="iconPickerOpen = !iconPickerOpen"
                >
                  Íconos
                </button>
                <div
                  v-if="iconPickerOpen"
                  class="absolute right-0 top-full z-20 mt-2 w-64 rounded-xl border border-gray-700 bg-gray-900 p-3 shadow-xl"
                  role="group"
                  aria-label="Seleccionar un ícono monocromático"
                >
                  <p class="mb-2 text-xs font-medium text-gray-400">
                    Selecciona un ícono
                  </p>
                  <div class="grid grid-cols-5 gap-2">
                    <button
                      v-for="icon in descriptionIcons"
                      :key="icon.name"
                      type="button"
                      class="flex h-10 w-10 items-center justify-center rounded-lg border border-gray-700 text-gray-200 hover:border-green-500 hover:bg-gray-800"
                      :aria-label="`Insertar ${icon.label}`"
                      :title="icon.label"
                      @mousedown.prevent
                      @click="insertDescriptionIcon(icon.name)"
                    >
                      <span v-html="getDescriptionIconSvg(icon.name)"></span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <EditorContent
              v-if="editor"
              :editor="editor"
              class="min-h-40 rounded-xl border border-gray-700 bg-gray-950 p-4 text-sm leading-6 text-gray-200 focus-within:border-green-500 focus-within:ring-1 focus-within:ring-green-500 [&_blockquote]:border-l-2 [&_blockquote]:border-gray-600 [&_blockquote]:pl-4 [&_h1]:my-3 [&_h1]:text-3xl [&_h1]:font-bold [&_h2]:my-3 [&_h2]:text-2xl [&_h2]:font-bold [&_h3]:my-3 [&_h3]:text-xl [&_h3]:font-bold [&_h4]:my-2 [&_h4]:text-lg [&_h4]:font-semibold [&_h5]:my-2 [&_h5]:text-base [&_h5]:font-semibold [&_h6]:my-2 [&_h6]:text-sm [&_h6]:font-semibold [&_ol]:list-decimal [&_ol]:pl-5 [&_p]:my-2 [&_ul]:list-disc [&_ul]:pl-5 [&_a]:text-green-400 [&_a]:underline"
            />
          </section>

          <section class="space-y-3">
            <div>
              <h3 class="font-semibold text-white">Categorías</h3>
              <p class="mt-1 text-xs text-gray-500">Selecciona una o varias categorías para este producto.</p>
            </div>
            <div v-if="categories.length" class="space-y-3">
              <label for="product-category-select" class="sr-only">Agregar categoría al producto</label>
              <select
                id="product-category-select"
                class="w-full rounded-xl border border-gray-700 bg-gray-950 px-4 py-3 text-sm text-white focus:border-green-500 focus:outline-none focus:ring-1 focus:ring-green-500"
                :disabled="saving"
                @change="addCategoryFromSelect"
              >
                <option value="" selected disabled>Selecciona una categoría...</option>
                <option
                  v-for="item in hierarchicalCategories"
                  :key="getCategoryId(item.category)"
                  :value="getCategoryId(item.category)"
                  :disabled="selectedCategoryIds.some((id) => String(id) === String(getCategoryId(item.category)))"
                >
                  {{ item.optionLabel }}
                </option>
              </select>
              <div v-if="selectedCategories.length" class="flex flex-wrap gap-2">
                <span
                  v-for="category in selectedCategories"
                  :key="getCategoryId(category)"
                  class="inline-flex items-center gap-2 rounded-full border border-green-500/30 bg-green-500/10 px-3 py-1 text-sm text-green-300"
                >
                  {{ getCategoryLabel(category) }}
                  <button
                    type="button"
                    class="rounded-full text-green-200 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500"
                    :aria-label="`Quitar categoría ${category.nombre}`"
                    :disabled="saving"
                    @click="removeCategory(category)"
                  >
                    <span aria-hidden="true">&times;</span>
                  </button>
                </span>
              </div>
            </div>
            <p v-else class="text-sm text-gray-500">No hay categorías disponibles. Puedes agregarlas desde la sección Categorías.</p>
          </section>

          <section class="space-y-4">
            <div>
              <h3 class="font-semibold text-white">Imagen principal</h3>
              <p class="mt-1 text-xs leading-5 text-amber-300">
                Si no eliges otra, se conservará la imagen principal actual.
              </p>
            </div>
            <div class="grid grid-cols-1 gap-4 md:grid-cols-[12rem_1fr]">
              <div class="flex aspect-square items-center justify-center overflow-hidden rounded-xl border border-gray-800 bg-gray-950">
                <img
                  v-if="mainImagePreview"
                  :src="mainImagePreview"
                  :alt="`Imagen principal de ${product.nombre}`"
                  class="h-full w-full object-contain"
                />
                <span v-else class="text-xs text-gray-500">Sin imagen principal</span>
              </div>
              <div class="space-y-2">
                <p class="text-sm font-medium text-gray-300">Seleccionar imagen principal</p>
                <input
                  id="main-image-file"
                  type="file"
                  accept="image/*"
                  class="peer sr-only"
                  :disabled="processingImages || saving"
                  @change="handleMainImageSelected"
                />
                <label
                  for="main-image-file"
                  class="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-gray-800 px-4 py-2 text-sm font-semibold text-white hover:bg-gray-700 peer-focus-visible:ring-2 peer-focus-visible:ring-green-500"
                  :class="{ 'pointer-events-none opacity-50': processingImages || saving }"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M3 8.25A2.25 2.25 0 0 1 5.25 6h1.386c.31 0 .604-.13.814-.357l.75-.81A2.25 2.25 0 0 1 9.85 4.1h4.3a2.25 2.25 0 0 1 1.65.733l.75.81c.21.227.503.357.813.357h1.387A2.25 2.25 0 0 1 21 8.25v9a2.25 2.25 0 0 1-2.25 2.25H5.25A2.25 2.25 0 0 1 3 17.25v-9Z" />
                    <circle cx="12" cy="12.75" r="3.25" />
                  </svg>
                  Elegir imagen
                </label>
                <p v-if="mainImageBase64" class="text-xs text-green-400">
                  Imagen optimizada y lista para enviar.
                </p>
              </div>
            </div>
          </section>

          <section class="space-y-4">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 class="font-semibold text-white">Imágenes adicionales</h3>
                <p class="mt-1 text-xs text-gray-500">
                  {{ existingGallery.length + selectedImages.length }}/10 imágenes. Para reemplazar una, quita la actual y agrega la nueva.
                </p>
              </div>
              <label class="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-gray-800 px-4 py-2 text-sm font-semibold text-white hover:bg-gray-700" :class="{ 'pointer-events-none opacity-50': processingImages || saving || existingGallery.length + selectedImages.length >= 10 }">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M3 8.25A2.25 2.25 0 0 1 5.25 6h1.386c.31 0 .604-.13.814-.357l.75-.81A2.25 2.25 0 0 1 9.85 4.1h4.3a2.25 2.25 0 0 1 1.65.733l.75.81c.21.227.503.357.813.357h1.387A2.25 2.25 0 0 1 21 8.25v9a2.25 2.25 0 0 1-2.25 2.25H5.25A2.25 2.25 0 0 1 3 17.25v-9Z" />
                  <circle cx="12" cy="12.75" r="3.25" />
                </svg>
                Agregar imágenes
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  class="sr-only"
                  :disabled="processingImages || saving || existingGallery.length + selectedImages.length >= 10"
                  @change="handleGalleryImagesSelected"
                />
              </label>
            </div>

            <div v-if="existingGallery.length" class="space-y-2">
              <p class="text-xs font-medium text-gray-400">Imágenes actuales</p>
              <div class="grid grid-cols-4 gap-2 sm:grid-cols-6 lg:grid-cols-8">
                <div
                  v-for="(image, index) in existingGallery"
                  :key="image.id"
                  class="relative overflow-hidden rounded-xl border border-gray-800 bg-gray-950"
                >
                  <img :src="image.url" :alt="`Imagen guardada ${index + 1}`" class="aspect-square w-full object-cover" />
                  <button
                    type="button"
                    class="absolute right-2 top-2 rounded-full bg-black/80 p-1.5 text-white hover:bg-red-600"
                    :aria-label="`Quitar imagen guardada ${index + 1}`"
                    :disabled="saving || processingImages"
                    @click="removeExistingGalleryImage(index)"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18 18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>

            <div v-if="selectedImages.length" class="grid grid-cols-4 gap-2 sm:grid-cols-6 lg:grid-cols-8">
              <div
                v-for="(image, index) in selectedImages"
                :key="image.id"
                class="relative overflow-hidden rounded-xl border border-green-500/40 bg-gray-950"
              >
                <img :src="image.base64" :alt="image.name" class="aspect-square w-full object-cover" />
                <button
                  type="button"
                  class="absolute right-2 top-2 rounded-full bg-black/80 p-1.5 text-white hover:bg-red-600"
                  :aria-label="`Quitar ${image.name}`"
                  :disabled="saving"
                  @click="removeSelectedImage(index)"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18 18 6M6 6l12 12" />
                  </svg>
                </button>
                <p class="truncate px-2 py-1 text-xs text-gray-400">{{ image.name }}</p>
              </div>
            </div>

            <p v-if="processingImages" class="text-sm text-green-300" role="status">
              Comprimiendo imágenes...
            </p>
          </section>

          <section class="space-y-3">
            <div>
              <div class="flex items-center gap-2">
                <h3 class="font-semibold text-white">Disponibilidad por tienda</h3>
                <button
                  type="button"
                  class="rounded-full text-gray-400 hover:text-green-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500"
                  :aria-expanded="availabilityHelpOpen"
                  aria-controls="availability-state-help"
                  aria-label="Información sobre los estados"
                  @click="availabilityHelpOpen = !availabilityHelpOpen"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M11.25 11.25h1.5v5.25h-1.5zM12 8.25h.008v.008H12V8.25Z" />
                    <circle cx="12" cy="12" r="9" />
                  </svg>
                </button>
              </div>
              <p class="mt-1 text-xs text-gray-500">
                Configura el estado y la oferta de cada tienda asociada al producto.
              </p>
              <p
                v-if="availabilityHelpOpen"
                id="availability-state-help"
                class="mt-2 rounded-lg border border-gray-700 bg-gray-950 p-3 text-xs leading-5 text-gray-300"
                role="note"
              >
                Texto provisional: Disponible indica que hay existencias; Agotado indica que no quedan unidades; No Visible oculta el producto en el catálogo público.
              </p>
            </div>
            <div v-if="storeSettings.length" class="space-y-3">
              <div
                v-for="store in storeSettings"
                :key="store.id_servicio_tienda"
                class="flex flex-col gap-3 rounded-xl border border-gray-800 bg-gray-950 p-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div class="flex items-center gap-4">
                  <div class="min-w-24">
                    <p class="text-xs text-gray-500">Existencia</p>
                    <p class="text-2xl font-extrabold leading-tight text-green-400">
                      {{ formatQuantity(store.cantidad) }}
                    </p>
                  </div>
                  <div>
                    <p class="font-medium text-white">{{ store.nombre }}</p>
                  </div>
                </div>
                <div class="flex flex-wrap items-center gap-4">
                  <div class="relative">
                    <span class="mb-1 block text-xs text-gray-400">Estado</span>
                    <button
                      type="button"
                      class="flex min-w-40 items-center justify-between gap-3 rounded-lg border border-gray-700 bg-gray-900 px-3 py-2 text-sm text-white hover:border-green-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500 disabled:opacity-50"
                      role="combobox"
                      :aria-label="`Estado de disponibilidad de ${store.nombre}`"
                      aria-haspopup="listbox"
                      :aria-expanded="store.estadoDropdownOpen"
                      :aria-controls="`availability-states-${store.id_servicio_tienda}`"
                      :disabled="saving"
                      @click="store.estadoDropdownOpen = !store.estadoDropdownOpen"
                      @keydown.esc.stop="store.estadoDropdownOpen = false"
                    >
                      <span class="flex items-center gap-2">
                        <EstadoDisponibilidadIcono :state="store.estado" class="h-5 w-5" />
                        {{ store.estado }}
                      </span>
                      <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true">
                        <path stroke-linecap="round" stroke-linejoin="round" d="m19 9-7 7-7-7" />
                      </svg>
                    </button>
                    <div
                      v-if="store.estadoDropdownOpen"
                      :id="`availability-states-${store.id_servicio_tienda}`"
                      class="absolute right-0 top-full z-20 mt-1 w-full overflow-hidden rounded-lg border border-gray-700 bg-gray-900 shadow-xl"
                      role="listbox"
                      aria-label="Estados de disponibilidad"
                    >
                      <button
                        v-for="state in availabilityStates"
                        :key="state.value"
                        type="button"
                        class="flex w-full items-center gap-2 px-3 py-2 text-left text-sm text-gray-200 hover:bg-gray-800 focus:bg-gray-800 focus:outline-none"
                        role="option"
                        :aria-selected="store.estado === state.value"
                        @click="setStoreState(store, state.value)"
                      >
                        <EstadoDisponibilidadIcono :state="state.value" class="h-5 w-5" />
                        {{ state.label }}
                      </button>
                    </div>
                  </div>
                  <label class="flex items-center gap-2 text-sm text-gray-300">
                    <input
                      v-model="store.en_oferta"
                      type="checkbox"
                      class="h-4 w-4 accent-green-500"
                      :disabled="saving"
                    />
                    En oferta
                  </label>
                </div>
              </div>
            </div>
            <p v-else class="text-sm text-gray-500">Este producto no tiene tiendas asociadas.</p>
          </section>

          <footer class="flex flex-col-reverse gap-3 border-t border-gray-800 pt-5 sm:flex-row sm:justify-end">
            <button
              type="button"
              class="rounded-xl bg-gray-800 px-5 py-3 font-semibold text-white hover:bg-gray-700 disabled:opacity-50"
              :disabled="saving || processingImages"
              @click="close"
            >
              Cancelar
            </button>
            <button
              type="submit"
              class="rounded-xl bg-green-500 px-5 py-3 font-bold text-gray-950 hover:bg-green-400 disabled:cursor-not-allowed disabled:opacity-50"
              :disabled="saving || processingImages || !editor"
            >
              {{ saving ? 'Guardando...' : 'Guardar cambios' }}
            </button>
          </footer>
        </form>
      </section>
    </div>
  </Teleport>
</template>

<script setup>
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import { mergeAttributes, Node } from '@tiptap/core'
import { EditorContent, useEditor, VueNodeViewRenderer } from '@tiptap/vue-3'
import StarterKit from '@tiptap/starter-kit'
import Link from '@tiptap/extension-link'
import Underline from '@tiptap/extension-underline'
import EditorDescripcionIcono from '~/components/administrator/EditorDescripcionIcono.vue'
import EstadoDisponibilidadIcono from '~/components/administrator/EstadoDisponibilidadIcono.vue'
import {
  renderProductDescription,
  sanitizeProductDescription
} from '~/utils/product-description'
import {
  DESCRIPTION_ICONS,
  getDescriptionIcon,
  getDescriptionIconSvg
} from '~/utils/product-icons'

const props = defineProps({
  product: { type: Object, required: true },
  categories: { type: Array, default: () => [] },
  apiBaseUrl: { type: String, required: true },
  token: { type: String, default: '' }
})

const emit = defineEmits(['close', 'saved', 'auth-error'])

const descriptionIcons = DESCRIPTION_ICONS
const iconPickerOpen = ref(false)
const description = ref('')
const mainImagePreview = ref('')
const mainImageBase64 = ref('')
const existingGallery = ref([])
const selectedImages = ref([])
const selectedCategoryIds = ref([])
const storeSettings = ref([])
const availabilityHelpOpen = ref(false)
const availabilityStates = [
  { value: 'Disponible', label: 'Disponible' },
  { value: 'Agotado', label: 'Agotado' },
  { value: 'No Visible', label: 'No Visible' }
]
const processingImages = ref(false)
const saving = ref(false)
const errorMsg = ref('')
let initialGalleryCount = 0
const ProductIcon = Node.create({
  name: 'productIcon',
  group: 'inline',
  inline: true,
  atom: true,
  addAttributes: () => ({
    name: { default: 'phone' }
  }),
  parseHTML: () => [{
    tag: 'svg[data-product-icon]',
    getAttrs: (element) => {
      const name = element.getAttribute('data-product-icon')
      return getDescriptionIcon(name) ? { name } : false
    }
  }],
  renderHTML: ({ node }) => {
    const icon = getDescriptionIcon(node.attrs.name)
    if (!icon) return ['span', {}, '']

    return [
      'svg',
      mergeAttributes({
        xmlns: 'http://www.w3.org/2000/svg',
        'data-product-icon': icon.name,
        viewBox: '0 0 24 24',
        fill: 'none',
        stroke: 'currentColor',
        'stroke-width': '1.8',
        'stroke-linecap': 'round',
        'stroke-linejoin': 'round',
        class: 'inline-block h-5 w-5 align-text-bottom',
        role: 'img',
        'aria-label': icon.label
      }),
      ...icon.shapes.map(({ tag, attrs }) => [tag, attrs])
    ]
  },
  addNodeView: () => VueNodeViewRenderer(EditorDescripcionIcono)
})
const editor = useEditor({
  extensions: [
    StarterKit.configure({ heading: { levels: [1, 2, 3, 4, 5, 6] } }),
    Underline,
    Link.configure({ openOnClick: false }),
    ProductIcon
  ],
  content: '',
  immediatelyRender: false,
  editorProps: {
    attributes: {
      class: 'min-h-32 outline-none'
    }
  },
  onUpdate: ({ editor: currentEditor }) => {
    description.value = currentEditor.getHTML()
  }
})

const getImageUrl = (imageUrl) => {
  if (!imageUrl) return ''
  return new URL(imageUrl, `${props.apiBaseUrl.replace(/\/+$/, '')}/`).toString()
}

const getCategoryId = (category) => {
  const id = category?.id_categoria ?? category?.id
  if (id === null || id === undefined || id === '') return null
  const numericId = Number(id)
  return Number.isFinite(numericId) ? numericId : id
}

const selectedCategories = computed(() => props.categories.filter((category) => (
  selectedCategoryIds.value.some((id) => String(id) === String(getCategoryId(category)))
)))

const hierarchicalCategories = computed(() => {
  const categoriesById = new Map(props.categories.map((category) => [
    String(getCategoryId(category)),
    category
  ]))
  const visited = new Set()
  const result = []
  const appendCategory = (category, depth) => {
    const id = getCategoryId(category)
    if (id === null || visited.has(String(id))) return
    visited.add(String(id))
    result.push({
      category,
      optionLabel: `${'— '.repeat(depth)}${category.nombre}`
    })
    const children = Array.isArray(category.subcategorias) ? category.subcategorias : []
    children.forEach((child) => {
      const resolvedChild = categoriesById.get(String(getCategoryId(child)))
      if (resolvedChild) appendCategory(resolvedChild, depth + 1)
    })
  }
  props.categories
    .filter((category) => !Array.isArray(category.categorias_padre) || category.categorias_padre.length === 0)
    .forEach((category) => appendCategory(category, 0))
  props.categories.forEach((category) => appendCategory(category, 0))
  return result
})

const getCategoryLabel = (category, visited = new Set()) => {
  const id = getCategoryId(category)
  if (id === null || visited.has(String(id))) return String(category?.nombre || '')
  const nextVisited = new Set(visited).add(String(id))
  const parents = Array.isArray(category?.categorias_padre) ? category.categorias_padre : []
  const parentNames = parents
    .map((parent) => {
      const parentId = getCategoryId(parent)
      const resolvedParent = props.categories.find((item) => (
        parentId !== null && String(getCategoryId(item)) === String(parentId)
      ))
      return resolvedParent ? getCategoryLabel(resolvedParent, nextVisited) : parent?.nombre
    })
    .filter(Boolean)
  return [...new Set([...parentNames, category?.nombre].filter(Boolean))].join(' / ')
}

const addCategoryFromSelect = (event) => {
  const rawId = event.target.value
  event.target.value = ''
  if (rawId === '') return
  const id = Number(rawId)
  if (!Number.isFinite(id)) return
  if (selectedCategoryIds.value.some((selectedId) => String(selectedId) === String(id))) return
  selectedCategoryIds.value = [...selectedCategoryIds.value, id]
}

const removeCategory = (category) => {
  const id = getCategoryId(category)
  selectedCategoryIds.value = selectedCategoryIds.value.filter(
    (selectedId) => String(selectedId) !== String(id)
  )
}

const formatQuantity = (value) => {
  if (value === null || value === undefined || value === '') return '—'
  const quantity = Number(value)
  return Number.isFinite(quantity)
    ? quantity.toLocaleString('es-CU', { maximumFractionDigits: 2 })
    : String(value)
}

const setStoreState = (store, state) => {
  store.estado = state
  store.estadoDropdownOpen = false
}

const loadDescription = () => {
  if (!editor.value) return
  editor.value.commands.setContent(
    renderProductDescription(props.product.local?.descripcion || ''),
    { emitUpdate: false }
  )
  description.value = editor.value.getHTML()
}

watch(editor, (currentEditor) => {
  if (currentEditor) loadDescription()
})

const initializeForm = (product) => {
  if (!product) return

  const local = product.local || {}
  const localAvailability = Array.isArray(local.disponibles_tienda)
    ? local.disponibles_tienda
    : []
  const productStores = Array.isArray(product.tiendas_servicio)
    ? product.tiendas_servicio
    : []
  const productCategories = Array.isArray(product.categorias)
    ? product.categorias
    : Array.isArray(local.categorias)
      ? local.categorias
      : []

  description.value = local.descripcion || ''
  loadDescription()
  mainImagePreview.value = getImageUrl(local.main_image)
  mainImageBase64.value = ''
  selectedImages.value = []
  selectedCategoryIds.value = productCategories
    .map(getCategoryId)
    .filter((id) => id !== null)
  existingGallery.value = (Array.isArray(local.imagenes) ? local.imagenes : [])
    .filter((image) => image?.imagen)
    .map((image, index) => ({
      id: String(image.id_imagen || image.id || image.imagen || index),
      url: getImageUrl(image.imagen)
    }))
  initialGalleryCount = existingGallery.value.length

  const mappedStoreIds = new Set()
  storeSettings.value = productStores.map((storeService) => {
    const id = storeService.id_servicio_tienda
    mappedStoreIds.add(String(id))
    const availability = localAvailability.find(
      (item) => String(item.id_servicio_tienda) === String(id)
    )

    return {
      id_servicio_tienda: id,
      nombre: storeService.tienda?.nombre || `Tienda ${storeService.id_tienda ?? ''}`.trim(),
      cantidad: storeService.cantidad ?? availability?.cantidad ?? null,
      estado: availability?.estado || 'No Visible',
      en_oferta: Boolean(availability?.en_oferta),
      estadoDropdownOpen: false
    }
  })

  for (const availability of localAvailability) {
    if (mappedStoreIds.has(String(availability.id_servicio_tienda))) continue
    storeSettings.value.push({
      id_servicio_tienda: availability.id_servicio_tienda,
      nombre: 'Tienda no encontrada',
      cantidad: availability.cantidad ?? null,
      estado: availability.estado || 'No Visible',
      en_oferta: Boolean(availability.en_oferta),
      estadoDropdownOpen: false
    })
  }
}

watch(() => props.product, initializeForm, { immediate: true })

const close = () => {
  if (!saving.value && !processingImages.value) emit('close')
}

const readBlobAsDataUrl = (blob) => new Promise((resolve, reject) => {
  const reader = new FileReader()
  reader.onload = () => resolve(reader.result)
  reader.onerror = () => reject(new Error('No se pudo leer la imagen seleccionada.'))
  reader.readAsDataURL(blob)
})

const canvasToWebp = (canvas, quality) => new Promise((resolve) => {
  canvas.toBlob(resolve, 'image/webp', quality)
})

const compressImage = async (file) => {
  if (!file.type.startsWith('image/')) {
    throw new Error(`${file.name} no es un archivo de imagen válido.`)
  }

  const bitmap = await createImageBitmap(file)
  const maxDimension = 1600
  const scale = Math.min(1, maxDimension / Math.max(bitmap.width, bitmap.height))
  const canvas = document.createElement('canvas')
  canvas.width = Math.max(1, Math.round(bitmap.width * scale))
  canvas.height = Math.max(1, Math.round(bitmap.height * scale))

  const context = canvas.getContext('2d')
  if (!context) {
    bitmap.close()
    throw new Error('No se pudo preparar la imagen para comprimirla.')
  }

  context.drawImage(bitmap, 0, 0, canvas.width, canvas.height)
  bitmap.close()

  let compressedBlob = await canvasToWebp(canvas, 0.82)
  if (!compressedBlob) {
    throw new Error(`No se pudo comprimir ${file.name}.`)
  }

  if (compressedBlob.size >= file.size) {
    for (const quality of [0.72, 0.62, 0.52]) {
      const candidate = await canvasToWebp(canvas, quality)
      if (candidate && candidate.size < compressedBlob.size) compressedBlob = candidate
      if (compressedBlob.size < file.size) break
    }
  }

  return readBlobAsDataUrl(compressedBlob.size < file.size ? compressedBlob : file)
}

const handleMainImageSelected = async (event) => {
  const file = event.target.files?.[0]
  event.target.value = ''
  if (!file) return

  errorMsg.value = ''
  processingImages.value = true
  try {
    mainImageBase64.value = await compressImage(file)
    mainImagePreview.value = mainImageBase64.value
  } catch (error) {
    errorMsg.value = error.message || 'No se pudo procesar la imagen principal.'
  } finally {
    processingImages.value = false
  }
}

const handleGalleryImagesSelected = async (event) => {
  const files = Array.from(event.target.files || [])
  event.target.value = ''
  if (!files.length) return

  if (existingGallery.value.length + selectedImages.value.length + files.length > 10) {
    errorMsg.value = 'Puedes seleccionar hasta 10 imágenes adicionales.'
    return
  }

  errorMsg.value = ''
  processingImages.value = true
  try {
    const images = await Promise.all(files.map(async (file) => ({
      id: `${file.name}-${file.lastModified}-${Math.random()}`,
      name: file.name,
      base64: await compressImage(file)
    })))
    selectedImages.value = [...selectedImages.value, ...images]
  } catch (error) {
    errorMsg.value = error.message || 'No se pudieron procesar las imágenes seleccionadas.'
  } finally {
    processingImages.value = false
  }
}

const removeSelectedImage = (index) => {
  selectedImages.value = selectedImages.value.filter((_, imageIndex) => imageIndex !== index)
}

const removeExistingGalleryImage = (index) => {
  existingGallery.value = existingGallery.value.filter((_, imageIndex) => imageIndex !== index)
}

const fetchImageAsDataUrl = async (image) => {
  let response
  try {
    response = await fetch(image.url)
  } catch (error) {
    throw new Error(`No se pudo recuperar la imagen guardada: ${error.message || 'error de conexión'}`)
  }

  if (!response.ok) {
    throw new Error(`No se pudo recuperar una imagen guardada (HTTP ${response.status}).`)
  }

  const blob = await response.blob()
  if (blob.type && !blob.type.startsWith('image/')) {
    throw new Error('El servidor devolvió un archivo que no es una imagen.')
  }
  return readBlobAsDataUrl(blob)
}

const toggleBold = () => editor.value?.chain().focus().toggleBold().run()
const toggleItalic = () => editor.value?.chain().focus().toggleItalic().run()
const toggleUnderline = () => editor.value?.chain().focus().toggleUnderline().run()
const toggleStrike = () => editor.value?.chain().focus().toggleStrike().run()
const toggleBulletList = () => editor.value?.chain().focus().toggleBulletList().run()
const toggleOrderedList = () => editor.value?.chain().focus().toggleOrderedList().run()
const toggleBlockquote = () => editor.value?.chain().focus().toggleBlockquote().run()

const setDescriptionHeading = (event) => {
  const chain = editor.value?.chain().focus()
  if (!chain) return

  const level = Number(event.target.value)
  if (level) chain.setHeading({ level }).run()
  else chain.setParagraph().run()
}

const addDescriptionLink = () => {
  const href = window.prompt('Introduce la dirección del enlace:')
  if (!href) return
  editor.value?.chain().focus().extendMarkRange('link').setLink({ href }).run()
}

const removeDescriptionLink = () => {
  editor.value?.chain().focus().unsetLink().run()
}

const insertDescriptionIcon = (name) => {
  editor.value?.chain().focus().insertContent({ type: 'productIcon', attrs: { name } }).run()
  iconPickerOpen.value = false
}

const saveProduct = async () => {
  saving.value = true
  errorMsg.value = ''

  try {
    const body = {
      descripcion: editor.value?.isEmpty
        ? ''
        : sanitizeProductDescription(editor.value?.getHTML() || description.value),
      disponibles_tienda: storeSettings.value.map((store) => ({
        id_servicio_tienda: store.id_servicio_tienda,
        estado: store.estado,
        en_oferta: store.en_oferta
      })),
      categorias: selectedCategoryIds.value
    }

    if (mainImageBase64.value) {
      body.main_image = mainImageBase64.value
    }

    const galleryWasModified =
      selectedImages.value.length > 0 ||
      existingGallery.value.length !== initialGalleryCount
    if (galleryWasModified) {
      const savedImages = await Promise.all(existingGallery.value.map(fetchImageAsDataUrl))
      body.imagenes = [
        ...savedImages,
        ...selectedImages.value.map((image) => image.base64)
      ]
    }

    await $fetch(`${props.apiBaseUrl}/productos/${encodeURIComponent(props.product.id_servicio)}`, {
      method: 'PUT',
      headers: props.token ? { Authorization: `Bearer ${props.token}` } : {},
      body
    })
    emit('saved')
  } catch (error) {
    const status =
      error?.status ||
      error?.statusCode ||
      error?.response?.status ||
      error?.data?.statusCode
    if (status === 401) {
      emit('auth-error', error)
      return
    }
    errorMsg.value =
      error?.data?.message ||
      error?.message ||
      'No se pudieron guardar los cambios del producto.'
  } finally {
    saving.value = false
  }
}

let previousBodyOverflow = ''
onMounted(() => {
  previousBodyOverflow = document.body.style.overflow
  document.body.style.overflow = 'hidden'
})

onUnmounted(() => {
  document.body.style.overflow = previousBodyOverflow
})
</script>
