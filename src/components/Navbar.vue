<template>
  <nav class="navbar navbar-expand-lg navbar-dark bg-dark sticky-top">
    <div class="container-fluid">
      <!-- Logo/Marca -->
      <router-link to="/" class="navbar-brand fw-bold">
        📰 Portafolio de Noticias
      </router-link>

      <!-- Botón toggle para mobile -->
      <button
        class="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarNav"
        aria-controls="navbarNav"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <span class="navbar-toggler-icon"></span>
      </button>

      <!-- Menú de navegación -->
      <div class="collapse navbar-collapse" id="navbarNav">
        <ul class="navbar-nav ms-auto gap-3">
          <!-- Categorías -->
          <li class="nav-item">
            <router-link to="/" class="nav-link">
              Inicio
            </router-link>
          </li>

          <!-- Si está logueado: mostrar botón de Crear Noticia y Logout -->
          <li v-if="usuarioLogueado" class="nav-item">
            <router-link to="/crear-noticia" class="nav-link">
              ➕ Crear Noticia
            </router-link>
          </li>

          <!-- Botones de autenticación -->
          <li v-if="!usuarioLogueado" class="nav-item">
            <router-link to="/login" class="nav-link">
              Ingresar
            </router-link>
          </li>

          <li v-if="!usuarioLogueado" class="nav-item">
            <router-link to="/registro" class="nav-link btn btn-primary btn-sm text-white">
              Registrarse
            </router-link>
          </li>

          <!-- Si está logueado: mostrar usuario y logout -->
          <li v-if="usuarioLogueado" class="nav-item dropdown">
            <a
              class="nav-link dropdown-toggle"
              href="#"
              id="usuarioDropdown"
              role="button"
              data-bs-toggle="dropdown"
              aria-expanded="false"
            >
              👤 {{ usuarioEmail }}
            </a>
            <ul class="dropdown-menu dropdown-menu-end" aria-labelledby="usuarioDropdown">
              <li>
                <button @click="cerrarSesion" class="dropdown-item">
                  Cerrar sesión
                </button>
              </li>
            </ul>
          </li>
        </ul>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { auth } from '../firebase/config.js'
import { signOut } from 'firebase/auth'

const router = useRouter()
const usuarioLogueado = ref(false)
const usuarioEmail = ref('')

// Función para cerrar sesión
const cerrarSesion = async () => {
  try {
    await signOut(auth)
    usuarioLogueado.value = false
    usuarioEmail.value = ''
    router.push('/')
  } catch (error) {
    console.error('Error al cerrar sesión:', error)
  }
}

// Verificar estado de autenticación
const verificarAutenticacion = (user) => {
  if (user) {
    usuarioLogueado.value = true
    usuarioEmail.value = user.email
  } else {
    usuarioLogueado.value = false
    usuarioEmail.value = ''
  }
}

// Escuchar cambios en la autenticación
onMounted(() => {
  const unsubscribe = auth.onAuthStateChanged(verificarAutenticacion)
  return () => unsubscribe()
})
</script>

<style scoped>
.navbar-brand {
  font-size: 1.5rem;
  color: #fff !important;
}

.nav-link {
  transition: color 0.3s ease;
}

.nav-link:hover {
  color: #ffc107 !important;
}
</style>
