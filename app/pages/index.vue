<!-- app/pages/index.vue -->
<template>
  <div class="container mx-auto px-2 py-3 md:px-4 md:py-6">
    <section
      class="presentation-hero relative isolate mb-8 flex min-h-[min(78svh,52rem)] touch-pan-y flex-col overflow-hidden rounded-[2rem] border border-gray-800 bg-[#030712] shadow-[0_0_60px_rgba(74,222,128,0.12)] md:mb-10 md:min-h-[min(82svh,56rem)]"
      aria-label="Presentación de YBcell"
      @mouseenter="presentationCarouselPaused = true"
      @mouseleave="presentationCarouselPaused = false"
      @focusin="presentationCarouselPaused = true"
      @focusout="presentationCarouselPaused = false"
      @touchstart.passive="handlePresentationTouchStart"
      @touchend.passive="handlePresentationTouchEnd"
      @touchcancel="presentationCarouselPaused = false"
    >
      <div class="absolute inset-0 bg-gradient-to-br from-green-500/20 via-gray-950 to-blue-500/20">
        <img
          v-if="presentationImagesReady && presentationImages.length"
          :src="presentationImages[presentationImageIndex]"
          :alt="`Imagen de presentación ${presentationImageIndex + 1}`"
          class="h-full w-full object-cover object-[78%_center] opacity-85 sm:object-[76%_center] md:object-[72%_center]"
          fetchpriority="high"
          decoding="async"
        />
      </div>
      <div
        class="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/55 to-gray-950/10"
        style="-webkit-mask-image: linear-gradient(to right, black 0%, transparent 100%); mask-image: linear-gradient(to right, black 0%, transparent 100%);"
      ></div>
      <div class="absolute inset-0 bg-gradient-to-r from-gray-950/50 via-transparent to-transparent"></div>

      <div class="relative z-10 flex min-h-[inherit] flex-1 flex-col p-5 sm:p-8 md:p-10 lg:p-12">
        <nav class="hidden" aria-label="Accesos rápidos">
          <NuxtLink
            to="/servicios"
            class="inline-flex min-h-10 items-center rounded-full border border-white/20 bg-gray-950/45 px-4 py-2 text-sm font-semibold text-white backdrop-blur-md transition-colors hover:border-blue-300 hover:bg-blue-500/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-300"
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="mr-2 h-5 w-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 001.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
              <circle cx="12" cy="12" r="3" stroke-width="2" />
            </svg>
            Servicios
          </NuxtLink>
          <NuxtLink
            to="/quienes-somos"
            class="inline-flex min-h-10 items-center rounded-full border border-white/20 bg-gray-950/45 px-4 py-2 text-sm font-semibold text-white backdrop-blur-md transition-colors hover:border-purple-300 hover:bg-purple-500/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-300"
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="mr-2 h-5 w-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
            Quiénes somos
          </NuxtLink>
          <NuxtLink
            to="/ubicacion"
            class="inline-flex min-h-10 items-center rounded-full border border-white/20 bg-gray-950/45 px-4 py-2 text-sm font-semibold text-white backdrop-blur-md transition-colors hover:border-green-300 hover:bg-green-500/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-green-300"
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="mr-2 h-5 w-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            Ubicación
          </NuxtLink>
        </nav>

        <div class="my-auto max-w-3xl py-8 sm:py-12">
          <h1 class="text-4xl font-black leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl">
            Catálogo
            <span class="bg-gradient-to-r from-green-300 via-green-400 to-blue-400 bg-clip-text text-transparent">
              YBcell
            </span>
          </h1>
          <div class="mt-6 flex flex-wrap gap-3 sm:mt-8">
            <button
              type="button"
              class="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-green-400 px-6 py-3 font-bold text-gray-950 shadow-[0_0_24px_rgba(74,222,128,0.3)] transition-colors hover:bg-green-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-gray-950"
              @click="scrollToCatalog"
            >
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6Zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6ZM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2Zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2Z" />
              </svg>
              Explorar catálogo
            </button>
          </div>
        </div>

        <div class="flex min-h-10 items-end justify-between gap-4">
          <p
            v-if="presentationImagesError"
            class="max-w-md text-sm text-red-200"
            role="alert"
          >
            {{ presentationImagesError }}
            <button type="button" class="ml-2 underline hover:text-white" @click="loadPresentationImages">
              Reintentar
            </button>
          </p>
          <div
            v-if="presentationImages.length > 1"
            class="flex items-center gap-2"
            role="group"
            aria-label="Seleccionar imagen de presentación"
          >
            <button
              v-for="(image, index) in presentationImages"
              :key="`${index}-${image}`"
              type="button"
              class="h-2.5 rounded-full transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-green-300 focus-visible:ring-offset-2 focus-visible:ring-offset-gray-950"
              :class="index === presentationImageIndex ? 'w-8 bg-green-400' : 'w-2.5 bg-white/50 hover:bg-white/80'"
              :aria-label="`Mostrar imagen de presentación ${index + 1}`"
              :aria-current="index === presentationImageIndex ? 'true' : undefined"
              @click="presentationImageIndex = index"
            ></button>
          </div>
          <div v-if="presentationImages.length > 1" class="flex items-center gap-2">
            <button
              type="button"
              class="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-gray-950/40 text-white backdrop-blur-md transition-colors hover:border-green-300 hover:text-green-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-green-300"
              aria-label="Ver imagen de presentación anterior"
              @click="movePresentationImage(-1)"
            >
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m15 19-7-7 7-7" />
              </svg>
            </button>
            <button
              type="button"
              class="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-gray-950/40 text-white backdrop-blur-md transition-colors hover:border-green-300 hover:text-green-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-green-300"
              aria-label="Ver imagen de presentación siguiente"
              @click="movePresentationImage(1)"
            >
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m9 5 7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>

    <nav class="mb-8 grid grid-cols-3 gap-2 md:mb-10" aria-label="Accesos rápidos">
      <NuxtLink
        to="/servicios"
        class="quick-nav-link quick-nav-link--services group flex min-w-0 flex-col items-center justify-center gap-1 rounded-xl border border-gray-700 bg-gray-900 px-1.5 py-2 text-[10px] font-semibold text-gray-200 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-400 hover:bg-gray-800 hover:text-blue-200 hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-300 sm:flex-row sm:gap-2 sm:px-4 sm:py-3 sm:text-sm"
      >
        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 shrink-0 text-blue-400 transition-transform group-hover:scale-110" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31-.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 2.37-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543-.826-2.37 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <circle cx="12" cy="12" r="3" stroke-width="2" />
        </svg>
        <span class="whitespace-nowrap">Servicios</span>
      </NuxtLink>
      <NuxtLink
        to="/quienes-somos"
        class="quick-nav-link quick-nav-link--about group flex min-w-0 flex-col items-center justify-center gap-1 rounded-xl border border-gray-700 bg-gray-900 px-1.5 py-2 text-[10px] font-semibold text-gray-200 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-purple-400 hover:bg-gray-800 hover:text-purple-200 hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-300 sm:flex-row sm:gap-2 sm:px-4 sm:py-3 sm:text-sm"
      >
        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 shrink-0 text-purple-400 transition-transform group-hover:scale-110" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
        <span class="whitespace-nowrap">Quiénes somos</span>
      </NuxtLink>
      <NuxtLink
        to="/ubicacion"
        class="quick-nav-link quick-nav-link--location group flex min-w-0 flex-col items-center justify-center gap-1 rounded-xl border border-gray-700 bg-gray-900 px-1.5 py-2 text-[10px] font-semibold text-gray-200 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-green-400 hover:bg-gray-800 hover:text-green-200 hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-green-300 sm:flex-row sm:gap-2 sm:px-4 sm:py-3 sm:text-sm"
      >
        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 shrink-0 text-green-400 transition-transform group-hover:scale-110" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
        <span class="whitespace-nowrap">Ubicación</span>
      </NuxtLink>
    </nav>

    <section
      v-if="productosEnOferta.length || offerErrorMsg"
      class="relative z-10 mb-8 scroll-mt-24 md:mb-10"
      id="ofertas"
      aria-label="Productos en oferta"
      @mouseenter="offerCarouselPaused = true"
      @mouseleave="offerCarouselPaused = false"
      @focusin="offerCarouselPaused = true"
      @focusout="offerCarouselPaused = false"
    >
      <div class="mb-4 flex items-center justify-between gap-4">
        <div>
          <h2 class="text-xl font-bold text-white md:text-2xl">Ofertas destacadas</h2>
          <p class="mt-1 text-sm text-gray-400">Aprovecha nuestros productos en oferta.</p>
        </div>
        <div v-if="offerCarouselPageCount > 1" class="flex shrink-0 gap-2">
          <button
            type="button"
            class="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gray-700 bg-gray-900 text-gray-200 transition-colors hover:border-green-500 hover:text-green-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500"
            aria-label="Ver ofertas anteriores"
            @click="moveOfferCarousel(-1)"
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m15 19-7-7 7-7" />
            </svg>
          </button>
          <button
            type="button"
            class="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gray-700 bg-gray-900 text-gray-200 transition-colors hover:border-green-500 hover:text-green-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500"
            aria-label="Ver ofertas siguientes"
            @click="moveOfferCarousel(1)"
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m9 5 7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>

      <p v-if="offerErrorMsg" class="mb-3 text-sm text-red-300" role="alert">
        {{ offerErrorMsg }}
      </p>

      <div
        v-if="productosEnOferta.length"
        ref="offerCarouselViewport"
        class="touch-pan-y overflow-hidden"
        @touchstart.passive="handleOfferTouchStart"
        @touchend.passive="handleOfferTouchEnd"
        @touchcancel="offerCarouselPaused = false"
      >
        <div
          ref="offerCarouselTrack"
          class="flex gap-4"
          :style="{
            transform: `translate3d(-${offerCarouselIndex * offerCarouselStep}px, 0, 0)`,
            transition: offerCarouselTransition ? 'transform 500ms cubic-bezier(0.22, 1, 0.36, 1)' : 'none'
          }"
        >
          <article
            v-for="(producto, index) in productosEnOferta"
            :key="`${index}-${producto.id}`"
            class="w-[calc(50%_-_0.5rem)] shrink-0 overflow-hidden rounded-xl border border-red-500/25 bg-gray-900 transition-colors hover:border-red-400/60 sm:w-[32%] md:w-[25%] lg:w-[21%]"
          >
            <button
              type="button"
              class="group flex h-full min-h-52 w-full flex-col items-center gap-2 p-2.5 text-center focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-green-500 sm:min-h-56 sm:p-3 md:min-h-64 md:gap-3 md:p-4"
              :aria-label="`Ver detalles de ${producto.nombre}, en oferta`"
              @click="openProductDetails(producto)"
            >
              <h3 class="line-clamp-2 min-h-9 w-full text-xs font-semibold leading-snug text-white transition-colors group-hover:text-green-300 sm:text-sm md:min-h-12 md:text-base">
                {{ producto.nombre }}
              </h3>
              <div class="relative flex min-h-0 w-full flex-1 items-center justify-center overflow-hidden rounded-lg bg-gray-800 p-2 sm:p-3">
                <span
                  v-if="producto.imagen && index < offerCarouselIndex + offerCarouselVisibleCount * 2 && (!productImagesReady || !isOfferImageLoaded(producto.id)) && !hasOfferImageError(producto.id)"
                  class="absolute h-7 w-7 animate-spin rounded-full border-2 border-gray-600 border-t-green-400"
                  role="status"
                  aria-label="Cargando imagen"
                ></span>
                <img
                  v-if="producto.imagen && productImagesReady && !hasOfferImageError(producto.id)"
                  :src="producto.imagen"
                  :alt="producto.nombre"
                  class="h-full max-h-28 w-full object-contain transition-transform duration-300 group-hover:scale-110 sm:max-h-32 md:max-h-40"
                  :loading="index < offerCarouselIndex + offerCarouselVisibleCount * 2 ? 'eager' : 'lazy'"
                  :fetchpriority="index === 0 ? 'high' : 'auto'"
                  decoding="async"
                  @load="markOfferImageLoaded(producto.id)"
                  @error="markOfferImageLoaded(producto.id, true)"
                />
                <span v-if="hasOfferImageError(producto.id)" class="text-xs text-gray-500">Imagen no disponible</span>
                <span v-else-if="!producto.imagen" class="text-xs text-gray-500">Sin imagen</span>
                <span class="absolute left-1 top-1 rounded-full bg-gradient-to-r from-red-500 to-pink-500 px-1.5 py-0.5 text-[9px] font-bold text-white md:text-[10px]">
                  OFERTA
                </span>
              </div>
              <div class="mt-auto min-h-8 w-full border-t border-gray-800 pt-2">
                <p v-if="producto.precioCUP" class="line-clamp-1 text-xs font-bold text-blue-300 sm:text-sm md:text-base">
                  {{ producto.precioCUP }}
                </p>
                <p v-else-if="producto.precioUSD" class="line-clamp-1 text-xs font-bold text-blue-300 sm:text-sm md:text-base">
                  {{ producto.precioUSD }}
                </p>
              </div>
            </button>
          </article>
        </div>
      </div>
      <div
        v-if="offerCarouselPageCount > 1"
        class="mt-3 flex w-full gap-1.5"
        role="progressbar"
        :aria-label="`Ofertas, grupo ${offerCarouselPageIndex + 1} de ${offerCarouselPageCount}`"
        :aria-valuemin="1"
        :aria-valuemax="offerCarouselPageCount"
        :aria-valuenow="offerCarouselPageIndex + 1"
      >
        <span
          v-for="segment in offerCarouselPageCount"
          :key="`${segment}-${offerCarouselProgressCycle}`"
          class="h-1.5 flex-1 overflow-hidden rounded-full bg-gray-700"
          aria-hidden="true"
        >
          <span
            class="block h-full rounded-full bg-gradient-to-r from-green-400 to-blue-400"
            :class="[
              segment - 1 < offerCarouselPageIndex ? 'w-full' : '',
              segment - 1 === offerCarouselPageIndex
                ? ['offer-progress-fill', { 'offer-progress-paused': offerCarouselPaused }]
                : 'w-0'
            ]"
          ></span>
        </span>
      </div>
    </section>

    <!-- Barra de Búsqueda -->
    <div id="catalogo" class="max-w-2xl mx-auto mb-6 md:mb-8 relative z-20 scroll-mt-24">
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

    <!-- Categorías padre y sus subcategorías -->
    <div class="relative z-20 mb-10 flex flex-col items-center">
      <div class="w-full max-w-5xl">
        <div class="flex flex-wrap justify-center gap-2 md:gap-3" role="radiogroup" aria-label="Categorías principales">
          <label
            v-for="category in categoriasPadre"
            :key="category.key"
            class="relative flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-colors focus-within:ring-2 focus-within:ring-green-500 focus-within:ring-offset-2 focus-within:ring-offset-gray-950"
            :class="[
              categoriaPadreActiva === category.key
                ? 'border-green-500 bg-green-500 text-gray-950 shadow-[0_0_15px_rgba(74,222,128,0.2)]'
                : 'border-gray-700 bg-gray-900 text-gray-300 hover:border-green-500 hover:text-green-300'
            ]"
          >
            <input
              type="checkbox"
              class="peer sr-only"
              role="radio"
              :value="category.key"
              :checked="categoriaPadreActiva === category.key"
              :aria-checked="categoriaPadreActiva === category.key"
              :aria-controls="categoriaPadreActiva === category.key ? 'subcategory-list' : undefined"
              @change="toggleParentCategory(category)"
            />
            <span>{{ category.label }}</span>
          </label>
        </div>

        <Transition name="category-panel" mode="out-in">
          <div
            v-if="categoriaPadreActiva !== null"
            :key="categoriaPadreActiva"
            id="subcategory-list"
            class="mt-4 overflow-hidden"
            role="group"
            :aria-label="`Subcategorías de ${categoriaPadreActivaLabel}`"
          >
            <div class="rounded-xl border border-gray-800 bg-gray-900/70 p-4">
              <p class="mb-3 text-center text-xs font-semibold uppercase tracking-wider text-gray-500">
                Subcategorías
              </p>
              <div class="flex flex-wrap justify-center gap-2">
                <button
                  type="button"
                  :aria-pressed="subcategoriasSeleccionadas.size === 0"
                  :class="[
                    'min-h-10 rounded-full border px-3 py-1.5 text-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500',
                    subcategoriasSeleccionadas.size === 0
                      ? 'border-green-500/70 bg-green-500/15 text-green-300'
                      : 'border-gray-700 bg-gray-800/70 text-gray-300 hover:border-green-500 hover:text-green-300'
                  ]"
                  @click="clearSubcategorySelection"
                >
                  Todos
                </button>
                <button
                  v-for="category in subcategoriasActivas"
                  :key="category.key"
                  type="button"
                  :aria-pressed="subcategoriasSeleccionadas.has(category.key)"
                  :style="{ marginInlineStart: `${category.depth * 0.75}rem` }"
                  :class="[
                    'min-h-10 rounded-full border px-3 py-1.5 text-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500',
                    subcategoriasSeleccionadas.has(category.key)
                      ? 'border-green-500/70 bg-green-500/15 text-green-300'
                      : 'border-gray-700 bg-gray-800/70 text-gray-300 hover:border-green-500 hover:text-green-300'
                  ]"
                  @click="toggleSubcategory(category)"
                >
                  {{ category.label }}
                </button>
              </div>
            </div>
          </div>
        </Transition>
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
      <article
        v-for="(producto, index) in productosFiltrados"
        :key="producto.id"
        class="group flex flex-col overflow-hidden rounded-xl border border-gray-800 bg-gray-900 transition-all duration-300 hover:border-green-500/50 hover:shadow-[0_0_30px_rgba(74,222,128,0.15)] md:rounded-2xl"
      >
        <div class="relative">
        <button
          type="button"
          class="block w-full cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-green-500"
          :aria-label="`Ver detalles de ${producto.nombre}`"
          @click="openProductDetails(producto)"
        >
          <!-- Imagen -->
          <div class="relative flex h-36 w-full items-center justify-center overflow-hidden bg-gray-800 p-2 md:h-64 md:p-6">
          <div
            v-if="producto.imagen && (!productImagesReady || !isImageLoaded(producto.id)) && !hasImageError(producto.id)"
            class="absolute inset-0 flex items-center justify-center bg-gray-800/80"
            role="status"
            :aria-label="`Cargando imagen de ${producto.nombre}`"
          >
            <span class="h-8 w-8 animate-spin rounded-full border-2 border-gray-600 border-t-green-400" aria-hidden="true"></span>
          </div>
          <img
            v-if="producto.imagen && productImagesReady && !hasImageError(producto.id)"
            :src="producto.imagen" 
            :alt="producto.nombre"
            :loading="index < 4 ? 'eager' : 'lazy'"
            :fetchpriority="producto === priorityImageProduct ? 'high' : 'auto'"
            decoding="async"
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

          </div>
        </button>

        <span
          v-if="getExtraImageCount(producto) > 0"
          class="absolute bottom-2 left-2 z-20 inline-flex items-center gap-1 rounded-full border border-gray-700 bg-gray-950/90 px-2 py-1 text-[10px] font-semibold text-white backdrop-blur-sm md:bottom-4 md:left-4 md:gap-1.5 md:px-3 md:py-1.5 md:text-xs"
          role="img"
          :aria-label="`${getExtraImageCount(producto)} fotos extra en la galería`"
        >
          <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 text-blue-300 md:h-5 md:w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8.25A2.25 2.25 0 0 1 5.25 6h1.386c.31 0 .604-.13.814-.357l.75-.81A2.25 2.25 0 0 1 9.85 4.1h4.3a2.25 2.25 0 0 1 1.65.733l.75.81c.21.227.503.357.813.357h1.387A2.25 2.25 0 0 1 21 8.25v9a2.25 2.25 0 0 1-2.25 2.25H5.25A2.25 2.25 0 0 1 3 17.25v-9Z" />
            <circle cx="12" cy="12.75" r="3.25" stroke-width="2" />
          </svg>
          <span class="md:hidden">+{{ getExtraImageCount(producto) }}</span>
          <span class="hidden md:inline">+{{ getExtraImageCount(producto) }} fotos extra</span>
        </span>

        <div class="hidden">
          <a
            v-if="!sellerCode || getContactSellerForProduct(producto)"
            :href="getWhatsAppUrl(producto)"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex h-9 w-9 items-center justify-center rounded-full border border-green-400/30 bg-gray-950/90 text-green-400 shadow-lg backdrop-blur-sm transition-colors hover:bg-green-500 hover:text-gray-950 focus:outline-none focus-visible:ring-2 focus-visible:ring-green-400 md:h-11 md:w-11"
            :aria-label="`Consultar ${producto.nombre} por WhatsApp`"
            @click.stop
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
            </svg>
          </a>
          <button
            type="button"
            class="inline-flex h-9 w-9 items-center justify-center rounded-full border border-blue-400/30 bg-gray-950/90 text-blue-300 shadow-lg backdrop-blur-sm transition-colors hover:bg-blue-500 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 md:h-11 md:w-11"
            :aria-label="`Compartir ${producto.nombre}`"
            @click.stop="shareProduct(producto)"
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7.5 12 16.5 6m-9 6 9 6M18 7.5a2.25 2.25 0 1 0 0-4.5 2.25 2.25 0 0 0 0 4.5ZM6 14.25a2.25 2.25 0 1 0 0-4.5 2.25 2.25 0 0 0 0 4.5Zm12 7.5a2.25 2.25 0 1 0 0-4.5 2.25 2.25 0 0 0 0 4.5Z" />
            </svg>
          </button>
        </div>
        </div>

        <div class="flex w-full flex-grow flex-col p-3 md:p-6">
          <div
            v-if="producto.categorias.length"
            class="mb-2 flex flex-wrap justify-end gap-1"
            role="group"
            :aria-label="`Categorías: ${producto.categorias.join(', ')}`"
          >
            <span
              v-for="category in producto.categorias"
              :key="category"
              class="max-w-full truncate rounded-full border border-gray-700 bg-gray-800 px-1.5 py-0.5 text-[9px] font-medium leading-tight text-gray-200 md:text-[10px]"
              :title="category"
            >
              {{ category }}
            </span>
          </div>
          <button
            type="button"
            class="mb-3 w-full cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-green-500"
            :aria-label="`Ver detalles de ${producto.nombre}`"
            @click="openProductDetails(producto)"
          >
            <h3 class="min-h-[2.5rem] break-words text-xs font-bold leading-snug text-white transition-colors line-clamp-2 group-hover:text-green-400 md:min-h-[3.5rem] md:text-lg">{{ producto.nombre }}</h3>
          </button>

          <div class="mt-auto border-t border-gray-800 pt-3 md:pt-4">
            <div class="flex items-center">
              <span class="text-lg font-bold leading-none text-blue-400 md:text-2xl">{{ producto.precioCUP }}</span>
            </div>

            <div class="mt-3 flex items-center justify-center gap-2">
              <a
                v-if="!sellerCode || getContactSellerForProduct(producto)"
                :href="getWhatsAppUrl(producto)"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex h-9 w-9 items-center justify-center rounded-full border border-green-400/30 bg-gray-950/70 text-green-400 transition-colors hover:bg-green-500 hover:text-gray-950 focus:outline-none focus-visible:ring-2 focus-visible:ring-green-400 md:h-10 md:w-10"
                :aria-label="`Consultar ${producto.nombre} por WhatsApp`"
                title="Consultar por WhatsApp"
                @click.stop
              >
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
                </svg>
              </a>
              <button
                type="button"
                class="inline-flex h-9 w-9 items-center justify-center rounded-full border border-blue-400/30 bg-gray-950/70 text-blue-300 transition-colors hover:bg-blue-500 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 md:h-10 md:w-10"
                :aria-label="`Compartir ${producto.nombre}`"
                title="Compartir"
                @click="shareProduct(producto)"
              >
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7.5 12 16.5 6m-9 6 9 6M18 7.5a2.25 2.25 0 1 0 0-4.5 2.25 2.25 0 0 0 0 4.5ZM6 14.25a2.25 2.25 0 1 0 0-4.5 2.25 2.25 0 0 0 0 4.5Zm12 7.5a2.25 2.25 0 1 0 0-4.5 2.25 2.25 0 0 0 0 4.5Z" />
                </svg>
              </button>
              <button
                type="button"
                class="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gray-800 text-gray-300 transition-colors hover:bg-green-500 hover:text-gray-950 focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500 md:h-10 md:w-10"
                :aria-label="`Ver detalles de ${producto.nombre}`"
                title="Ver detalles"
                @click="openProductDetails(producto)"
              >
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M2.25 12s3.75-6.75 9.75-6.75S21.75 12 21.75 12s-3.75 6.75-9.75 6.75S2.25 12 2.25 12Z" />
                  <circle cx="12" cy="12" r="2.25" stroke-width="1.8" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        <div class="hidden">
          <a
            v-if="!sellerCode || getContactSellerForProduct(producto)"
            :href="getWhatsAppUrl(producto)"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex min-h-10 items-center gap-2 rounded-lg px-3 text-xs font-semibold text-green-400 transition-colors hover:bg-green-500/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500"
            :aria-label="`Consultar ${producto.nombre} por WhatsApp`"
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347M12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.463 3.49 11.815 11.815 0 0012.05 0Zm-.004 21.75h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884Z" />
            </svg>
            <span>WhatsApp</span>
          </a>
          <button
            type="button"
            class="inline-flex min-h-10 items-center gap-2 rounded-lg px-3 text-xs font-semibold text-blue-300 transition-colors hover:bg-blue-500/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            :aria-label="`Compartir ${producto.nombre}`"
            @click="shareProduct(producto)"
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7.5 12 16.5 6m-9 6 9 6M18 7.5a2.25 2.25 0 1 0 0-4.5 2.25 2.25 0 0 0 0 4.5ZM6 14.25a2.25 2.25 0 1 0 0-4.5 2.25 2.25 0 0 0 0 4.5Zm12 7.5a2.25 2.25 0 1 0 0-4.5 2.25 2.25 0 0 0 0 4.5Z" />
            </svg>
            <span>Compartir</span>
          </button>
        </div>
      </article>

    </div>
    <div
      v-if="!loading && hasMoreProducts"
      ref="loadMoreSentinel"
      class="mt-8 flex justify-center"
    >
      <button
        type="button"
        class="min-h-11 rounded-full border border-gray-700 bg-gray-900 px-5 py-2 text-sm font-semibold text-gray-200 transition-colors hover:border-green-500 hover:text-green-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500"
        :disabled="loadingMoreProducts"
        @click="loadMoreProducts"
      >
        {{ loadingMoreProducts ? 'Cargando...' : (loadMoreError ? 'Reintentar' : 'Cargar más productos') }}
      </button>
    </div>
    <p v-if="loadMoreError" class="mt-3 text-center text-sm text-red-300" role="alert">
      {{ loadMoreError }}
    </p>
    <p v-if="shareStatus" class="mt-4 text-center text-sm text-gray-300" role="status" aria-live="polite">
      {{ shareStatus }}
    </p>
    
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
    <div v-else-if="!loading && !hasMoreProducts && productosFiltrados.length === 0" class="text-center py-20">
      <p class="text-gray-400 text-xl">No se encontraron productos que coincidan con los filtros seleccionados.</p>
    </div>

  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted, watch, nextTick } from 'vue'
