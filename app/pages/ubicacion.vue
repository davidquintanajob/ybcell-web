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
              <p class="text-gray-400">Lunes a Viernes: 9:00 AM - 8:00 PM<br>Sábados: 10:00 AM - 6:00 PM<br>Domingos: Cerrado</p>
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
              <p class="text-gray-400">Teléfono: +52 123 456 7890<br>WhatsApp: +52 987 654 3210<br>Email: info@ybcell.com</p>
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