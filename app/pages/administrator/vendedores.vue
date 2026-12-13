<template>
  <div class="min-h-[80vh] w-full px-4 py-8">
    <div class="mx-auto max-w-7xl">
      <header class="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 class="text-3xl font-extrabold tracking-tight text-white md:text-4xl">
            Gestión de <span class="text-green-400">Vendedores</span>
          </h1>
          <p class="mt-2 text-sm text-gray-400">
            Crea, consulta y administra vendedores y sus categorías.
          </p>
        </div>
        <NuxtLink
          to="/administrator/gestion-productos"
          class="inline-flex min-h-11 items-center gap-2 rounded-xl border border-gray-700 bg-gray-900 px-4 py-2 font-semibold text-gray-300 transition-colors hover:border-green-500 hover:text-green-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500"
        >
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
          </svg>
          Gestión de productos
        </NuxtLink>
      </header>

      <section class="mb-6 rounded-2xl border border-gray-800 bg-gray-900 p-5 md:p-6">
        <div class="mb-5">
          <h2 class="text-lg font-semibold text-white">
            {{ editingSellerId === null ? 'Agregar vendedor' : 'Editar vendedor' }}
          </h2>
          <p class="mt-1 text-sm text-gray-400">
            El nombre y teléfono son obligatorios. El enlace se genera automáticamente. Puedes relacionar una o varias categorías.
          </p>
        </div>

        <form class="space-y-5" @submit.prevent="saveSeller">
          <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
            <label class="flex flex-col gap-1.5 text-sm font-medium text-gray-300">
              Nombre
              <input
                v-model.trim="form.nombre"
                type="text"
                required
                autocomplete="name"
                placeholder="Nombre del vendedor"
                class="h-12 w-full rounded-xl border border-gray-700 bg-gray-950 px-4 text-white placeholder-gray-600 focus:border-green-500 focus:outline-none focus:ring-1 focus:ring-green-500"
                :disabled="saving"
              />
            </label>
            <label class="flex flex-col gap-1.5 text-sm font-medium text-gray-300">
              Número de teléfono
              <input
                v-model.trim="form.num_telefono"
                type="tel"
                required
                autocomplete="tel"
                placeholder="Ej. 56242671"
                class="h-12 w-full rounded-xl border border-gray-700 bg-gray-950 px-4 text-white placeholder-gray-600 focus:border-green-500 focus:outline-none focus:ring-1 focus:ring-green-500"
                :disabled="saving"
              />
            </label>
          </div>

          <label class="inline-flex min-h-11 cursor-pointer items-center gap-3 rounded-xl border border-gray-800 bg-gray-950 px-4 py-3 text-sm font-medium text-gray-300 transition-colors hover:border-green-500/60">
            <input
              v-model="form.is_oficial"
              type="checkbox"
              class="h-4 w-4 rounded border-gray-600 bg-gray-900 text-green-500 focus:ring-green-500"
              :disabled="saving"
            />
            <span>Vendedor oficial</span>
          </label>

          <fieldset class="rounded-xl border border-gray-800 p-4">
            <legend class="px-2 text-sm font-semibold text-gray-300">
              Categorías relacionadas
            </legend>
            <div v-if="categoriesLoading" class="text-sm text-gray-400" role="status">
              Cargando categorías...
            </div>
            <div v-else-if="categories.length" class="space-y-3">
              <div
                ref="categoryPicker"
                class="relative"
                @focusout="closeCategoryPickerOnFocusOut"
              >
                <input
                  v-model="categorySearch"
                  type="search"
                  role="combobox"
                  aria-label="Buscar categorías para agregar"
                  aria-controls="seller-category-options"
                  aria-autocomplete="list"
                  :aria-expanded="categoryPickerOpen"
                  autocomplete="off"
                  placeholder="Buscar categoría..."
                  class="h-12 w-full rounded-xl border border-gray-700 bg-gray-950 px-4 text-white placeholder-gray-600 focus:border-green-500 focus:outline-none focus:ring-1 focus:ring-green-500"
                  :disabled="saving"
                  @focus="categoryPickerOpen = true"
                  @keydown.esc.prevent="categoryPickerOpen = false"
                  @keydown.enter.prevent="addFirstMatchingCategory"
                />
                <div
                  v-if="categoryPickerOpen"
                  id="seller-category-options"
                  class="absolute inset-x-0 top-full z-20 mt-2 max-h-64 overflow-y-auto rounded-xl border border-gray-700 bg-gray-900 p-1 shadow-xl"
                  role="listbox"
                  aria-label="Categorías disponibles"
                  aria-multiselectable="true"
                >
                  <p
                    v-if="filteredCategories.length === 0"
                    class="px-3 py-3 text-sm text-gray-500"
                  >
                    No se encontraron categorías.
                  </p>
                  <button
                    v-for="category in filteredCategories"
                    :key="getCategoryId(category)"
                    type="button"
                    role="option"
                    :aria-selected="isCategorySelected(category)"
                    class="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm text-gray-300 transition-colors hover:bg-gray-800 focus:bg-gray-800 focus:outline-none"
                    :class="{ 'text-green-300': isCategorySelected(category) }"
                    :disabled="saving"
                    @click="toggleCategory(category)"
                  >
                    <span
                      class="flex h-4 w-4 shrink-0 items-center justify-center rounded border"
                      :class="isCategorySelected(category) ? 'border-green-500 bg-green-500 text-gray-950' : 'border-gray-600'"
                      aria-hidden="true"
                    >
                      <svg
                        v-if="isCategorySelected(category)"
                        xmlns="http://www.w3.org/2000/svg"
                        class="h-3 w-3"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="m5 12 4 4L19 6" />
                      </svg>
                    </span>
                    <span class="min-w-0 flex-1 truncate">{{ category.nombre }}</span>
                  </button>
                </div>
              </div>
              <div v-if="selectedCategories.length" class="flex flex-wrap gap-2">
                <span
                  v-for="category in selectedCategories"
                  :key="getCategoryId(category)"
                  class="inline-flex max-w-full items-center gap-2 rounded-full border border-green-500/30 bg-green-500/10 py-1 pl-3 pr-1 text-sm text-green-300"
                >
                  <span class="max-w-64 truncate">{{ category.nombre }}</span>
                  <button
                    type="button"
                    class="rounded-full p-1 text-green-300 transition-colors hover:bg-green-500/20 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500"
                    :aria-label="`Quitar categoría ${category.nombre}`"
                    :disabled="saving"
                    @click="removeCategory(category)"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18 18 6M6 6l12 12" />
                    </svg>
                  </button>
                </span>
              </div>
              <p v-else class="text-sm text-gray-500">Aún no has seleccionado categorías.</p>
            </div>
            <p v-else class="text-sm text-gray-500">No hay categorías registradas.</p>
            <p v-if="categoryErrorMsg" class="mt-3 text-sm text-red-300" role="alert">
              {{ categoryErrorMsg }}
            </p>
          </fieldset>

          <div v-if="formErrorMsg" class="rounded-xl border border-red-500/50 bg-red-500/10 p-3 text-sm text-red-300" role="alert">
            {{ formErrorMsg }}
          </div>

          <div class="flex flex-wrap gap-3">
            <button
              type="submit"
              class="min-h-11 rounded-xl bg-green-500 px-5 py-2 font-bold text-gray-950 transition-colors hover:bg-green-400 disabled:cursor-not-allowed disabled:opacity-50"
              :disabled="saving || !form.nombre || !form.num_telefono"
            >
              {{ saving ? 'Guardando...' : (editingSellerId === null ? 'Crear vendedor' : 'Guardar cambios') }}
            </button>
            <button
              v-if="editingSellerId !== null"
              type="button"
              class="min-h-11 rounded-xl bg-gray-800 px-5 py-2 font-semibold text-white transition-colors hover:bg-gray-700 disabled:opacity-50"
              :disabled="saving"
              @click="cancelEdit"
            >
              Cancelar
            </button>
          </div>
        </form>
      </section>

      <section class="mb-6 rounded-2xl border border-gray-800 bg-gray-900 p-5 md:p-6">
        <div class="mb-4">
          <h2 class="text-lg font-semibold text-white">Buscar vendedores</h2>
          <p class="mt-1 text-sm text-gray-400">Los resultados se cargan desde el filtro paginado de vendedores.</p>
        </div>
        <form class="grid grid-cols-1 items-end gap-3 md:grid-cols-[minmax(0,1fr)_auto]" @submit.prevent="applyFilters">
          <label class="flex flex-col gap-1.5 text-sm font-medium text-gray-300">
            Nombre
            <input
              v-model.trim="filters.nombre"
              type="text"
              placeholder="Buscar por nombre"
              class="h-12 rounded-xl border border-gray-700 bg-gray-950 px-4 text-white placeholder-gray-600 focus:border-green-500 focus:outline-none"
              :disabled="loading"
            />
          </label>
          <button
            type="button"
            class="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-gray-700 bg-gray-950 px-4 font-semibold text-gray-300 transition-colors hover:border-green-500/60 hover:text-green-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500"
            :aria-expanded="advancedFiltersOpen"
            aria-controls="seller-advanced-filters"
            @click="advancedFiltersOpen = !advancedFiltersOpen"
          >
            Más filtros
            <span
              v-if="activeAdvancedFilterCount"
              class="rounded-full bg-green-500/15 px-2 py-0.5 text-xs text-green-300"
            >
              {{ activeAdvancedFilterCount }}
            </span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              class="h-4 w-4 transition-transform"
              :class="{ 'rotate-180': advancedFiltersOpen }"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m19 9-7 7-7-7" />
            </svg>
          </button>
          <div
            v-if="advancedFiltersOpen"
            id="seller-advanced-filters"
            class="grid grid-cols-1 gap-3 border-t border-gray-800 pt-3 sm:grid-cols-2 xl:grid-cols-4 md:col-span-2"
          >
            <label class="flex flex-col gap-1.5 text-sm font-medium text-gray-300">
              Número de teléfono
              <input
                v-model.trim="filters.num_telefono"
                type="text"
                placeholder="Buscar por teléfono"
                class="h-12 rounded-xl border border-gray-700 bg-gray-950 px-4 text-white placeholder-gray-600 focus:border-green-500 focus:outline-none"
                :disabled="loading"
              />
            </label>
            <label class="flex flex-col gap-1.5 text-sm font-medium text-gray-300">
              URL
              <input
                v-model.trim="filters.url"
                type="text"
                placeholder="Buscar por URL"
                class="h-12 rounded-xl border border-gray-700 bg-gray-950 px-4 text-white placeholder-gray-600 focus:border-green-500 focus:outline-none"
                :disabled="loading"
              />
            </label>
            <label class="flex flex-col gap-1.5 text-sm font-medium text-gray-300">
              Categoría
              <input
                v-model.trim="filters.categoria"
                type="text"
                placeholder="Buscar por categoría"
                class="h-12 rounded-xl border border-gray-700 bg-gray-950 px-4 text-white placeholder-gray-600 focus:border-green-500 focus:outline-none"
                :disabled="loading"
              />
            </label>
            <label class="flex flex-col gap-1.5 text-sm font-medium text-gray-300">
              Tipo de vendedor
              <select
                v-model="filters.is_oficial"
                class="h-12 rounded-xl border border-gray-700 bg-gray-950 px-4 text-white focus:border-green-500 focus:outline-none"
                :disabled="loading"
              >
                <option value="">Todos</option>
                <option value="true">Oficial</option>
                <option value="false">No oficial</option>
              </select>
            </label>
          </div>
          <div class="flex flex-wrap gap-3 md:col-span-2">
            <button
              type="submit"
              class="min-h-11 rounded-xl bg-green-500 px-5 py-2 font-bold text-gray-950 transition-colors hover:bg-green-400 disabled:opacity-50"
              :disabled="loading"
            >
              Aplicar filtros
            </button>
            <button
              type="button"
              class="min-h-11 rounded-xl bg-gray-800 px-5 py-2 font-semibold text-white transition-colors hover:bg-gray-700 disabled:opacity-50"
              :disabled="loading"
              @click="resetFilters"
            >
              Limpiar
            </button>
          </div>
        </form>
      </section>

      <div v-if="errorMsg && !loading" class="mb-6 rounded-xl border border-red-500/50 bg-red-500/10 p-4 text-sm text-red-300" role="alert">
        {{ errorMsg }}
        <button type="button" class="ml-2 underline hover:text-white" @click="loadSellers(pagination?.currentPage || 1)">
          Reintentar
        </button>
      </div>

      <div v-if="loading" class="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3" role="status" aria-label="Cargando vendedores">
        <div v-for="item in 6" :key="item" class="h-56 animate-pulse rounded-2xl border border-gray-800 bg-gray-900"></div>
      </div>
      <div v-else-if="sellers.length" class="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        <article
          v-for="seller in sellers"
          :key="getSellerId(seller)"
          class="rounded-2xl border border-gray-800 bg-gray-900 p-5 transition-colors hover:border-green-500/40"
        >
          <div class="flex items-start justify-between gap-3">
            <div class="min-w-0">
              <h2 class="break-words text-lg font-bold text-white">{{ seller.nombre }}</h2>
              <span
                class="mt-2 flex w-fit items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold"
                :class="isSellerOfficial(seller) ? 'bg-green-500/10 text-green-300' : 'bg-gray-800 text-gray-400'"
              >
                <svg
                  v-if="isSellerOfficial(seller)"
                  xmlns="http://www.w3.org/2000/svg"
                  class="h-3.5 w-3.5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="m5 12 4 4L19 6" />
                </svg>
                {{ isSellerOfficial(seller) ? 'Oficial' : 'No oficial' }}
              </span>
              <p class="mt-2 flex items-center gap-2 break-all text-sm text-gray-300">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 shrink-0 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5.25A2.25 2.25 0 0 1 5.25 3h13.5A2.25 2.25 0 0 1 21 5.25v13.5A2.25 2.25 0 0 1 18.75 21H5.25A2.25 2.25 0 0 1 3 18.75V5.25Zm5.25 2.25h7.5M8.25 12h7.5m-7.5 4.5h4.5" />
                </svg>
                {{ seller.num_telefono }}
              </p>
              <div class="mt-2 flex flex-wrap items-center gap-2">
                <a
                  :href="getSellerShareUrl(seller)"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="break-all text-sm text-blue-300 underline decoration-blue-300/40 underline-offset-2 hover:text-blue-200"
                >
                  {{ getSellerShareUrl(seller) }}
                </a>
                <button
                  type="button"
                  class="min-h-9 rounded-lg border border-gray-700 px-3 py-1 text-xs font-semibold text-gray-300 transition-colors hover:border-green-500 hover:text-green-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500"
                  :disabled="saving"
                  @click="copySellerLink(seller)"
                >
                  Copiar enlace
                </button>
              </div>
            </div>
            <div class="flex shrink-0 gap-1">
              <button
                type="button"
                class="rounded-lg p-2 text-gray-400 transition-colors hover:bg-gray-800 hover:text-green-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500"
                :aria-label="`Editar vendedor ${seller.nombre}`"
                title="Editar vendedor"
                :disabled="saving"
                @click="editSeller(seller)"
              >
                <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m16.862 4.487 1.687-1.687a2.121 2.121 0 0 1 3 3l-1.687 1.687m-3-3L8.25 13.1a4 4 0 0 0-1.06 1.7L6 18l3.2-.8a4 4 0 0 0 1.7-1.06l8.612-8.613m-3-3 3 3" />
                </svg>
              </button>
              <button
                type="button"
                class="rounded-lg p-2 text-gray-400 transition-colors hover:bg-red-500/10 hover:text-red-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
                :aria-label="`Eliminar vendedor ${seller.nombre}`"
                title="Eliminar vendedor"
                :disabled="saving"
                @click="deleteSeller(seller)"
              >
                <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 7h12m-10 0 .7 12h6.6L16 7m-6-3h4l1 3H9l1-3Zm1 7v5m4-5v5" />
                </svg>
              </button>
            </div>
          </div>

          <div class="mt-4 border-t border-gray-800 pt-4">
            <h3 class="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-500">Categorías</h3>
            <div v-if="getSellerCategories(seller).length" class="flex flex-wrap gap-2">
              <span
                v-for="category in getSellerCategories(seller)"
                :key="category.key"
                class="inline-flex max-w-full items-center gap-2 rounded-full border border-green-500/20 bg-green-500/10 px-3 py-1.5 text-xs"
              >
                <span class="break-words font-medium text-green-300">{{ category.nombre }}</span>
              </span>
            </div>
            <p v-else class="text-sm text-gray-500">Sin categorías relacionadas.</p>
          </div>
        </article>
      </div>
      <div v-else-if="!loading" class="rounded-2xl border border-gray-800 bg-gray-900 px-4 py-16 text-center">
        <p class="text-gray-400">No se encontraron vendedores con los filtros aplicados.</p>
      </div>
      <p v-if="copyStatus" class="mt-4 text-center text-sm text-gray-300" role="status" aria-live="polite">
        {{ copyStatus }}
      </p>

      <nav
        v-if="pagination && pagination.totalPages > 1"
        class="mt-8 flex items-center justify-center gap-3"
        aria-label="Paginación de vendedores"
      >
        <button
          type="button"
          class="rounded-xl bg-gray-800 px-4 py-2 font-medium text-white transition-colors hover:bg-gray-700 disabled:cursor-not-allowed disabled:opacity-40"
          :disabled="pagination.currentPage <= 1 || loading"
          @click="loadSellers(pagination.currentPage - 1)"
        >
          Anterior
        </button>
        <span class="text-sm text-gray-400">
          Página {{ pagination.currentPage }} de {{ pagination.totalPages }}
        </span>
        <button
          type="button"
          class="rounded-xl bg-gray-800 px-4 py-2 font-medium text-white transition-colors hover:bg-gray-700 disabled:cursor-not-allowed disabled:opacity-40"
          :disabled="pagination.currentPage >= pagination.totalPages || loading"
          @click="loadSellers(pagination.currentPage + 1)"
        >
          Siguiente
        </button>
      </nav>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted, reactive, ref } from 'vue'