import { mapCatalogProduct, normalizeCategory } from '~/utils/catalog-product'
import { createProductContactResolver, fetchProductContactDirectory } from '~/utils/seller-category'
import { buildWhatsAppUrl } from '~/utils/whatsapp'

usePageSeo({
  title: 'Catálogo de celulares y accesorios en Sancti Spíritus | YBcell',
  description: 'Explora el catálogo YBcell de celulares, equipos y accesorios tecnológicos. Encuentra productos disponibles y recibe asesoría en Sancti Spíritus.'
})

const config = useRuntimeConfig()
const apiBaseUrl = config.public.apiBaseUrl.replace(/\/+$/, '')
const siteUrl = String(config.public.siteUrl || useRequestURL().origin).replace(/\/+$/, '')
const apiOrigin = new URL(apiBaseUrl, useRequestURL()).origin
const route = useRoute()
useHead({
  link: [{ rel: 'preconnect', href: apiOrigin, crossorigin: 'anonymous' }]
})
const sellerContext = useState('sellerContext', () => null)
const sellerContextLoading = useState('sellerContextLoading', () => false)
const sellerCategories = useState('sellerCategories', () => [])
const officialSellers = useState('officialSellers', () => [])
const sellerCode = computed(() => {
  const routeCode = route.params.seller || route.query.vendedor
  return Array.isArray(routeCode) ? routeCode[0] || '' : String(routeCode || '')
})
const resolveProductContactSeller = createProductContactResolver()
const productosData = ref([])
const offerProductsData = ref([])
const PRODUCTS_PER_BATCH = 12
const currentProductsPage = ref(1)
const hasMoreProducts = ref(false)
const loadingMoreProducts = ref(false)
const loadMoreError = ref('')
const loadMoreSentinel = ref(null)
let productsObserver = null
const categoryOptions = ref([])
const categoryOptionsLoaded = ref(false)
const loading = ref(true)
const errorMsg = ref('')
const offerErrorMsg = ref('')
const categoryErrorMsg = ref('')
const loadedImageIds = ref(new Set())
const imageErrorIds = ref(new Set())
const loadedOfferImageIds = ref(new Set())
const offerImageErrorIds = ref(new Set())
const productImagesReady = ref(false)
const busqueda = ref('')
const filtroActivo = ref('')
const categoriaPadreActiva = ref(null)
const subcategoriasSeleccionadas = ref(new Set())
const shareStatus = ref('')
let productRequestVersion = 0
const offerCarouselTrack = ref(null)
const offerCarouselViewport = ref(null)
const offerCarouselIndex = ref(0)
const offerCarouselStep = ref(0)
const offerCarouselVisibleCount = ref(1)
const offerCarouselProgressCycle = ref(0)
const offerCarouselTransition = ref(true)
const offerCarouselPaused = ref(false)
const prefersReducedMotion = ref(false)
const presentationImages = ref([])
const presentationImagesReady = ref(false)
const presentationImagesError = ref('')
const presentationImageIndex = ref(0)
const presentationCarouselPaused = ref(false)
let offerCarouselTimer = null
let offerCarouselTouchStartX = null
let presentationCarouselTimer = null
let presentationTouchStartX = null
let productImagesLoadTimer = null

