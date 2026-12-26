<!-- app/pages/gestion-productos.vue -->
<template>
  <div class="min-h-[80vh] w-full py-8 px-4">
    <div class="max-w-7xl mx-auto">

      <!-- Encabezado -->
      <div class="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 class="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
            Gestión de <span class="text-green-400">Productos</span>
          </h1>
          <p class="mt-2 text-sm text-gray-400">
            Administra, filtra y consulta el inventario del sistema.
          </p>
        </div>
        <button
          type="button"
          class="inline-flex min-h-11 items-center gap-2 rounded-xl border border-blue-500/40 bg-blue-500/10 px-4 py-2 font-semibold text-blue-300 transition-colors hover:border-blue-400 hover:bg-blue-500/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          @click="presentationImagesModalOpen = true"
        >
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
            <rect x="3" y="4" width="18" height="16" rx="2" stroke-width="2" />
            <circle cx="8.5" cy="9" r="1.5" stroke-width="2" />
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m21 15-5-5L5 20" />
          </svg>
          Imágenes de presentación
        </button>
        <NuxtLink
          to="/administrator/vendedores"
          class="inline-flex min-h-11 items-center gap-2 rounded-xl border border-green-500/40 bg-green-500/10 px-4 py-2 font-semibold text-green-300 transition-colors hover:border-green-400 hover:bg-green-500/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500"
        >
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2m16 0v-2a4 4 0 0 0-3-3.87M10 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm8-7v6m3-3h-6" />
          </svg>
          Gestionar vendedores
        </NuxtLink>
      </div>

      <!-- Gestión de categorías -->
      <section class="bg-gray-900 border border-gray-800 rounded-2xl p-6 mb-6">
        <div class="mb-5">
          <div>
            <h2 class="text-lg font-semibold text-white">Categorías</h2>
            <p class="mt-1 text-sm text-gray-400">Crea categorías y asígnales categorías padre o subcategorías.</p>
          </div>
          <form
            class="mt-4 flex w-full flex-col gap-3 sm:flex-row sm:items-start"
            @submit.prevent="saveCategory"
          >
            <label class="flex min-w-0 flex-1 flex-col gap-1.5 text-sm font-medium text-gray-300">
              <span class="flex min-h-5 items-center">Nombre de la categoría</span>
              <input
                v-model="categoryName"
                type="text"
                required
                placeholder="Ej. Celulares"
                class="h-12 min-w-0 rounded-xl border border-gray-700 bg-gray-950 px-4 text-white placeholder-gray-600 focus:border-green-500 focus:outline-none"
                :disabled="categorySaving"
              />
            </label>
            <button
              type="submit"
              class="h-12 shrink-0 rounded-xl bg-green-500 px-5 font-bold text-gray-950 transition-colors hover:bg-green-400 disabled:cursor-not-allowed disabled:opacity-50 sm:mt-[1.625rem]"
              :disabled="categorySaving || !categoryName.trim()"
            >
              {{ categorySaving ? 'Guardando...' : (editingCategoryId === null ? 'Agregar' : 'Guardar') }}
            </button>
            <button
              v-if="editingCategoryId !== null"
              type="button"
              class="h-12 shrink-0 rounded-xl bg-gray-800 px-5 font-semibold text-white hover:bg-gray-700 disabled:opacity-50 sm:mt-[1.625rem]"
              :disabled="categorySaving"
              @click="cancelCategoryEdit"
            >
              Cancelar
            </button>
          </form>
        </div>

        <div v-if="categorias.length" class="mb-5 max-w-xl">
          <div class="rounded-xl border border-gray-800 p-4">
            <label for="category-parent-select" class="text-sm font-medium text-gray-300">Categorías padre</label>
            <p class="mt-1 text-xs text-gray-500">Para crear una subcategoría, asígnale aquí su categoría padre.</p>
            <select
              id="category-parent-select"
              class="mt-2 w-full rounded-xl border border-gray-700 bg-gray-950 px-3 py-2 text-sm text-white focus:border-green-500 focus:outline-none"
              :disabled="categorySaving"
              @change="addParentCategory($event)"
            >
              <option value="" selected disabled>Selecciona una categoría padre...</option>
              <option
                v-for="item in availableCategories"
                :key="`parent-${getCategoryId(item.category)}`"
                :value="getCategoryId(item.category)"
                :disabled="selectedParentIds.some((id) => String(id) === String(getCategoryId(item.category)))"
              >
                {{ item.optionLabel }}
              </option>
            </select>
            <div v-if="selectedParentCategories.length" class="mt-3 flex flex-wrap gap-2">
              <span
                v-for="item in selectedParentCategories"
                :key="`selected-parent-${getCategoryId(item.category)}`"
                class="inline-flex items-center gap-2 rounded-full bg-gray-800 px-3 py-1 text-xs text-gray-200"
              >
                {{ item.category.nombre }}
                <button type="button" :disabled="categorySaving" aria-label="Quitar categoría padre" @click="removeParentCategory(getCategoryId(item.category))">
                  &times;
                </button>
              </span>
            </div>
          </div>
        </div>

        <div
          v-if="categoryErrorMsg"
          class="mb-4 rounded-xl border border-red-500/50 bg-red-500/10 p-3 text-sm text-red-300"
          role="alert"
        >
          {{ categoryErrorMsg }}
        </div>

        <div v-if="categoriesLoading" class="text-sm text-gray-400" role="status">
          Cargando categorías...
        </div>
        <div v-else-if="categorias.length" class="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
          <article
            v-for="category in sortedCategories"
            :key="getCategoryId(category)"
            tabindex="0"
            :aria-label="`Editar categoría ${category.nombre}`"
            class="group cursor-pointer rounded-xl border border-gray-800 bg-gray-950 p-4 transition-colors hover:border-green-500/50 hover:bg-gray-800/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500"
            @click="editCategory(category)"
            @keydown.enter.self.prevent="editCategory(category)"
            @keydown.space.self.prevent="editCategory(category)"
          >
            <div class="flex items-start justify-between gap-3">
              <h3 class="min-w-0 break-words text-base font-semibold text-white transition-colors group-hover:text-green-400">
                {{ category.nombre }}
              </h3>
              <div class="flex shrink-0 gap-1">
                <button
                  type="button"
                  class="rounded-lg p-2 text-gray-400 hover:bg-gray-800 hover:text-green-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500"
                  :aria-label="`Editar categoría ${category.nombre}`"
                  title="Editar categoría"
                  :disabled="categorySaving"
                  @click.stop="editCategory(category)"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m16.862 4.487 1.687-1.687a2.121 2.121 0 0 1 3 3l-1.687 1.687m-3-3L8.25 13.1a4 4 0 0 0-1.06 1.7L6 18l3.2-.8a4 4 0 0 0 1.7-1.06l8.612-8.613m-3-3 3 3" />
                  </svg>
                </button>
                <button
                  type="button"
                  class="rounded-lg p-2 text-gray-400 hover:bg-red-500/10 hover:text-red-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
                  :aria-label="`Eliminar categoría ${category.nombre}`"
                  title="Eliminar categoría"
                  :disabled="categorySaving"
                  @click.stop="deleteCategory(category)"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 7h12m-10 0 .7 12h6.6L16 7m-6-3h4l1 3H9l1-3Zm1 7v5m4-5v5" />
                  </svg>
                </button>
              </div>
            </div>
            <div class="mt-3 space-y-2 border-t border-gray-800 pt-3 text-sm">
              <div>
                <p class="text-xs font-medium uppercase tracking-wide text-gray-500">Subcategorías</p>
                <p class="mt-0.5 break-words text-gray-300">
                  {{ getCategoryChildNames(category).join(', ') || '—' }}
                </p>
              </div>
            </div>
          </article>
        </div>
        <p v-else class="text-sm text-gray-500">Aún no hay categorías registradas.</p>
      </section>

      <!-- Filtros -->
      <div class="bg-gray-900 border border-gray-800 rounded-2xl p-6 mb-6 shadow-[0_0_40px_rgba(74,222,128,0.05)]">
        <div class="flex items-center justify-between gap-4 mb-4">
          <h2 class="text-lg font-semibold text-white">Filtros</h2>
          <button
            type="button"
            class="flex items-center gap-2 rounded-lg border-2 border-white bg-gray-800 px-4 py-2 text-sm font-semibold text-white shadow-[0_0_12px_rgba(255,255,255,0.12)] hover:bg-gray-700 hover:shadow-[0_0_16px_rgba(255,255,255,0.2)] focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500 transition-all"
            :aria-expanded="additionalFiltersVisible"
            aria-controls="additional-product-filters"
            @click="additionalFiltersVisible = !additionalFiltersVisible"
          >
            <span>{{ additionalFiltersVisible ? 'Ocultar opciones' : 'Más opciones' }}</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              class="h-5 w-5 transition-transform"
              :class="{ 'rotate-180': additionalFiltersVisible }"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              stroke-width="2"
              aria-hidden="true"
            >
              <path stroke-linecap="round" stroke-linejoin="round" d="m19 9-7 7-7-7" />
            </svg>
          </button>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">

          <!-- Nombre -->
          <div class="flex flex-col gap-1.5">
            <label class="text-sm font-medium text-gray-300">Nombre</label>
            <input
              v-model="filters.nombre"
              type="text"
              placeholder="Ej. Aceite"
              class="w-full bg-gray-950 border border-gray-700 text-white rounded-xl py-3 pl-4 pr-4 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 transition-all placeholder-gray-600"
            />
          </div>

          <div id="additional-product-filters" v-show="additionalFiltersVisible" class="contents">
          <!-- Código de barras -->
          <div class="flex flex-col gap-1.5">
            <label class="text-sm font-medium text-gray-300">Código de barras</label>
            <input
              v-model="filters.codigo"
              type="text"
              placeholder="Ej. 7708545374794"
              class="w-full bg-gray-950 border border-gray-700 text-white rounded-xl py-3 pl-4 pr-4 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 transition-all placeholder-gray-600"
            />
          </div>

          <!-- Categoría -->
          <div class="flex flex-col gap-1.5">
            <label class="text-sm font-medium text-gray-300">Categoría</label>
            <input
              v-model="filters.categoria"
              type="text"
              placeholder="Ej. Bebidas"
              class="w-full bg-gray-950 border border-gray-700 text-white rounded-xl py-3 pl-4 pr-4 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 transition-all placeholder-gray-600"
            />
          </div>

          <!-- Descripción -->
          <div class="flex flex-col gap-1.5">
            <label class="text-sm font-medium text-gray-300">Descripción</label>
            <input
              v-model="filters.descripcion"
              type="text"
              placeholder="Buscar en la descripción"
              class="w-full bg-gray-950 border border-gray-700 text-white rounded-xl py-3 pl-4 pr-4 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 transition-all placeholder-gray-600"
            />
          </div>

          <!-- Vendible -->
          <div class="flex flex-col gap-1.5">
            <label class="text-sm font-medium text-gray-300">Vendible</label>
            <select
              v-model="filters.esvendible"
              class="w-full bg-gray-950 border border-gray-700 text-white rounded-xl py-3 pl-4 pr-4 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 transition-all"
            >
              <option value="">Todos</option>
              <option value="true">Sí</option>
              <option value="false">No</option>
            </select>
          </div>

          <!-- En oferta -->
          <div class="flex flex-col gap-1.5">
            <label class="text-sm font-medium text-gray-300">En oferta</label>
            <select
              v-model="filters.en_oferta"
              class="w-full bg-gray-950 border border-gray-700 text-white rounded-xl py-3 pl-4 pr-4 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 transition-all"
            >
              <option value="">Todas</option>
              <option value="true">Sí</option>
              <option value="false">No</option>
            </select>
          </div>

          <!-- Estado -->
          <div class="flex flex-col gap-1.5">
            <label class="text-sm font-medium text-gray-300">Estado</label>
            <select
              v-model="filters.estado"
              class="w-full bg-gray-950 border border-gray-700 text-white rounded-xl py-3 pl-4 pr-4 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 transition-all"
            >
              <option value="">Todos</option>
              <option value="Disponible">Disponible</option>
              <option value="Agotado">Agotado</option>
              <option value="No Visible">No Visible</option>
            </select>
          </div>

          <!-- Tienda (select) -->
          <div class="flex flex-col gap-1.5">
            <label class="text-sm font-medium text-gray-300">Tienda</label>
            <select
              v-model="filters.id_tienda"
              class="w-full bg-gray-950 border border-gray-700 text-white rounded-xl py-3 pl-4 pr-4 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 transition-all"
            >
              <option value="">Sin tienda (todas)</option>
              <option
                v-for="t in tiendas"
                :key="t.id_tienda"
                :value="t.id_tienda"
              >
                {{ t.nombre }}
              </option>
            </select>
          </div>

          <!-- Cantidad mínima -->
          <div class="flex flex-col gap-1.5">
            <label class="text-sm font-medium text-gray-300">Cantidad mínima</label>
            <input
              v-model.number="filters.cantidad_min"
              type="number"
              min="0"
              step="0.01"
              class="w-full bg-gray-950 border border-gray-700 text-white rounded-xl py-3 pl-4 pr-4 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 transition-all placeholder-gray-600"
            />
          </div>

          <!-- Cantidad máxima -->
          <div class="flex flex-col gap-1.5">
            <label class="text-sm font-medium text-gray-300">Cantidad máxima</label>
            <input
              v-model.number="filters.cantidad_max"
              type="number"
              min="0"
              step="0.01"
              placeholder="Opcional"
              class="w-full bg-gray-950 border border-gray-700 text-white rounded-xl py-3 pl-4 pr-4 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 transition-all placeholder-gray-600"
            />
          </div>
          </div>
        </div>

        <!-- Botones de acción -->
        <div class="flex flex-wrap gap-3 mt-5">
          <button
            @click="applyFilters"
            :disabled="loading"
            class="flex-1 md:flex-none md:px-8 py-3 bg-green-500 hover:bg-green-400 text-gray-950 font-bold rounded-xl transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Aplicar filtros
          </button>
          <button
            @click="resetFilters"
            :disabled="loading"
            class="flex-1 md:flex-none md:px-8 py-3 bg-gray-800 hover:bg-gray-700 text-white font-bold rounded-xl transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Limpiar
          </button>
        </div>
      </div>

      <!-- Error -->
      <div
        v-if="errorMsg"
        class="bg-red-500/10 border border-red-500/50 text-red-400 p-4 rounded-xl mb-6 text-sm text-center"
      >
        {{ errorMsg }}
      </div>

      <!-- Skeleton de carga -->
      <div
        v-if="loading"
        class="flex flex-col gap-3"
        role="status"
        aria-label="Cargando productos"
      >
        <span class="sr-only">Cargando productos...</span>
        <div
          v-for="skeleton in 5"
          :key="skeleton"
          aria-hidden="true"
          class="flex items-center gap-4 bg-gray-900 border border-gray-800 rounded-2xl p-4 md:p-5 animate-pulse"
        >
          <div class="w-20 h-20 md:w-24 md:h-24 shrink-0 rounded-xl bg-gray-800"></div>
          <div class="flex-1 min-w-0 space-y-3">
            <div class="flex flex-wrap gap-2">
              <div class="h-5 w-36 bg-gray-800 rounded"></div>
              <div class="h-5 w-20 bg-gray-800 rounded-lg"></div>
              <div class="h-5 w-36 bg-gray-800 rounded-lg"></div>
            </div>
            <div class="h-4 w-3/4 max-w-md bg-gray-800 rounded"></div>
            <div class="flex gap-4">
              <div class="h-3 w-20 bg-gray-800 rounded"></div>
              <div class="h-3 w-32 bg-gray-800 rounded"></div>
            </div>
          </div>
          <div class="w-5 h-5 shrink-0 bg-gray-800 rounded"></div>
        </div>
      </div>

      <!-- Lista de productos: 1 card por fila -->
      <div v-else-if="productos.length > 0" class="flex flex-col gap-3">
        <div
          v-for="p in productos"
          :key="p.id_servicio"
          class="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden hover:border-green-500/50 transition-colors"
        >
          <div class="flex items-stretch">
            <button
              type="button"
              class="flex-1 min-w-0 flex items-center gap-4 p-4 md:p-5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-green-500"
              :aria-expanded="isProductExpanded(p.id_servicio)"
              :aria-controls="`product-details-${p.id_servicio}`"
              @click="toggleProductDetails(p.id_servicio)"
            >
            <div class="w-20 h-20 md:w-24 md:h-24 shrink-0 rounded-xl overflow-hidden bg-gray-800 flex items-center justify-center">
              <img
                v-if="p.local?.main_image"
                :src="getImageUrl(p.local.main_image)"
                :alt="`Imagen de ${p.nombre}`"
                class="w-full h-full object-cover"
              />
              <svg
                v-else
                xmlns="http://www.w3.org/2000/svg"
                class="w-10 h-10 text-gray-500"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                stroke-width="1.5"
                aria-hidden="true"
              >
                <path stroke-linecap="round" stroke-linejoin="round" d="M3 16.5V6.75A2.25 2.25 0 015.25 4.5h13.5A2.25 2.25 0 0121 6.75v10.5a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 17.25m0-.75 4.5-4.5a2.121 2.121 0 013 0l1.5 1.5m0 0 1.5-1.5a2.121 2.121 0 013 0l4.5 4.5M15 9h.008v.008H15V9z" />
              </svg>
            </div>

            <div class="flex-1 min-w-0">
              <div class="flex items-center gap-2 flex-wrap">
                <h3 class="text-base md:text-lg font-bold text-white">
                  {{ p.nombre }}
                </h3>
                <span
                  v-for="category in getProductCategories(p)"
                  :key="category.key"
                  class="text-xs font-semibold text-green-400 bg-green-500/10 border border-green-500/30 px-2 py-0.5 rounded-lg"
                >
                  {{ category.nombre }}
                </span>
                <span
                  class="inline-flex items-center gap-1.5 text-xs font-semibold px-2 py-0.5 rounded-lg border"
                  :class="getProductWebStatus(p).className"
                >
                  <EstadoDisponibilidadIcono :state="getProductWebStatus(p).icon" class="h-4 w-4" />
                  {{ getProductWebStatus(p).label }}
                </span>
              </div>
              <div
                v-if="p.local?.descripcion"
                class="text-sm text-gray-400 mt-1 line-clamp-2"
                v-html="renderProductDescription(p.local.descripcion)"
              ></div>
              <div class="flex items-center gap-2 mt-2 text-xs text-gray-500">
                <span v-if="p.local">{{ getLocalImages(p).length }} imágenes</span>
                <span v-else>Sin ficha local</span>
              </div>
              <p class="text-sm text-gray-400 mt-1">
                Cantidad total:
                <span class="font-semibold text-green-400">{{ getTotalCantidad(p) }}</span>
              </p>
            </div>

            <svg
              xmlns="http://www.w3.org/2000/svg"
              class="w-5 h-5 shrink-0 text-gray-400 transition-transform"
              :class="{ 'rotate-180': isProductExpanded(p.id_servicio) }"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              stroke-width="2"
              aria-hidden="true"
            >
              <path stroke-linecap="round" stroke-linejoin="round" d="m19 9-7 7-7-7" />
            </svg>
            </button>
            <button
              type="button"
              class="shrink-0 self-center mr-3 rounded-xl border border-gray-700 p-3 text-gray-300 hover:border-green-500 hover:text-green-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500"
              :aria-label="`Editar ${p.nombre}`"
              title="Editar producto"
              @click="openProductEditor(p)"
            >
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m16.862 4.487 1.687-1.687a2.121 2.121 0 0 1 3 3l-1.687 1.687m-3-3L8.25 13.1a4 4 0 0 0-1.06 1.7L6 18l3.2-.8a4 4 0 0 0 1.7-1.06l8.612-8.613m-3-3 3 3" />
              </svg>
            </button>
          </div>

          <div
            v-if="isProductExpanded(p.id_servicio)"
            :id="`product-details-${p.id_servicio}`"
            class="border-t border-gray-800 p-4 md:p-5 space-y-6"
          >
            <section>
              <h4 class="text-sm font-semibold text-white mb-3">Imágenes del producto</h4>
              <div v-if="getLocalImages(p).length" class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                <img
                  v-for="(image, index) in getLocalImages(p)"
                  :key="image.id_imagen || image.id || image.imagen || index"
                  :src="getImageUrl(image.imagen)"
                  :alt="`Imagen ${index + 1} de ${p.nombre}`"
                  class="w-full aspect-square object-cover rounded-xl bg-gray-800"
                  loading="lazy"
                />
              </div>
              <p v-else class="text-sm text-gray-500">No hay imágenes adicionales.</p>
            </section>

            <section>
              <h4 class="text-sm font-semibold text-white mb-3">Disponibilidad por tienda</h4>
              <div v-if="p.local?.disponibles_tienda?.length" class="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div
                  v-for="disponible in p.local.disponibles_tienda"
                  :key="disponible.id_disponible_tienda"
                  class="bg-gray-950 border border-gray-800 rounded-xl p-4"
                >
                  <div class="flex items-start justify-between gap-3">
                    <h5 class="font-semibold text-white">
                      {{ getStoreForAvailability(p, disponible)?.tienda?.nombre || 'Tienda no encontrada' }}
                    </h5>
                    <div class="flex flex-wrap justify-end gap-2">
                      <span
                        class="inline-flex items-center gap-1.5 text-xs font-semibold px-2 py-1 rounded-lg border"
                        :class="getAvailabilityStateClass(disponible.estado)"
                      >
                        <EstadoDisponibilidadIcono :state="disponible.estado" class="h-4 w-4" />
                        {{ getAvailabilityStateLabel(disponible.estado) }}
                      </span>
                      <span
                        class="text-xs font-semibold px-2 py-1 rounded-lg border"
                        :class="disponible.en_oferta ? 'text-amber-300 bg-amber-500/10 border-amber-500/30' : 'text-gray-400 bg-gray-800 border-gray-700'"
                      >
                        {{ disponible.en_oferta ? 'En oferta' : 'Sin oferta' }}
                      </span>
                    </div>
                  </div>
                  <div class="grid grid-cols-3 gap-3 mt-4 text-sm">
                    <div>
                      <p class="text-xs text-gray-500 mb-1">Cantidad</p>
                      <p class="text-green-400 font-semibold">
                        {{ getStoreForAvailability(p, disponible)?.cantidad ?? '—' }}
                      </p>
                    </div>
                    <div>
                      <p class="text-xs text-gray-500 mb-1">CUP</p>
                      <p class="text-white font-semibold">
                        {{ formatCUP(getStoreForAvailability(p, disponible)?.precio_cup) }}
                      </p>
                    </div>
                    <div>
                      <p class="text-xs text-gray-500 mb-1">USD</p>
                      <p class="text-white font-semibold">
                        {{ formatUSD(getStoreForAvailability(p, disponible)?.precio_usd) }}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <p v-else class="text-sm text-gray-500">No hay disponibilidad local registrada.</p>
            </section>
          </div>
        </div>
      </div>

      <!-- Sin resultados -->
      <div v-else class="text-center py-16 bg-gray-900 border border-gray-800 rounded-2xl">
        <p class="text-gray-400">No se encontraron productos con los filtros aplicados.</p>
      </div>

      <!-- Paginación -->
      <div
        v-if="pagination && pagination.totalPages > 1"
        class="mt-8 flex flex-wrap items-center justify-center gap-3"
      >
        <button
          @click="goToPage(pagination.currentPage - 1)"
          :disabled="pagination.currentPage <= 1 || loading"
          class="px-4 py-2 bg-gray-800 hover:bg-gray-700 text-white rounded-xl font-medium disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        >
          Anterior
        </button>
        <span class="text-sm text-gray-400">
          Página {{ pagination.currentPage }} de {{ pagination.totalPages }}
        </span>
        <button
          @click="goToPage(pagination.currentPage + 1)"
          :disabled="pagination.currentPage >= pagination.totalPages || loading"
          class="px-4 py-2 bg-gray-800 hover:bg-gray-700 text-white rounded-xl font-medium disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        >
          Siguiente
        </button>
        <form class="flex items-center gap-2" @submit.prevent="goToPage(pageToGo)">
          <label for="product-page-input" class="sr-only">Ir a la página</label>
          <input
            id="product-page-input"
            v-model.number="pageToGo"
            type="number"
            min="1"
            :max="pagination.totalPages"
            step="1"
            class="h-10 w-20 rounded-lg border border-gray-700 bg-gray-950 px-3 text-center text-sm text-white focus:border-green-500 focus:outline-none focus:ring-1 focus:ring-green-500"
            :disabled="loading"
            aria-label="Número de página"
          />
          <button
            type="submit"
            :disabled="loading || !canGoToPage"
            class="rounded-xl bg-green-500 px-4 py-2 font-semibold text-gray-950 transition-colors hover:bg-green-400 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Ir
          </button>
        </form>
      </div>

      <ModalEditarProducto
        v-if="selectedProduct"
        :key="selectedProduct.id_servicio"
        :product="selectedProduct"
        :categories="categorias"
        :api-base-url="apiBaseUrl"
        :token="getToken() || ''"
        @close="selectedProduct = null"
        @saved="handleProductSaved"
        @auth-error="handleAuthError"
      />
      <ModalImagenesPresentacion
        v-if="presentationImagesModalOpen"
        :api-base-url="apiBaseUrl"
        :token="getToken() || ''"
        @close="presentationImagesModalOpen = false"
        @auth-error="handleAuthError"
      />
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import ModalEditarProducto from '~/components/administrator/ModalEditarProducto.vue'
import ModalImagenesPresentacion from '~/components/administrator/ModalImagenesPresentacion.vue'
import EstadoDisponibilidadIcono from '~/components/administrator/EstadoDisponibilidadIcono.vue'
import { renderProductDescription } from '~/utils/product-description'