useHead({ title: 'Gestión de vendedores | YBcell' })

const config = useRuntimeConfig()
const apiBaseUrl = config.public.apiBaseUrl
const pageSize = 20

const sellers = ref([])
const categories = ref([])
const pagination = ref(null)
const loading = ref(false)
const categoriesLoading = ref(false)
const saving = ref(false)
const advancedFiltersOpen = ref(false)
const categoryPicker = ref(null)
const copyStatus = ref('')
const categoryPickerOpen = ref(false)
const categorySearch = ref('')
const errorMsg = ref('')
const formErrorMsg = ref('')
const categoryErrorMsg = ref('')
const editingSellerId = ref(null)
const form = reactive({
  nombre: '',
  num_telefono: '',
  is_oficial: false,
  categoryIds: []
})
const filters = reactive({
  nombre: '',
  num_telefono: '',
  url: '',
  categoria: '',
  is_oficial: ''
})

const activeAdvancedFilterCount = computed(() => (
  ['num_telefono', 'url', 'categoria', 'is_oficial']
    .filter((key) => String(filters[key] || '').trim()).length
))

const sortedCategories = computed(() => [...categories.value].sort((a, b) => (
  String(a.nombre || '').localeCompare(String(b.nombre || ''), 'es', { sensitivity: 'base' })
)))