const loadCategories = async () => {
  if (categoryOptionsLoaded.value) return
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
    categoryOptionsLoaded.value = true
  } catch (error) {
    console.error('Error cargando las categorías del catálogo:', error)
    categoryErrorMsg.value =
      error?.data?.message ||
      error?.message ||
      'No se pudieron cargar las categorías.'
    categoryOptions.value = []
  }
}

const fetchProductsPage = async (categoryNames = [], page = 1, searchTerm = '', offersOnly = false) => {
  const categoriesToLoad = [...new Set(categoryNames.filter(Boolean))]
  const params = new URLSearchParams({
    limit: String(PRODUCTS_PER_BATCH),
    page: String(page)
  })
  if (categoriesToLoad.length) params.set('categoria', categoriesToLoad.join(';'))
  if (searchTerm.trim()) params.set('nombre', searchTerm.trim())
  if (offersOnly) params.set('en_oferta', 'true')

  const response = await $fetch(`${apiBaseUrl}/productos?${params.toString()}`, {
    cache: 'no-store'
  })
  if (!Array.isArray(response?.data)) {
    throw new Error('La respuesta del catálogo no tiene el formato esperado.')
  }

  const productsById = new Map()
  const productsWithoutId = []
  response.data.forEach((product) => {
    const id = product.id_servicio ?? product.id
    if (id === null || id === undefined) {
      productsWithoutId.push(product)
    } else if (!productsById.has(String(id))) {
      productsById.set(String(id), product)
    }
  })

  const totalPages = Number(response.pagination?.totalPages)
  return {
    products: [...productsById.values(), ...productsWithoutId]
      .map((product) => mapCatalogProduct(product, apiBaseUrl)),
    hasMore: Number.isFinite(totalPages) && totalPages > 0
      ? page < totalPages
      : response.data.length >= PRODUCTS_PER_BATCH
  }
}

