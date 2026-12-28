<!-- app/pages/servicios.vue -->
<template>
  <div class="container mx-auto px-4 py-12 md:py-20">
    <!-- Hero -->
    <div class="text-center mb-16 relative">
      <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-blue-500/20 blur-[100px] rounded-full"></div>
      <h1 class="text-4xl md:text-6xl font-extrabold mb-4 relative z-10 text-white">
        Nuestros <span class="text-blue-400">Servicios</span>
      </h1>
      <p class="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto relative z-10">
        Todo lo que necesitas para mantenerte conectado y a la vanguardia.
      </p>
    </div>

    <!-- Grid de Servicios -->
    <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 max-w-6xl mx-auto">
      
      <!-- Servicio 1 -->
      <div class="group bg-gray-900 border border-gray-800 rounded-3xl overflow-hidden hover:border-green-500/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(74,222,128,0.15)]">
        <div class="h-48 overflow-hidden relative">
          <img src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=800&auto=format&fit=crop" alt="Venta de celulares" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
          <div class="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent"></div>
        </div>
        <div class="p-6 relative">
          <div class="absolute -top-8 right-6 bg-green-500 text-gray-950 p-3 rounded-xl shadow-lg">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
            </svg>
          </div>
          <h3 class="text-2xl font-bold text-white mb-2 mt-2">Venta de Equipos</h3>
          <p class="text-gray-400">Disponemos de los últimos modelos de celulares de las marcas más prestigiosas como Apple, Samsung, Xiaomi y Google. Equipos nuevos, sellados y con garantía.</p>
        </div>
      </div>

      <!-- Servicio 2 -->
      <div class="group bg-gray-900 border border-gray-800 rounded-3xl overflow-hidden hover:border-blue-500/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(59,130,246,0.15)]">
        <div class="h-48 overflow-hidden relative">
          <img src="https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?q=80&w=800&auto=format&fit=crop" alt="Accesorios" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
          <div class="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent"></div>
        </div>
        <div class="p-6 relative">
          <div class="absolute -top-8 right-6 bg-blue-500 text-white p-3 rounded-xl shadow-lg">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
            </svg>
          </div>
          <h3 class="text-2xl font-bold text-white mb-2 mt-2">Accesorios Premium</h3>
          <p class="text-gray-400">Fundas, protectores de pantalla, cargadores rápidos, audífonos inalámbricos y más. Todos los accesorios que necesitas para complementar tu dispositivo.</p>
        </div>
      </div>

      <!-- Servicio 3 -->
      <div class="group bg-gray-900 border border-gray-800 rounded-3xl overflow-hidden hover:border-purple-500/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(168,85,247,0.15)]">
        <div class="h-48 overflow-hidden relative">
          <img src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=800&auto=format&fit=crop" alt="Asesoría" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
          <div class="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent"></div>
        </div>
        <div class="p-6 relative">
          <div class="absolute -top-8 right-6 bg-purple-500 text-white p-3 rounded-xl shadow-lg">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
          </div>
          <h3 class="text-2xl font-bold text-white mb-2 mt-2">Asesoría Personalizada</h3>
          <p class="text-gray-400">No sabes qué celular elegir? Nuestro equipo te ayuda a encontrar el dispositivo ideal según tus necesidades, presupuesto y estilo de vida.</p>
        </div>
      </div>

      <!-- Servicio 4 -->
      <div class="group bg-gray-900 border border-gray-800 rounded-3xl overflow-hidden hover:border-pink-500/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(236,72,153,0.15)]">
        <div class="h-48 overflow-hidden relative">
          <img src="https://images.unsplash.com/photo-1590658268037-6bf12165a8df?q=80&w=800&auto=format&fit=crop" alt="Configuración" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
          <div class="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent"></div>
        </div>
        <div class="p-6 relative">
          <div class="absolute -top-8 right-6 bg-pink-500 text-white p-3 rounded-xl shadow-lg">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </div>
          <h3 class="text-2xl font-bold text-white mb-2 mt-2">Configuración y Traspaso</h3>
          <p class="text-gray-400">Te ayudamos a configurar tu nuevo equipo, transferir tus datos del celular anterior y dejar todo listo para que empieces a usarlo de inmediato.</p>
        </div>
      </div>

      <!-- Servicio 5 -->
      <div class="group bg-gray-900 border border-gray-800 rounded-3xl overflow-hidden hover:border-amber-500/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(245,158,11,0.15)]">
        <div class="h-48 overflow-hidden relative">
          <img src="https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?q=80&w=800&auto=format&fit=crop" alt="Técnico reparando un dispositivo electrónico" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
          <div class="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent"></div>
        </div>
        <div class="p-6 relative">
          <div class="absolute -top-8 right-6 bg-amber-500 text-gray-950 p-3 rounded-xl shadow-lg">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11.42 15.17l-5.3 5.3a2.1 2.1 0 01-2.97-2.97l5.3-5.3m2.97 2.97l5.3-5.3a2.1 2.1 0 00-2.97-2.97l-5.3 5.3m2.97 2.97L9.3 13.03m5.4-5.4l2.12-2.12a2.1 2.1 0 012.97 2.97l-2.12 2.12" />
            </svg>
          </div>
          <h3 class="text-2xl font-bold text-white mb-2 mt-2">Reparación de Celulares</h3>
          <p class="text-gray-400">Diagnosticamos y reparamos celulares con problemas de pantalla, batería, carga y otras fallas. Cuéntanos qué le sucede a tu equipo y te orientamos.</p>
        </div>
      </div>

    </div>
  </div>
</template>

<script setup>
usePageSeo({
  title: 'Venta, reparación y asesoría de celulares | YBcell',
  description: 'Conoce los servicios de YBcell en Sancti Spíritus: venta y reparación de celulares, accesorios, asesoría personalizada y configuración de equipos.'
})
</script>