const normalizeCategoryName = (name) => String(name || '')
  .normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '')
  .toLocaleLowerCase('es')

const filteredCategories = computed(() => {
  const search = normalizeCategoryName(categorySearch.value.trim())
  if (!search) return sortedCategories.value
  return sortedCategories.value.filter((category) => (
    normalizeCategoryName(category.nombre).includes(search)
  ))
})

const selectedCategories = computed(() => sortedCategories.value.filter((category) => (
  form.categoryIds.some((id) => String(id) === String(getCategoryId(category)))
)))

const getCategoryId = (category) => {
  if (typeof category === 'number') return category
  if (typeof category === 'string') {
    const value = category.trim()
    return /^\d+$/.test(value) ? Number(value) : null
  }
  const id = category?.id_categoria ?? category?.id
  if (id === null || id === undefined || id === '') return null
  const numericId = Number(id)
  return Number.isFinite(numericId) ? numericId : id
}

const isCategorySelected = (category) => form.categoryIds.some((id) => (
  String(id) === String(getCategoryId(category))
))

const toggleCategory = (category) => {
  const id = getCategoryId(category)
  if (id === null || id === undefined) return

  if (isCategorySelected(category)) {
    form.categoryIds = form.categoryIds.filter((selectedId) => String(selectedId) !== String(id))
  } else {
    form.categoryIds.push(id)
  }
}