const fetchAllOfferProducts = async () => {
  const productsById = new Map()
  const seenPageSignatures = new Set()
  let page = 1
  let pageResult = await fetchProductsPage([], page, '', true)

  const addProducts = (products) => {
    const signature = JSON.stringify(products.map((product) => product.id ?? product.nombre))
    if (seenPageSignatures.has(signature)) {
      throw new Error('La paginación de productos en oferta repitió una página.')
    }
    seenPageSignatures.add(signature)

    products.forEach((product) => {
      const key = product.id === null || product.id === undefined
        ? `without-id:${productsById.size}`
        : String(product.id)
      if (!productsById.has(key)) productsById.set(key, product)
    })
  }

  addProducts(pageResult.products)
  while (pageResult.hasMore) {
    page += 1
    pageResult = await fetchProductsPage([], page, '', true)
    addProducts(pageResult.products)
  }

  return [...productsById.values()]
}

const fetchPresentationImages = async () => {
  const response = await $fetch(`${apiBaseUrl}/config/images-presentation`, {
    cache: 'no-store'
  })
  if (!Array.isArray(response?.images) || !response.images.every((url) => typeof url === 'string' && url.trim())) {
    throw new Error('La respuesta de imágenes de presentación no tiene el formato esperado.')
  }
  return response.images
}

