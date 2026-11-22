<!-- app/pages/login.vue -->
<template>
  <!-- Contenedor principal: wrapper de centrado (sin fondo, es invisible).
       El ancho real de la tarjeta se controla en el hijo con max-w-md / md:w-1/2 -->
  <div class="min-h-[60vh] w-full flex items-center justify-center px-4 py-12">

    <!-- LA TARJETA:
         - base: w-full max-w-md (448px)
         - md+:  w-1/2 + max-w-none (50% del wrapper) -->
    <div class="w-full max-w-md md:w-1/2 md:max-w-none bg-gray-900 p-8 md:p-10 rounded-3xl border border-gray-800 shadow-[0_0_40px_rgba(74,222,128,0.1)] relative overflow-hidden">

      <!-- Efectos de luz de fondo -->
      <div class="absolute -top-20 -right-20 w-40 h-40 bg-green-500/20 blur-[80px] rounded-full pointer-events-none"></div>
      <div class="absolute -bottom-20 -left-20 w-40 h-40 bg-blue-500/20 blur-[80px] rounded-full pointer-events-none"></div>

      <!-- Encabezado -->
      <div class="text-center relative z-10 mb-8">
        <div class="flex justify-center mb-4">
          <img
            src="/logo.jpeg"
            alt="YBcell Logo"
            class="w-20 h-20 rounded-full border-2 border-green-500/50 shadow-[0_0_15px_rgba(74,222,128,0.3)] object-cover"
          />
        </div>
        <h2 class="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
          Acceso <span class="text-green-400">Administrativo</span>
        </h2>
        <p class="mt-2 text-sm text-gray-400">
          Ingresa tus credenciales para gestionar el sistema.
        </p>
      </div>

      <!-- Formulario -->
      <form class="space-y-5 relative z-10" @submit.prevent="handleLogin">

        <!-- Mensaje de Error -->
        <div v-if="errorMsg" class="bg-red-500/10 border border-red-500/50 text-red-400 p-3 rounded-xl text-sm text-center flex items-center justify-center gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          {{ errorMsg }}
        </div>

        <!-- Input Usuario (py-4 = más alto que el original py-3.5) -->
        <div class="flex flex-col gap-1.5">
          <label for="username" class="text-sm font-medium text-gray-300">Nombre de Usuario</label>
          <div class="relative">
            <div class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-500 z-10">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
            <input
              id="username"
              v-model="form.nombre_usuario"
              type="text"
              required
              class="w-full bg-gray-950 border border-gray-700 text-white rounded-xl py-4 pl-12 pr-4 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 transition-all placeholder-gray-600"
              placeholder="Ej. admin"
            />
          </div>
        </div>

        <!-- Input Contraseña (py-4) -->
        <div class="flex flex-col gap-1.5">
          <label for="password" class="text-sm font-medium text-gray-300">Contraseña</label>
          <div class="relative">
            <div class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-500 z-10">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            <input
              id="password"
              v-model="form.contrasenna"
              :type="showPassword ? 'text' : 'password'"
              required
              class="w-full bg-gray-950 border border-gray-700 text-white rounded-xl py-4 pl-12 pr-12 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 transition-all placeholder-gray-600"
              placeholder="••••••••"
            />
            <button
              type="button"
              @click="showPassword = !showPassword"
              class="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-500 hover:text-green-400 transition-colors focus:outline-none z-10"
            >
              <svg v-if="!showPassword" xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
              <svg v-else xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
              </svg>
            </button>
          </div>
        </div>

        <!-- Botón de Submit (más grande: py-5 + text-xl) -->
        <div class="pt-2">
          <button
            type="submit"
            :disabled="loading"
            class="w-full flex justify-center items-center gap-2 py-5 px-4 border border-transparent rounded-xl shadow-sm text-xl font-bold text-gray-950 bg-green-500 hover:bg-green-400 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-green-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <svg v-if="loading" class="animate-spin h-6 w-6 text-gray-950" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            {{ loading ? 'Iniciando Sesión...' : 'Iniciar Sesión' }}
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'

const config = useRuntimeConfig()
const apiUrl = config.public.apiLoginUrl

const loading = ref(false)
const errorMsg = ref('')
const showPassword = ref(false)

const form = reactive({
  nombre_usuario: '',
  contrasenna: ''
})

const handleLogin = async () => {
  loading.value = true
  errorMsg.value = ''

  try {
    const response = await $fetch(`${apiUrl}/usuario/login`, {
      method: 'POST',
      body: form
    })

    if (response.usuario.rol !== 'Administrador') {
      throw new Error('Acceso denegado. Se requieren permisos de Administrador.')
    }

    if (import.meta.client) {
      localStorage.setItem('ybcell_user', JSON.stringify(response.usuario))
      localStorage.setItem('ybcell_token', response.token)
      localStorage.setItem('ybcell_refresh_token', response.refreshToken)
    }

    await navigateTo('/administrator/gestion-productos')

  } catch (error) {
    console.error('Error en login:', error)
    if (error.data && error.data.message) {
      errorMsg.value = error.data.message
    } else if (error.message) {
      errorMsg.value = error.message
    } else {
      errorMsg.value = 'Error de conexión con el servidor. Intente nuevamente.'
    }
  } finally {
    loading.value = false
  }
}
</script>