const removeCategory = (category) => {
  const id = getCategoryId(category)
  form.categoryIds = form.categoryIds.filter((selectedId) => String(selectedId) !== String(id))
}

const addFirstMatchingCategory = () => {
  const category = filteredCategories.value.find((item) => !isCategorySelected(item))
  if (category) toggleCategory(category)
}

const closeCategoryPickerOnFocusOut = (event) => {
  if (!categoryPicker.value?.contains(event.relatedTarget)) {
    categoryPickerOpen.value = false
  }
}

const getSellerId = (seller) => seller?.id_vendedor ?? seller?.id
const isSellerOfficial = (seller) => seller?.is_oficial === true
const getSellerShareUrl = (seller) => new URL(`/${encodeURIComponent(String(seller.url || ''))}`, window.location.origin).toString()

const copySellerLink = async (seller) => {
  try {
    await navigator.clipboard.writeText(getSellerShareUrl(seller))
    copyStatus.value = `Enlace de ${seller.nombre} copiado.`
  } catch (error) {
    console.error('Error copiando el enlace del vendedor:', error)
    copyStatus.value = 'No se pudo copiar el enlace. Comprueba los permisos del navegador.'
  }
}

const generateSellerCode = () => {
  const randomCode = globalThis.crypto?.randomUUID?.()
    || `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`
  return `vendedor-${randomCode.replace(/[^a-zA-Z0-9-]/g, '')}`
}