const initialProductsKey = `catalog-products:${route.path}`
const [
  { data: initialProductsPage, error: initialProductsError },
  { data: initialOfferProducts, error: initialOfferProductsError }
] = await Promise.all([
  useAsyncData(initialProductsKey, () => fetchProductsPage()),
  useAsyncData(`${initialProductsKey}:offers`, fetchAllOfferProducts)
])

if (!sellerCode.value) {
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
    categoryOptions.value = initialContactDirectory.value.categories.filter((category) => (
      typeof category?.nombre === 'string' && category.nombre.trim()
    ))
    categoryOptionsLoaded.value = true
  }
}

if (initialProductsError.value) {
  console.error('Error cargando el catálogo:', initialProductsError.value)
  errorMsg.value =
    initialProductsError.value?.data?.message ||
    initialProductsError.value?.message ||
    'No se pudieron cargar los productos.'
} else if (initialProductsPage.value) {
  productosData.value = initialProductsPage.value.products
  hasMoreProducts.value = initialProductsPage.value.hasMore
}
if (initialOfferProductsError.value) {
  console.error('Error cargando los productos en oferta:', initialOfferProductsError.value)
  offerErrorMsg.value =
    initialOfferProductsError.value?.data?.message ||
    initialOfferProductsError.value?.message ||
    'No se pudieron cargar los productos en oferta.'
} else if (initialOfferProducts.value) {
  offerProductsData.value = initialOfferProducts.value
}
loading.value = false

