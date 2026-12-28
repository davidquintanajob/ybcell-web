<!-- app/pages/quienes-somos.vue -->
<template>
  <section class="relative isolate overflow-hidden">
    <div
      aria-hidden="true"
      class="absolute inset-0 z-0 bg-cover bg-center"
      style="background-image: linear-gradient(rgba(3, 7, 18, 0.88), rgba(3, 7, 18, 0.94)), url('https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=1920&auto=format&fit=crop')"
    ></div>
    <div class="container relative z-10 mx-auto px-4 py-12 md:py-20">
    <!-- Hero -->
    <div class="text-center mb-16 relative">
      <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-purple-500/20 blur-[100px] rounded-full"></div>
      <h1 class="text-4xl md:text-6xl font-extrabold mb-4 relative z-10 text-white">
        Quiénes <span class="text-purple-400">Somos</span>
      </h1>
      <p class="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto relative z-10">
        Más que una tienda, somos tu aliado tecnológico de confianza.
      </p>
    </div>

    <!-- Contenido Principal -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center max-w-6xl mx-auto mb-20">
      <!-- Texto -->
      <div class="space-y-6">
        <h2 class="text-3xl font-bold text-white">Nuestra Historia</h2>
        <p class="text-gray-400 leading-relaxed text-lg">
          <strong class="text-green-400">YBcell</strong> nació con una visión clara: acercar la mejor tecnología a las manos de nuestra comunidad. Lo que comenzó como un pequeño punto de venta especializado en equipos móviles, hoy se ha convertido en un referente local para los amantes de la tecnología.
        </p>
        <p class="text-gray-400 leading-relaxed text-lg">
          Nos especializamos en la comercialización de celulares de todas las gamas (Android y Apple), wearables y accesorios electrónicos de las marcas más reconocidas del mundo. No solo vendemos dispositivos; ofrecemos asesoría experta para que encuentres exactamente lo que necesitas.
        </p>
        
        <div class="bg-gray-900 border-l-4 border-green-500 p-6 rounded-r-xl mt-6">
          <p class="text-gray-300 italic text-lg">
            "Nuestra misión es garantizar que cada cliente salga con el equipo perfecto para su estilo de vida, respaldado por un servicio honesto y de calidad."
          </p>
        </div>
      </div>

      <!-- Imágenes -->
      <div class="relative">
        <div class="absolute inset-0 bg-gradient-to-tr from-green-500/20 to-blue-500/20 blur-3xl rounded-full"></div>
        <img 
          src="https://images.unsplash.com/photo-1550009158-9ebf69173e03?q=80&w=1000&auto=format&fit=crop" 
          alt="Tienda de tecnología YBcell" 
          class="relative z-10 rounded-3xl border border-gray-700 shadow-2xl w-full object-cover h-[400px]"
        />
        <!-- Tarjeta flotante -->
        <div class="absolute -bottom-6 -left-6 bg-gray-900 border border-gray-700 p-4 rounded-2xl shadow-xl z-20 flex items-center gap-4">
          <div class="bg-purple-500/20 p-3 rounded-full text-purple-400">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
            </svg>
          </div>
          <div>
            <p class="text-2xl font-bold text-white">+5 Años</p>
            <p class="text-sm text-gray-400">De experiencia</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Valores -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
      <div class="bg-gray-900 border border-gray-800 p-8 rounded-2xl text-center hover:border-green-500/30 transition-colors">
        <div class="bg-green-500/10 w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-4">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
          </svg>
        </div>
        <h3 class="text-xl font-bold text-white mb-2">Confianza</h3>
        <p class="text-gray-400 text-sm">Garantía y transparencia en cada equipo que ofrecemos.</p>
      </div>

      <div class="bg-gray-900 border border-gray-800 p-8 rounded-2xl text-center hover:border-blue-500/30 transition-colors">
        <div class="bg-blue-500/10 w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-4">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        </div>
        <h3 class="text-xl font-bold text-white mb-2">Innovación</h3>
        <p class="text-gray-400 text-sm">Siempre a la vanguardia con los últimos lanzamientos.</p>
      </div>

      <div class="bg-gray-900 border border-gray-800 p-8 rounded-2xl text-center hover:border-purple-500/30 transition-colors">
        <div class="bg-purple-500/10 w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-4">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.514" />
          </svg>
        </div>
        <h3 class="text-xl font-bold text-white mb-2">Servicio</h3>
        <p class="text-gray-400 text-sm">Atención personalizada para guiarte en tu compra.</p>
      </div>
    </div>
    </div>
  </section>
</template>

<script setup>
usePageSeo({
  title: 'Quiénes somos | YBcell, tecnología en Sancti Spíritus',
  description: 'Conoce YBcell, tu tienda de celulares, tecnología y accesorios en Sancti Spíritus. Asesoría cercana y atención personalizada.'
})
</script>