const getToken = () => {
  if (!import.meta.client) return null
  return localStorage.getItem('ybcell_token')
}

const authHeaders = () => {
  const token = getToken()
  return token ? { Authorization: `Bearer ${token}` } : {}
}

const redirectToLogin = async () => {
  if (import.meta.client) {
    localStorage.removeItem('ybcell_token')
    localStorage.removeItem('ybcell_user')
    localStorage.removeItem('ybcell_refresh_token')
  }
  await navigateTo('/login')
}

const handleAuthError = async (error) => {
  const status = error?.status || error?.statusCode || error?.response?.status || error?.data?.statusCode
  if (status === 401) {
    await redirectToLogin()
    return true
  }
  return false
}

const getErrorMessage = (error, fallback) => (
  error?.data?.message || error?.message || fallback
)

const loadCategories = async () => {
  categoriesLoading.value = true
  categoryErrorMsg.value = ''
  try {
    const response = await $fetch(`${apiBaseUrl}/categorias`, { headers: authHeaders() })
    const categoryList = Array.isArray(response) ? response : response?.data
    if (!Array.isArray(categoryList)) {
      throw new Error('La respuesta de categorías no tiene el formato esperado.')
    }
    categories.value = categoryList
  } catch (error) {
    if (await handleAuthError(error)) return
    console.error('Error cargando categorías para vendedores:', error)
    categoryErrorMsg.value = getErrorMessage(error, 'No se pudieron cargar las categorías.')
  } finally {
    categoriesLoading.value = false
  }
}