useHead({ title: 'Gestión de productos | YBcell' })

const config = useRuntimeConfig()
const apiBaseUrl = config.public.apiBaseUrl
const apiLoginUrl = config.public.apiLoginUrl

const loading = ref(false)
const errorMsg = ref('')
const productos = ref([])
const tiendas = ref([])
const categorias = ref([])
const pagination = ref(null)
const pageToGo = ref(1)
const expandedProductIds = ref([])
const selectedProduct = ref(null)
const presentationImagesModalOpen = ref(false)
const additionalFiltersVisible = ref(false)
const categoriesLoading = ref(false)
const categorySaving = ref(false)
const categoryErrorMsg = ref('')
const categoryName = ref('')
const editingCategoryId = ref(null)
const selectedParentIds = ref([])
const preservedSubcategoryIds = ref([])

const filters = reactive({
  nombre: '',
  codigo: '',
  categoria: '',
  descripcion: '',
  esvendible: '',
  en_oferta: '',
  estado: '',
  id_tienda: '',
  cantidad_min: '',
  cantidad_max: ''
})

const limit = 10
const canGoToPage = computed(() => (
  Number.isInteger(pageToGo.value) &&
  Boolean(pagination.value) &&
  pageToGo.value >= 1 &&
  pageToGo.value <= Number(pagination.value.totalPages) &&
  pageToGo.value !== Number(pagination.value.currentPage)
))

