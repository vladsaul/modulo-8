<template>
  <div class="container py-5">
    <!-- Estado de carga -->
    <div v-if="cargando" class="text-center py-5">
      <div class="spinner-border text-primary" role="status">
        <span class="visually-hidden">Cargando...</span>
      </div>
    </div>

    <!-- Mensaje de error -->
    <div v-if="error" class="alert alert-danger" role="alert">
      {{ error }}
    </div>

    <!-- Contenido de la noticia -->
    <div v-if="!cargando && noticia" class="row">
      <div class="col-lg-8 offset-lg-2">
        <!-- Encabezado de la noticia -->
        <article>
          <!-- Categoría -->
          <div class="mb-3">
            <span class="badge bg-primary fs-6 p-2">{{ noticia.categoria }}</span>
          </div>

          <!-- Título -->
          <h1 class="display-5 fw-bold mb-3">{{ noticia.titulo }}</h1>

          <!-- Metadatos: autor, fecha -->
          <div class="row text-muted mb-4 pb-3 border-bottom">
            <div class="col-auto">
              <small>
                <strong>Autor:</strong> {{ noticia.autorEmail }}
              </small>
            </div>
            <div class="col-auto">
              <small>
                <strong>Fecha:</strong> {{ formatearFecha(noticia.fecha) }}
              </small>
            </div>
          </div>

          <!-- Contenido principal -->
          <div class="content-area mb-5 lh-lg fs-5">
            <p v-for="(parrafo, index) in noticia.contenido.split('\n')" :key="index" class="mb-3">
              {{ parrafo }}
            </p>
          </div>
        </article>

        <!-- SECCIÓN DE COMENTARIOS -->
        <section class="comments-section mt-5 pt-4 border-top">
          <h3 class="fw-bold mb-4">
            💬 Comentarios ({{ comentarios.length }})
          </h3>

          <!-- Formulario para agregar comentario (solo si está logueado) -->
          <div v-if="usuarioLogueado" class="card mb-4 bg-light">
            <div class="card-body">
              <h5 class="card-title">Agregar Comentario</h5>
              <form @submit.prevent="agregarComentario">
                <div class="mb-3">
                  <textarea
                    v-model="nuevoComentario"
                    class="form-control"
                    rows="4"
                    placeholder="Escribe tu comentario aquí..."
                    required
                  ></textarea>
                </div>
                <button type="submit" class="btn btn-primary" :disabled="enviando">
                  {{ enviando ? 'Publicando...' : 'Publicar Comentario' }}
                </button>
              </form>
              <div v-if="errorComentario" class="alert alert-danger mt-2" role="alert">
                {{ errorComentario }}
              </div>
            </div>
          </div>

          <!-- Mensaje para no logueados -->
          <div v-if="!usuarioLogueado" class="alert alert-info mb-4">
            <router-link to="/login" class="alert-link">
              Inicia sesión
            </router-link>
            para comentar en esta noticia.
          </div>

          <!-- Lista de comentarios -->
          <div v-if="comentarios.length > 0" class="comments-list">
            <div v-for="comentario in comentarios" :key="comentario.id" class="card mb-3 border-0 bg-light">
              <div class="card-body">
                <div class="d-flex justify-content-between align-items-start">
                  <div class="flex-grow-1">
                    <h6 class="card-title mb-1 fw-bold">{{ comentario.autorEmail }}</h6>
                    <small class="text-muted">{{ formatearFecha(comentario.fecha) }}</small>
                  </div>
                </div>
                <p class="card-text mt-3 mb-0">{{ comentario.contenido }}</p>
              </div>
            </div>
          </div>

          <!-- Mensaje cuando no hay comentarios -->
          <div v-else class="alert alert-secondary">
            <p class="mb-0">Aún no hay comentarios. ¡Sé el primero en comentar!</p>
          </div>
        </section>
      </div>
    </div>

    <!-- Botón volver atrás -->
    <div class="mt-5 text-center">
      <router-link to="/" class="btn btn-outline-secondary">
        ← Volver al Inicio
      </router-link>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { doc, getDoc, collection, query, where, getDocs, addDoc, serverTimestamp } from 'firebase/firestore'
