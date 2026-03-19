<template>
  <div class="container-fluid">
    <!-- HERO SECTION -->
    <section class="hero-section bg-gradient text-white text-center py-5 mb-5" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);">
      <div class="container">
        <h1 class="display-4 fw-bold mb-3">Bienvenido a Noticias Hoy</h1>
        <p class="lead">Descubre las noticias más recientes y relevantes en un solo lugar</p>
        <router-link v-if="!usuarioLogueado" to="/registro" class="btn btn-light btn-lg mt-3">
          Registrate Ahora
        </router-link>
        <router-link v-if="usuarioLogueado" to="/crear-noticia" class="btn btn-light btn-lg mt-3">
          ➕ Crear Nueva Noticia
        </router-link>
      </div>
    </section>

    <!-- Contenido principal con Sidebar -->
    <div class="row">
      <!-- COLUMNA PRINCIPAL: Noticias -->
      <div class="col-lg-8">
        <!-- Estado de carga -->
        <div v-if="cargando" class="alert alert-info text-center">
          <div class="spinner-border" role="status">
            <span class="visually-hidden">Cargando...</span>
          </div>
          <p class="mt-2">Cargando noticias...</p>
        </div>

        <!-- Mensaje de error -->
        <div v-if="error" class="alert alert-danger" role="alert">
          {{ error }}
        </div>

        <!-- Lista de noticias -->
        <div v-if="!cargando && noticias.length > 0" class="row">
          <div v-for="noticia in noticias" :key="noticia.id" class="col-md-6 mb-4">
            <div class="card h-100 shadow-sm hover-card">
              <div class="card-body d-flex flex-column">
                <!-- Categoría como badge -->
                <span class="badge bg-primary mb-2" style="width: fit-content;">
                  {{ noticia.categoria }}
                </span>
                
                <!-- Título -->
                <h5 class="card-title fw-bold">{{ noticia.titulo }}</h5>

                <!-- Autor y fecha -->
                <small class="text-muted mb-3">
                  Por: {{ noticia.autorEmail }} | {{ formatearFecha(noticia.fecha) }}
                </small>

                <!-- Preview del contenido -->
                <p class="card-text flex-grow-1">
                  {{ truncarTexto(noticia.contenido, 100) }}
                </p>

                <!-- Botón de leer más -->
                <router-link
                  :to="{ name: 'NewsDetail', params: { id: noticia.id } }"
                  class="btn btn-primary btn-sm align-self-start mt-auto"
                >
                  Leer más →
                </router-link>
              </div>
            </div>
          </div>
        </div>

        <!-- Mensaje cuando no hay noticias -->
        <div v-if="!cargando && noticias.length === 0" class="alert alert-warning">
          <p class="mb-0">No hay noticias disponibles en este momento. ¡Sé el primero en crear una!</p>
        </div>
      </div>

      <!-- SIDEBAR: Últimas noticias vistas -->
      <aside class="col-lg-4">
        <div class="card shadow-sm sticky-top" style="top: 80px;">
          <div class="card-header bg-primary text-white">
            <h5 class="mb-0">📖 Últimas Noticias Vistas</h5>
          </div>
          <div class="card-body">
            <div v-if="noticiasVistas.length > 0" class="list-group list-group-flush">
              <router-link
                v-for="noticia in noticiasVistas"
                :key="noticia.id"
                :to="{ name: 'NewsDetail', params: { id: noticia.id } }"
                class="list-group-item list-group-item-action px-0 py-2 border-0"
              >
                <small class="text-truncate d-block">{{ noticia.titulo }}</small>
                <tiny class="text-muted">{{ formatearFecha(noticia.vista) }}</tiny>
              </router-link>
            </div>
            <div v-else class="text-muted text-center py-3">
              <small>Aún no has visto noticias. ¡Comienza a explorar!</small>
            </div>

            <!-- Botón para limpiar historial -->
            <button
              v-if="noticiasVistas.length > 0"
              @click="limpiarHistorial"
              class="btn btn-sm btn-outline-danger w-100 mt-3"
            >
              Limpiar Historial
            </button>
          </div>
        </div>
      </aside>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { collection, query, orderBy, getDocs } from 'firebase/firestore'
import { db, auth } from '../firebase/config.js'

const noticias = ref([])
const noticiasVistas = ref([])
const cargando = ref(true)
const error = ref('')
const usuarioLogueado = ref(false)

// Cargar noticias desde Firestore
const cargarNoticias = async () => {
  try {
    cargando.value = true
    error.value = ''

    // Consulta ordenada por fecha descendente (más recientes primero)
    const q = query(
      collection(db, 'noticias'),
      orderBy('fecha', 'desc')
    )

    const querySnapshot = await getDocs(q)
    noticias.value = querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }))
  } catch (err) {
    console.error('Error al cargar noticias:', err)
    error.value = 'Error al cargar las noticias. Intenta más tarde.'
  } finally {
    cargando.value = false
  }
}

// Cargar historial desde localStorage
const cargarHistorial = () => {
  const historial = localStorage.getItem('noticiasVistas')
  if (historial) {
    noticiasVistas.value = JSON.parse(historial).slice(0, 5) // Últimas 5
  }
}

// Limpiar historial
const limpiarHistorial = () => {
  localStorage.removeItem('noticiasVistas')
  noticiasVistas.value = []
}

// Truncar texto
const truncarTexto = (texto, limite) => {
  if (texto.length > limite) {
    return texto.substring(0, limite) + '...'
  }
  return texto
}

// Formatear fecha
const formatearFecha = (fecha) => {
  if (!fecha) return ''
  
  // Si es un objeto Timestamp de Firebase
  if (fecha.toDate) {
    fecha = fecha.toDate()
  } else if (typeof fecha === 'string') {
    fecha = new Date(fecha)
  }

  const opciones = { year: 'numeric', month: 'short', day: 'numeric' }
  return new Date(fecha).toLocaleDateString('es-ES', opciones)
}

// Verificar si el usuario está logueado
onMounted(() => {
  auth.onAuthStateChanged(user => {
    usuarioLogueado.value = !!user
  })

  cargarNoticias()
  cargarHistorial()
})
</script>

<style scoped>
.hero-section {
  border-radius: 0 0 15px 15px;
}

.hover-card {
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.hover-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15) !important;
}

.list-group-item {
  border-left: 3px solid #667eea;
  padding-left: 10px;
}

.list-group-item:hover {
  background-color: #f8f9fa !important;
  border-left-color: #764ba2;
}
</style>