const openProductEditor = (producto) => {
  selectedProduct.value = producto
}

const getCategoryId = (category) => {
  const id = category?.id_categoria ?? category?.id
  if (id === null || id === undefined || id === '') return null
  const numericId = Number(id)
  return Number.isFinite(numericId) ? numericId : id
}
const hierarchicalCategories = computed(() => {
  const categoriesById = new Map(categorias.value.map((category) => [
    String(getCategoryId(category)),
    category
  ]))
  const visited = new Set()
  const result = []
  const appendCategory = (category, depth) => {
    const id = getCategoryId(category)
    const key = id === null ? `name:${category.nombre}` : String(id)
    if (visited.has(key)) return
    visited.add(key)
    result.push({
      category,
      optionLabel: `${'— '.repeat(depth)}${category.nombre}`,
      depth
    })
    const children = Array.isArray(category.subcategorias) ? category.subcategorias : []
    children.forEach((child) => {
      const resolvedChild = categoriesById.get(String(getCategoryId(child)))
      if (resolvedChild) appendCategory(resolvedChild, depth + 1)
    })
  }
  categorias.value
    .filter((category) => !Array.isArray(category.categorias_padre) || category.categorias_padre.length === 0)
    .forEach((category) => appendCategory(category, 0))
  categorias.value.forEach((category) => appendCategory(category, 0))
  return result
})