import { db, auth } from '../firebase/config.js'

const route = useRoute()
const noticia = ref(null)
const comentarios = ref([])
const cargando = ref(true)
const error = ref('')
const nuevoComentario = ref('')
const enviando = ref(false)
const errorComentario = ref('')
const usuarioLogueado = ref(false)

// Cargar noticia por ID
const cargarNoticia = async () => {
  try {
    cargando.value = true
    error.value = ''

    const docRef = doc(db, 'noticias', route.params.id)
    const docSnap = await getDoc(docRef)

    if (docSnap.exists()) {
      noticia.value = {
        id: docSnap.id,
        ...docSnap.data()
      }

      // Guardar en historial local
      guardarEnHistorial({
        id: noticia.value.id,
        titulo: noticia.value.titulo,
        vista: new Date().toISOString()
      })

      // Cargar comentarios
      await cargarComentarios()
    } else {
      error.value = 'La noticia no fue encontrada.'
    }
  } catch (err) {
    console.error('Error al cargar noticia:', err)
    error.value = 'Error al cargar la noticia.'
  } finally {
    cargando.value = false
  }
}

// Cargar comentarios de la noticia
const cargarComentarios = async () => {
  try {
    const q = query(
      collection(db, 'comentarios'),
      where('noticiaId', '==', route.params.id)
    )

    const querySnapshot = await getDocs(q)
    comentarios.value = querySnapshot.docs
      .map(doc => ({
        id: doc.id,
        ...doc.data()
      }))
      .sort((a, b) => {
        // Ordenar de más reciente a más antiguo
        const fechaA = a.fecha.toDate?.() || new Date(a.fecha)
        const fechaB = b.fecha.toDate?.() || new Date(b.fecha)
        return fechaB - fechaA
      })
  } catch (err) {
    console.error('Error al cargar comentarios:', err)
  }
}

// Agregar nuevo comentario
const agregarComentario = async () => {
  try {
    enviando.value = true
    errorComentario.value = ''

    if (!nuevoComentario.value.trim()) {
      errorComentario.value = 'El comentario no puede estar vacío.'
      return
    }

    const user = auth.currentUser
    if (!user) {
      errorComentario.value = 'Debes estar logueado para comentar.'
      return
    }

    // Agregar comentario a Firestore
    await addDoc(collection(db, 'comentarios'), {
      noticiaId: route.params.id,
      autorEmail: user.email,
      contenido: nuevoComentario.value,
      fecha: serverTimestamp()
    })

    // Limpiar y recargar
    nuevoComentario.value = ''
    await cargarComentarios()
  } catch (err) {
    console.error('Error al agregar comentario:', err)
    errorComentario.value = 'Error al agregar el comentario.'
  } finally {
    enviando.value = false
  }
}

// Guardar en historial local (localStorage)
const guardarEnHistorial = (noticia) => {
  let historial = JSON.parse(localStorage.getItem('noticiasVistas') || '[]')

  // Remover duplicados
  historial = historial.filter(n => n.id !== noticia.id)

  // Agregar al inicio
  historial.unshift(noticia)

  // Mantener solo las últimas 10
  historial = historial.slice(0, 10)

  localStorage.setItem('noticiasVistas', JSON.stringify(historial))
}

// Formatear fecha
const formatearFecha = (fecha) => {
  if (!fecha) return ''

  if (fecha.toDate) {
    fecha = fecha.toDate()
  } else if (typeof fecha === 'string') {
    fecha = new Date(fecha)
  }

  const opciones = { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' }
  return new Date(fecha).toLocaleDateString('es-ES', opciones)
}

onMounted(() => {
  // Verificar autenticación
  auth.onAuthStateChanged(user => {
    usuarioLogueado.value = !!user
  })

  cargarNoticia()
})
</script>

<style scoped>
.content-area {
  font-size: 1.1rem;
  line-height: 1.8;
}

.comments-section {
  background-color: #f8f9fa;
  padding: 20px;
  border-radius: 8px;
}

.comments-list .card {
  border-left: 4px solid #667eea;
  transition: all 0.3s ease;
}

.comments-list .card:hover {
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}
</style>