const loadPresentationImages = async () => {
  presentationImagesError.value = ''
  try {
    presentationImages.value = await fetchPresentationImages()
    presentationImageIndex.value = 0
  } catch (error) {
    console.error('Error actualizando las imágenes de presentación:', error)
    presentationImagesError.value =
      error?.data?.message ||
      error?.message ||
      'No se pudieron cargar las imágenes de presentación.'
  }
}

const movePresentationImage = (direction) => {
  const imageCount = presentationImages.value.length
  if (imageCount < 2) return
  presentationImageIndex.value = (presentationImageIndex.value + direction + imageCount) % imageCount
}

const handlePresentationTouchStart = (event) => {
  presentationTouchStartX = event.changedTouches[0]?.clientX ?? null
  presentationCarouselPaused.value = true
}

const handlePresentationTouchEnd = (event) => {
  const touchEndX = event.changedTouches[0]?.clientX
  const swipeDistance = presentationTouchStartX === null || touchEndX === undefined
    ? 0
    : touchEndX - presentationTouchStartX
  presentationTouchStartX = null
  presentationCarouselPaused.value = false

  if (Math.abs(swipeDistance) >= 40) movePresentationImage(swipeDistance < 0 ? 1 : -1)
}

const scrollToCatalog = () => {
  const target = document.getElementById('ofertas') || document.getElementById('catalogo')
  target?.scrollIntoView({
    behavior: prefersReducedMotion.value ? 'auto' : 'smooth',
    block: 'start'
  })
}

const refreshOfferProducts = async () => {
  try {
    offerProductsData.value = await fetchAllOfferProducts()
    offerErrorMsg.value = ''
  } catch (error) {
    console.error('Error actualizando los productos en oferta:', error)
    offerErrorMsg.value =
      error?.data?.message ||
      error?.message ||
      'No se pudieron actualizar los productos en oferta.'
  }
}

const loadProducts = async (
  categoryNames = selectedCategoryNames.value,
  searchTerm = filtroActivo.value
) => {
  const requestVersion = ++productRequestVersion
  loading.value = true
  errorMsg.value = ''
  loadMoreError.value = ''
  loadingMoreProducts.value = false
  currentProductsPage.value = 1
  hasMoreProducts.value = false
  productosData.value = []
  loadedImageIds.value = new Set()
  imageErrorIds.value = new Set()

  try {
    const firstPage = await fetchProductsPage(categoryNames, 1, searchTerm)
    if (requestVersion !== productRequestVersion) return
    productosData.value = firstPage.products
    hasMoreProducts.value = firstPage.hasMore
  } catch (error) {
    if (requestVersion !== productRequestVersion) return
    console.error('Error cargando el catálogo:', error)
    errorMsg.value = error?.data?.message || error?.message || 'No se pudieron cargar los productos.'
  } finally {
    if (requestVersion === productRequestVersion) loading.value = false
  }
}

const isImageLoaded = (productId) => loadedImageIds.value.has(productId)

const hasImageError = (productId) => imageErrorIds.value.has(productId)

const markImageLoaded = (productId, hasError = false) => {
  loadedImageIds.value = new Set(loadedImageIds.value).add(productId)
  if (hasError) imageErrorIds.value = new Set(imageErrorIds.value).add(productId)
}

const isOfferImageLoaded = (productId) => loadedOfferImageIds.value.has(productId)

const hasOfferImageError = (productId) => offerImageErrorIds.value.has(productId)

const markOfferImageLoaded = (productId, hasError = false) => {
  loadedOfferImageIds.value = new Set(loadedOfferImageIds.value).add(productId)
  if (hasError) offerImageErrorIds.value = new Set(offerImageErrorIds.value).add(productId)
}

onMounted(() => {
  if (!initialProductsPage.value || initialProductsError.value) loadProducts()
  loadCategories()
  refreshOfferProducts()
  loadPresentationImages()

  productImagesLoadTimer = window.setTimeout(() => {
    productImagesReady.value = true
    presentationImagesReady.value = true
  }, 3000)

  prefersReducedMotion.value = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  nextTick(updateOfferCarouselStep)
  window.addEventListener('resize', updateOfferCarouselStep)
  offerCarouselTimer = window.setInterval(() => {
    if (!offerCarouselPaused.value && !prefersReducedMotion.value) moveOfferCarousel(1)
  }, 4500)
  presentationCarouselTimer = window.setInterval(() => {
    if (
      presentationImages.value.length > 1 &&
      !presentationCarouselPaused.value &&
      !prefersReducedMotion.value
    ) {
      movePresentationImage(1)
    }
  }, 5500)

  if (typeof IntersectionObserver === 'undefined') return

  productsObserver = new IntersectionObserver((entries) => {
    if (entries.some((entry) => entry.isIntersecting)) loadMoreProducts()
  }, { rootMargin: '500px 0px' })

  if (loadMoreSentinel.value) productsObserver.observe(loadMoreSentinel.value)
})

onUnmounted(() => {
  productsObserver?.disconnect()
  if (productImagesLoadTimer) window.clearTimeout(productImagesLoadTimer)
  window.removeEventListener('resize', updateOfferCarouselStep)
  if (offerCarouselTimer) window.clearInterval(offerCarouselTimer)
  if (presentationCarouselTimer) window.clearInterval(presentationCarouselTimer)
})

watch(loadMoreSentinel, (sentinel, previousSentinel) => {
  if (previousSentinel) productsObserver?.unobserve(previousSentinel)
  if (sentinel) productsObserver?.observe(sentinel)
}, { flush: 'post' })