const availableCategories = computed(() => hierarchicalCategories.value.filter(({ category }) => (
  String(getCategoryId(category)) !== String(editingCategoryId.value)
)))

const sortedCategories = computed(() => [...categorias.value].sort((a, b) => (
  String(a.nombre || '').localeCompare(String(b.nombre || ''), 'es', { sensitivity: 'base' })
)))

const selectedParentCategories = computed(() => hierarchicalCategories.value.filter(({ category }) => (
  selectedParentIds.value.some((id) => String(id) === String(getCategoryId(category)))
)))

const addParentCategory = (event) => {
  const rawId = event.target.value
  event.target.value = ''
  if (rawId === '') return
  const id = Number(rawId)
  if (!Number.isFinite(id)) return
  if (selectedParentIds.value.some((selectedId) => String(selectedId) === String(id))) return
  selectedParentIds.value = [...selectedParentIds.value, id]
}

const removeParentCategory = (id) => {
  selectedParentIds.value = selectedParentIds.value.filter((selectedId) => String(selectedId) !== String(id))
}

const getRelationNames = (category, relation) => (
  Array.isArray(category?.[relation])
    ? category[relation].map((item) => item?.nombre).filter(Boolean)
    : []
)

const getCategoryRelations = (category, relation) => {
  const relations = category?.[relation]
  return Array.isArray(relations) ? relations : relations ? [relations] : []
}