const loadSellers = async (page = 1) => {
  loading.value = true
  errorMsg.value = ''
  try {
    const params = new URLSearchParams({ page: String(page), limit: String(pageSize) })
    Object.entries(filters).forEach(([key, value]) => {
      const filterValue = String(value ?? '').trim()
      if (filterValue) params.set(key, filterValue)
    })

    const response = await $fetch(`${apiBaseUrl}/vendedores?${params.toString()}`, {
      headers: authHeaders()
    })
    const sellerList = Array.isArray(response) ? response : response?.data
    if (!Array.isArray(sellerList)) {
      throw new Error('La respuesta de vendedores no tiene el formato esperado.')
    }
    sellers.value = sellerList
    pagination.value = response?.pagination || {
      currentPage: page,
      totalPages: 1
    }
  } catch (error) {
    if (await handleAuthError(error)) return
    console.error('Error cargando vendedores:', error)
    errorMsg.value = getErrorMessage(error, 'No se pudieron cargar los vendedores.')
    sellers.value = []
    pagination.value = null
  } finally {
    loading.value = false
  }
}

const getSellerCategories = (seller) => {
  const sellerCategories = Array.isArray(seller?.categorias) ? seller.categorias : []
  const resolvedCategories = sellerCategories.map((sellerCategory) => {
    const id = getCategoryId(sellerCategory)
    const sellerCategoryName = typeof sellerCategory === 'string'
      ? sellerCategory
      : sellerCategory?.nombre || ''
    const category = id === null
      ? categories.value.find((item) => item.nombre === sellerCategoryName)
      : categories.value.find((item) => String(getCategoryId(item)) === String(id))
    const categoryId = getCategoryId(category) ?? id

    return {
      key: categoryId === null ? `name:${sellerCategoryName}` : `id:${categoryId}`,
      nombre: category?.nombre || sellerCategoryName || `Categoría ${categoryId}`
    }
  })

  return [...new Map(resolvedCategories.map((category) => [category.key, category])).values()]
}