const loadMoreProducts = () => {
  if (loading.value || loadingMoreProducts.value || !hasMoreProducts.value) return

  const nextPage = currentProductsPage.value + 1
  const requestVersion = productRequestVersion
  loadingMoreProducts.value = true
  loadMoreError.value = ''

  fetchProductsPage(selectedCategoryNames.value, nextPage, filtroActivo.value)
    .then((result) => {
      if (requestVersion !== productRequestVersion) return
      const existingIds = new Set(
        productosData.value
          .map((product) => product.id)
          .filter((id) => id !== null && id !== undefined)
          .map(String)
      )
      const newProducts = result.products.filter((product) => (
        product.id === null ||
        product.id === undefined ||
        !existingIds.has(String(product.id))
      ))
      productosData.value = [...productosData.value, ...newProducts]
      currentProductsPage.value = nextPage
      hasMoreProducts.value = result.hasMore
    })
    .catch((error) => {
      if (requestVersion !== productRequestVersion) return
      console.error('Error cargando más productos:', error)
      loadMoreError.value =
        error?.data?.message ||
        error?.message ||
        'No se pudieron cargar más productos.'
    })
    .finally(() => {
      if (requestVersion !== productRequestVersion) return
      loadingMoreProducts.value = false
      if (loadMoreError.value) return

      nextTick(() => {
        if (!loadMoreSentinel.value || !productsObserver) return
        productsObserver.unobserve(loadMoreSentinel.value)
        productsObserver.observe(loadMoreSentinel.value)
      })
    })
}

const openProductDetails = (product) => {
  if (product.id === null || product.id === undefined) {
    errorMsg.value = 'No se puede abrir este producto porque no tiene un identificador.'
    return
  }
  const query = { id: String(product.id) }
  if (sellerCode.value) query.vendedor = sellerCode.value
  navigateTo({ path: '/producto', query })
}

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

const getCategoryRelations = (category, relationName) => {
  const relations = category?.[relationName]
  return Array.isArray(relations) ? relations : relations ? [relations] : []
}

const getCategoryReferenceKey = (category) => {
  const id = getCategoryId(category)
  if (id !== null && id !== undefined) return `id:${id}`
  const name = typeof category === 'string' ? category : category?.nombre
  return `name:${normalizeCategory(name)}`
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

  getCategoryRelations(category, 'categorias_padre').forEach(addChild)
  if (parentId !== null && parentId !== undefined) {
    categoryOptions.value.forEach((candidate) => {
      const parentIds = getCategoryRelations(candidate, 'subcategorias').map(getCategoryId)
      if (parentIds.some((id) => String(id) === String(parentId))) addChild(candidate)
    })
  }
  return [...children.values()]
}

const otherCategories = computed(() => {
  const relatedCategoryKeys = new Set()
  categoryOptions.value.forEach((category) => {
    const relations = [
      ...getCategoryRelations(category, 'categorias_padre'),
      ...getCategoryRelations(category, 'subcategorias')
    ]
    relations.forEach((relatedCategory) => {
      relatedCategoryKeys.add(getCategoryReferenceKey(relatedCategory))
    })
    if (getCategoryChildren(category).length) {
      relatedCategoryKeys.add(getCategoryReferenceKey(category))
    }
  })

  return categoryOptions.value.filter((category) => (
    !relatedCategoryKeys.has(getCategoryReferenceKey(category))
  ))
})

const categoryTree = computed(() => {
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
      key,
      id: getCategoryId(category),
      name: category.nombre,
      depth
    })
    getCategoryChildren(category).forEach((child) => appendCategory(child, depth + 1))
  }

  const roots = categoryOptions.value.filter((category) => getCategoryChildren(category).length > 0)
  roots.forEach((category) => appendCategory(category, 0))
  otherCategories.value.forEach((category) => appendCategory(category, 0))

  return flattened
})

const categoriasPadre = computed(() => categoryTree.value.filter((category) => category.depth === 0))

const categoriaPadreActivaLabel = computed(() => (
  categoriasPadre.value.find((category) => category.key === categoriaPadreActiva.value)?.label || ''
))

const subcategoriasActivas = computed(() => {
  const parent = categoryTree.value.find((category) => category.key === categoriaPadreActiva.value)
  if (!parent) return []

  const parentCategory = categoryOptions.value.find((category) => getCategoryKey(category) === parent.key)
  if (!parentCategory) return []

  const descendants = []
  const visited = new Set([parent.key])
  const appendChildren = (category, depth) => {
    getCategoryChildren(category).forEach((child) => {
      const key = getCategoryKey(child)
      if (visited.has(key)) return
      visited.add(key)
      descendants.push({
        label: String(child.nombre || '').trim(),
        name: String(child.nombre || '').trim(),
        key,
        depth
      })
      appendChildren(child, depth + 1)
    })
  }
  appendChildren(parentCategory, 0)
  return descendants
})

const selectedCategoryNames = computed(() => {
  const selectedParent = categoryTree.value.find((category) => category.key === categoriaPadreActiva.value)
  if (!selectedParent) return []

  const selectedNames = [
    selectedParent.name,
    ...subcategoriasActivas.value
      .filter((category) => subcategoriasSeleccionadas.value.has(category.key))
      .map((category) => category.name)
  ]
  return [...new Set(selectedNames.map((name) => String(name || '').trim()).filter(Boolean))]
})

const loadProductsForActiveCategory = () => {
  loadProducts(selectedCategoryNames.value, filtroActivo.value)
}

const toggleParentCategory = (category) => {
  categoriaPadreActiva.value = categoriaPadreActiva.value === category.key ? null : category.key
  subcategoriasSeleccionadas.value = new Set()
  loadProductsForActiveCategory()
}

const toggleSubcategory = (category) => {
  subcategoriasSeleccionadas.value = subcategoriasSeleccionadas.value.has(category.key)
    ? new Set()
    : new Set([category.key])
  loadProductsForActiveCategory()
}

const clearSubcategorySelection = () => {
  subcategoriasSeleccionadas.value = new Set()
  loadProductsForActiveCategory()
}

const getWhatsAppUrl = (product) => {
  const contactSeller = getContactSellerForProduct(product)
  if (sellerCode.value && !contactSeller) return ''

  const details = [
    `Hola, quisiera consultar por ${product.nombre}.`,
    `Precio CUP: ${product.precioCUP || 'No disponible'}`,
    `Enlace: ${getProductUrl(product)}`
  ].filter(Boolean).join('\n')
  return buildWhatsAppUrl(contactSeller?.num_telefono, details)
}

const getProductUrl = (product) => {
  const productUrl = new URL('/producto', `${siteUrl}/`)
  if (product.id !== null && product.id !== undefined) {
    productUrl.searchParams.set('id', String(product.id))
  }
  if (sellerCode.value) productUrl.searchParams.set('vendedor', sellerCode.value)
  return productUrl.toString()
}