const getCategoryChildNames = (category) => {
  const parentId = getCategoryId(category)
  const categoriesById = new Map(categorias.value.map((item) => [
    String(getCategoryId(item)),
    item
  ]))
  const children = new Map()
  const addChild = (child) => {
    const id = getCategoryId(child)
    const resolved = id === null ? child : categoriesById.get(String(id)) || child
    const resolvedId = getCategoryId(resolved)
    const key = resolvedId === null
      ? `name:${resolved?.nombre || ''}`
      : `id:${resolvedId}`
    if (resolved?.nombre) children.set(key, resolved.nombre)
  }

  getCategoryRelations(category, 'categorias_padre').forEach(addChild)
  if (parentId !== null) {
    categorias.value.forEach((candidate) => {
      const parentIds = getCategoryRelations(candidate, 'subcategorias').map(getCategoryId)
      if (parentIds.some((id) => String(id) === String(parentId))) addChild(candidate)
    })
  }
  return [...children.values()]
}

const getProductCategories = (product) => {
  const productCategories = Array.isArray(product.categorias)
    ? product.categorias
    : Array.isArray(product.local?.categorias)
      ? product.local.categorias
      : []

  const categories = productCategories
    .map((category, index) => {
      const name = typeof category === 'string' ? category : category?.nombre
      if (!name) return null
      return {
        key: `${getCategoryId(category) ?? name}-${index}`,
        nombre: name
      }
    })
    .filter(Boolean)

  if (categories.length) return categories
  const legacyCategory = product.categoria?.nombre || product.categoria
  return legacyCategory ? [{ key: `legacy-${legacyCategory}`, nombre: legacyCategory }] : []
}