const applyFilters = () => loadSellers(1)

const resetFilters = () => {
  filters.nombre = ''
  filters.num_telefono = ''
  filters.url = ''
  filters.categoria = ''
  filters.is_oficial = ''
  advancedFiltersOpen.value = false
  loadSellers(1)
}

const resetForm = () => {
  form.nombre = ''
  form.num_telefono = ''
  form.is_oficial = false
  form.categoryIds = []
  categorySearch.value = ''
  categoryPickerOpen.value = false
  editingSellerId.value = null
  formErrorMsg.value = ''
}

const editSeller = (seller) => {
  editingSellerId.value = getSellerId(seller)
  form.nombre = String(seller.nombre || '')
  form.num_telefono = String(seller.num_telefono || '')
  form.is_oficial = isSellerOfficial(seller)
  categorySearch.value = ''
  categoryPickerOpen.value = false
  form.categoryIds = (Array.isArray(seller.categorias) ? seller.categorias : [])
    .map((category) => {
      const id = getCategoryId(category)
      if (id !== null) return id
      const name = typeof category === 'string' ? category : category?.nombre
      const matchingCategory = categories.value.find((item) => item.nombre === name)
      return matchingCategory ? getCategoryId(matchingCategory) : null
    })
    .filter((id) => id !== null && id !== undefined)
  formErrorMsg.value = ''
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

const cancelEdit = () => resetForm()

const saveSeller = async () => {
  const name = form.nombre.trim()
  const phone = form.num_telefono.trim()
  if (!name || !phone) {
    formErrorMsg.value = 'Nombre y número de teléfono son obligatorios.'
    return
  }

  saving.value = true
  formErrorMsg.value = ''
  try {
    const isEditing = editingSellerId.value !== null
    const categoriesPayload = [...new Set(form.categoryIds)]
      .map(Number)
      .filter(Number.isFinite)
    const selectedSeller = isEditing
      ? sellers.value.find((seller) => String(getSellerId(seller)) === String(editingSellerId.value))
      : null
    const url = isEditing
      ? String(selectedSeller?.url || '').trim() || generateSellerCode()
      : generateSellerCode()
    await $fetch(
      isEditing
        ? `${apiBaseUrl}/vendedores/${encodeURIComponent(editingSellerId.value)}`
        : `${apiBaseUrl}/vendedores`,
      {
        method: isEditing ? 'PUT' : 'POST',
        headers: authHeaders(),
        body: {
          nombre: name,
          num_telefono: phone,
          url,
          is_oficial: form.is_oficial,
          categorias: categoriesPayload
        }
      }
    )
    resetForm()
    copyStatus.value = ''
    await loadSellers(pagination.value?.currentPage || 1)
  } catch (error) {
    if (await handleAuthError(error)) return
    console.error('Error guardando vendedor:', error)
    formErrorMsg.value = getErrorMessage(error, 'No se pudo guardar el vendedor.')
  } finally {
    saving.value = false
  }
}

const deleteSeller = async (seller) => {
  const sellerId = getSellerId(seller)
  if (sellerId === null || sellerId === undefined) {
    errorMsg.value = 'No se puede eliminar este vendedor porque no tiene identificador.'
    return
  }
  if (!window.confirm(`¿Eliminar al vendedor "${seller.nombre}"?`)) return

  saving.value = true
  errorMsg.value = ''
  try {
    await $fetch(`${apiBaseUrl}/vendedores/${encodeURIComponent(sellerId)}`, {
      method: 'DELETE',
      headers: authHeaders()
    })
    if (String(editingSellerId.value) === String(sellerId)) resetForm()
    await loadSellers(pagination.value?.currentPage || 1)
  } catch (error) {
    if (await handleAuthError(error)) return
    console.error('Error eliminando vendedor:', error)
    errorMsg.value = getErrorMessage(error, 'No se pudo eliminar el vendedor.')
  } finally {
    saving.value = false
  }
}

onMounted(async () => {
  if (!getToken()) {
    await redirectToLogin()
    return
  }
  await Promise.all([loadCategories(), loadSellers(1)])
})
</script>