const getContactSellerForProduct = (product) => {
  return resolveProductContactSeller({
    product,
    sellerCode: sellerCode.value,
    sellerContext: sellerContext.value,
    categories: sellerCategories.value,
    officialSellers: officialSellers.value,
    loading: sellerContextLoading.value
  })
}

const getExtraImageCount = (product) => {
  const uniqueImages = new Set([product.imagen, ...product.galeria].filter(Boolean))
  return Math.max(uniqueImages.size - (product.imagen ? 1 : 0), 0)
}

const shareProduct = async (product) => {
  if (product.id === null || product.id === undefined) {
    shareStatus.value = 'No se puede compartir este producto porque no tiene un identificador.'
    return
  }
  const shareUrl = new URL('/producto', window.location.origin)
  shareUrl.searchParams.set('id', String(product.id))
  if (sellerCode.value) shareUrl.searchParams.set('vendedor', sellerCode.value)
  const shareData = {
    title: product.nombre,
    text: [
      `Mira este producto: ${product.nombre}`,
      product.precioUSD,
      product.precioCUP
    ].filter(Boolean).join('\n'),
    url: shareUrl.toString()
  }

  try {
    if (navigator.share) {
      await navigator.share(shareData)
    } else {
      if (!navigator.clipboard?.writeText) {
        throw new Error('El navegador no permite compartir ni copiar enlaces.')
      }
      await navigator.clipboard.writeText(`${shareData.text}\n${shareData.url}`)
    }
    shareStatus.value = navigator.share
      ? `Producto compartido: ${product.nombre}`
      : `Enlace copiado: ${product.nombre}`
  } catch (error) {
    if (error?.name === 'AbortError') return
    console.error('Error compartiendo el producto:', error)
    shareStatus.value = 'No se pudo compartir el producto.'
  }
}

// Función para aplicar la búsqueda
const realizarBusqueda = () => {
  filtroActivo.value = busqueda.value.trim()
  loadProducts(selectedCategoryNames.value, filtroActivo.value)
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

const productosEnOferta = computed(() => (
  offerProductsData.value
))

const offerCarouselPageCount = computed(() => (
  Math.ceil(productosEnOferta.value.length / offerCarouselVisibleCount.value)
))
const offerCarouselPageIndex = computed(() => (
  Math.floor(offerCarouselIndex.value / offerCarouselVisibleCount.value)
))

const updateOfferCarouselStep = () => {
  const firstCard = offerCarouselTrack.value?.children[0]
  const secondCard = offerCarouselTrack.value?.children[1]
  const viewportWidth = offerCarouselViewport.value?.clientWidth || 0

  if (!firstCard || !secondCard) {
    offerCarouselStep.value = 0
    offerCarouselVisibleCount.value = Math.max(1, productosEnOferta.value.length)
    offerCarouselIndex.value = 0
    return
  }

  offerCarouselStep.value = secondCard.offsetLeft - firstCard.offsetLeft
  const gap = offerCarouselStep.value - firstCard.getBoundingClientRect().width
  const visibleCount = Math.max(1, Math.floor((viewportWidth + gap) / offerCarouselStep.value))
  if (visibleCount !== offerCarouselVisibleCount.value) {
    offerCarouselVisibleCount.value = visibleCount
    offerCarouselIndex.value = 0
    offerCarouselProgressCycle.value += 1
  }
}

const moveOfferCarousel = (direction) => {
  const offerCount = productosEnOferta.value.length
  if (offerCarouselPageCount.value < 2 || !offerCarouselStep.value) return

  const lastPageIndex = Math.floor((offerCount - 1) / offerCarouselVisibleCount.value) *
    offerCarouselVisibleCount.value
  const nextIndex = direction < 0
    ? offerCarouselIndex.value === 0
      ? lastPageIndex
      : Math.max(0, offerCarouselIndex.value - offerCarouselVisibleCount.value)
    : offerCarouselIndex.value + offerCarouselVisibleCount.value >= offerCount
      ? 0
      : offerCarouselIndex.value + offerCarouselVisibleCount.value
  const shouldJumpToStart = direction > 0 && nextIndex === 0

  if (shouldJumpToStart) {
    offerCarouselTransition.value = false
    offerCarouselIndex.value = 0
    offerCarouselProgressCycle.value += 1
    nextTick(() => {
      requestAnimationFrame(() => {
        offerCarouselTransition.value = !prefersReducedMotion.value
      })
    })
    return
  }

  if (direction < 0 && offerCarouselIndex.value === 0) {
    offerCarouselTransition.value = false
    offerCarouselIndex.value = nextIndex
    offerCarouselProgressCycle.value += 1
    nextTick(() => {
      requestAnimationFrame(() => {
        offerCarouselTransition.value = !prefersReducedMotion.value
      })
    })
    return
  }
  offerCarouselTransition.value = !prefersReducedMotion.value
  offerCarouselIndex.value = nextIndex
  offerCarouselProgressCycle.value += 1
}

const handleOfferTouchStart = (event) => {
  offerCarouselTouchStartX = event.changedTouches[0]?.clientX ?? null
  offerCarouselPaused.value = true
}

const handleOfferTouchEnd = (event) => {
  const touchEndX = event.changedTouches[0]?.clientX
  const swipeDistance = offerCarouselTouchStartX === null || touchEndX === undefined
    ? 0
    : touchEndX - offerCarouselTouchStartX
  offerCarouselTouchStartX = null
  offerCarouselPaused.value = false

  if (Math.abs(swipeDistance) >= 40) moveOfferCarousel(swipeDistance < 0 ? 1 : -1)
}

watch(productosEnOferta, () => {
  offerCarouselIndex.value = 0
  offerCarouselProgressCycle.value += 1
  nextTick(updateOfferCarouselStep)
})

const productosVisibles = computed(() => (
  productosFiltrados.value
))

const priorityImageProduct = computed(() => (
  productosVisibles.value.find((product) => product.imagen) || null
))
</script>

<style scoped>
.offer-progress-fill {
  animation: offer-progress 4.5s linear forwards;
}

.offer-progress-paused {
  animation-play-state: paused;
}

@keyframes offer-progress {
  from {
    width: 0;
  }

  to {
    width: 100%;
  }
}

.category-panel-enter-active,
.category-panel-leave-active {
  max-height: 50rem;
  opacity: 1;
  transform: translateY(0);
  transition: max-height 300ms ease, opacity 200ms ease, transform 200ms ease;
}

.category-panel-enter-from,
.category-panel-leave-to {
  max-height: 0;
  opacity: 0;
  transform: translateY(-0.5rem);
}

@media (prefers-reduced-motion: reduce) {
  .offer-progress-fill {
    animation: none;
    width: 100%;
  }

  .category-panel-enter-active,
  .category-panel-leave-active {
    transition: none;
  }
}
</style>