const handleProductSaved = async () => {
  selectedProduct.value = null
  await loadProductos(pagination.value?.currentPage || 1)
}

const isProductExpanded = (productId) => expandedProductIds.value.includes(productId)

const toggleProductDetails = (productId) => {
  expandedProductIds.value = isProductExpanded(productId)
    ? expandedProductIds.value.filter((id) => id !== productId)
    : [...expandedProductIds.value, productId]
}

const getImageUrl = (imageUrl) => {
  if (!imageUrl) return ''
  return new URL(imageUrl, `${apiBaseUrl.replace(/\/+$/, '')}/`).toString()
}

const getLocalImages = (producto) => (
  Array.isArray(producto.local?.imagenes) ? producto.local.imagenes : []
)

const getToken = () => {
  if (!import.meta.client) return null
  return localStorage.getItem('ybcell_token')
}

const authHeaders = () => {
  const token = getToken()
  return token ? { Authorization: `Bearer ${token}` } : {}
}

const loadCategories = async () => {
  categoriesLoading.value = true
  categoryErrorMsg.value = ''

  try {
    const response = await $fetch(`${apiBaseUrl}/categorias`, { headers: authHeaders() })
    const categoryList = Array.isArray(response) ? response : response?.data
    if (!Array.isArray(categoryList)) {
      throw new Error('La respuesta de categorías no tiene el formato esperado.')
    }
    categorias.value = categoryList
  } catch (error) {
    if (await handleAuthError(error)) return
    console.error('Error cargando categorías:', error)
    categoryErrorMsg.value =
      error?.data?.message ||
      error?.message ||
      'No se pudieron cargar las categorías.'
  } finally {
    categoriesLoading.value = false
  }
}

const saveCategory = async () => {
  const name = categoryName.value.trim()
  if (!name) return

  categorySaving.value = true
  categoryErrorMsg.value = ''
  try {
    const isEditing = editingCategoryId.value !== null
    await $fetch(
      isEditing
        ? `${apiBaseUrl}/categorias/${encodeURIComponent(editingCategoryId.value)}`
        : `${apiBaseUrl}/categorias`,
      {
        method: isEditing ? 'PUT' : 'POST',
        headers: authHeaders(),
        body: {
          nombre: name,
          subcategorias: preservedSubcategoryIds.value.map(Number).filter(Number.isFinite),
          categorias_padre: selectedParentIds.value.map(Number).filter(Number.isFinite)
        }
      }
    )
    categoryName.value = ''
    editingCategoryId.value = null
    selectedParentIds.value = []
    preservedSubcategoryIds.value = []
    await loadCategories()
  } catch (error) {
    if (await handleAuthError(error)) return
    console.error('Error guardando categoría:', error)
    categoryErrorMsg.value =
      error?.data?.message ||
      error?.message ||
      'No se pudo guardar la categoría.'
  } finally {
    categorySaving.value = false
  }
}

const editCategory = (category) => {
  editingCategoryId.value = getCategoryId(category)
  categoryName.value = category.nombre
  selectedParentIds.value = (Array.isArray(category.categorias_padre) ? category.categorias_padre : [])
    .map(getCategoryId)
    .filter((id) => id !== null && id !== undefined)
  preservedSubcategoryIds.value = (Array.isArray(category.subcategorias) ? category.subcategorias : [])
    .map(getCategoryId)
    .filter((id) => id !== null && id !== undefined)
  categoryErrorMsg.value = ''
}

const cancelCategoryEdit = () => {
  editingCategoryId.value = null
  categoryName.value = ''
  selectedParentIds.value = []
  preservedSubcategoryIds.value = []
  categoryErrorMsg.value = ''
}

const deleteCategory = async (category) => {
  if (!window.confirm(`¿Eliminar la categoría "${category.nombre}"?`)) return

  categorySaving.value = true
  categoryErrorMsg.value = ''
  try {
    await $fetch(
      `${apiBaseUrl}/categorias/${encodeURIComponent(getCategoryId(category))}`,
      { method: 'DELETE', headers: authHeaders() }
    )
    if (String(editingCategoryId.value) === String(getCategoryId(category))) {
      cancelCategoryEdit()
    }
    await loadCategories()
  } catch (error) {
    if (await handleAuthError(error)) return
    console.error('Error eliminando categoría:', error)
    categoryErrorMsg.value =
      error?.data?.message ||
      error?.message ||
      'No se pudo eliminar la categoría.'
  } finally {
    categorySaving.value = false
  }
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
  const status =
    error?.status ||
    error?.statusCode ||
    error?.response?.status ||
    error?.data?.statusCode
  if (status === 401) {
    await redirectToLogin()
    return true
  }
  return false
}

const loadTiendas = async () => {
  try {
    const response = await $fetch(`${apiLoginUrl}/tienda/filter?limit=1000&page=1`, {
      headers: authHeaders()
    })
    tiendas.value = response.data || []
  } catch (error) {
    if (await handleAuthError(error)) return
    console.error('Error cargando tiendas:', error)
    errorMsg.value = 'No se pudieron cargar las tiendas.'
  }
}

const loadProductos = async (page = 1) => {
  loading.value = true
  errorMsg.value = ''

  try {
    const params = new URLSearchParams()
    params.set('limit', String(limit))
    params.set('page', String(page))

    if (filters.nombre) params.set('nombre', filters.nombre)
    if (filters.codigo) params.set('codigo', filters.codigo)
    if (filters.categoria) params.set('categoria', filters.categoria)
    if (filters.descripcion) params.set('descripcion', filters.descripcion)
    if (filters.esvendible !== '') params.set('esvendible', filters.esvendible)
    if (filters.en_oferta !== '') params.set('en_oferta', filters.en_oferta)
    if (filters.estado) params.set('estado', filters.estado)
    if (filters.id_tienda !== '' && filters.id_tienda !== null) {
      params.set('id_tienda', String(filters.id_tienda))
    }
    if (
      filters.cantidad_min !== '' &&
      filters.cantidad_min !== null &&
      !isNaN(filters.cantidad_min)
    ) {
      params.set('cantidad_min', String(filters.cantidad_min))
    }
    if (
      filters.cantidad_max !== '' &&
      filters.cantidad_max !== null &&
      !isNaN(filters.cantidad_max)
    ) {
      params.set('cantidad_max', String(filters.cantidad_max))
    }

    const response = await $fetch(
      `${apiBaseUrl}/productos?${params.toString()}`,
      { headers: authHeaders() }
    )

    productos.value = response.data || []
    pagination.value = response.pagination || null
    const currentPage = Number(pagination.value?.currentPage)
    pageToGo.value = Number.isInteger(currentPage) && currentPage > 0
      ? currentPage
      : Number(page)
  } catch (error) {
    if (await handleAuthError(error)) return
    console.error('Error cargando productos:', error)
    errorMsg.value =
      error?.data?.message ||
      error?.message ||
      'Error de conexión con el servidor.'
    productos.value = []
    pagination.value = null
  } finally {
    loading.value = false
  }
}

const applyFilters = () => loadProductos(1)

const resetFilters = () => {
  filters.nombre = ''
  filters.codigo = ''
  filters.categoria = ''
  filters.descripcion = ''
  filters.esvendible = ''
  filters.en_oferta = ''
  filters.estado = ''
  filters.id_tienda = ''
  filters.cantidad_min = ''
  filters.cantidad_max = ''
  loadProductos(1)
}

const goToPage = (page) => {
  if (!pagination.value) return
  const targetPage = Number(page)
  if (
    !Number.isInteger(targetPage) ||
    targetPage < 1 ||
    targetPage > Number(pagination.value.totalPages)
  ) return
  loadProductos(targetPage)
}

const getStoreForAvailability = (producto, disponible) => (
  (producto.tiendas_servicio || []).find(
    (tiendaServicio) =>
      String(tiendaServicio.id_servicio_tienda) === String(disponible.id_servicio_tienda)
  )
)

const getTotalCantidad = (producto) => (
  (producto.tiendas_servicio || [])
    .reduce((total, tiendaServicio) => total + (parseFloat(tiendaServicio.cantidad) || 0), 0)
    .toFixed(2)
)

const getAvailabilityStateLabel = (state) => {
  const normalizedState = String(state || '').trim().toLowerCase()
  if (normalizedState === 'disponible') return 'Disponible'
  if (normalizedState === 'agotado') return 'Agotado'
  if (normalizedState === 'no visible') return 'No Visible'
  return state || 'Sin estado'
}

const getAvailabilityStateClass = (state) => {
  const normalizedState = String(state || '').trim().toLowerCase()
  if (normalizedState === 'disponible') return 'text-green-300 bg-green-500/10 border-green-500/30'
  if (normalizedState === 'agotado') return 'text-red-300 bg-red-500/10 border-red-500/30'
  if (normalizedState === 'no visible') return 'text-gray-400 bg-gray-800 border-gray-700'
  return 'text-gray-400 bg-gray-800 border-gray-700'
}

const formatCUP = (value) => {
  if (value == null) return '—'
  return Number(value).toLocaleString('es-CU', { maximumFractionDigits: 2 })
}

const formatUSD = (value) => {
  if (value == null) return '—'
  return Number(value).toFixed(2)
}

const getProductWebStatus = (producto) => {
  if (!producto.local) {
    return {
      label: 'No registrado en esta Web',
      icon: 'No registrado',
      className: 'text-gray-400 bg-gray-800 border-gray-700'
    }
  }

  const states = (Array.isArray(producto.local.disponibles_tienda)
    ? producto.local.disponibles_tienda
    : [])
    .map((disponible) => String(disponible.estado || '').trim().toLowerCase())

  if (states.includes('disponible')) {
    return {
      label: 'Disponible en alguna tienda',
      icon: 'Disponible',
      className: 'text-green-300 bg-green-500/10 border-green-500/30'
    }
  }

  if (states.includes('agotado')) {
    return {
      label: 'Agotado en todas las tiendas',
      icon: 'Agotado',
      className: 'text-red-300 bg-red-500/10 border-red-500/30'
    }
  }

  return {
    label: 'No visible en esta Web',
    icon: 'No Visible',
    className: 'text-gray-400 bg-gray-800 border-gray-700'
  }
}

onMounted(async () => {
  if (!getToken()) {
    await redirectToLogin()
    return
  }
  await loadCategories()
  await loadTiendas()
  await loadProductos(1)
})
</script>