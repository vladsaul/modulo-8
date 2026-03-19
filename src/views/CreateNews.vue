<template>
  <div class="container">
    <div class="row justify-content-center">
      <div class="col-lg-8">
        <div class="card shadow-lg border-0 mt-5 mb-5">
          <div class="card-header bg-info text-white py-4">
            <h3 class="mb-0">✍️ Crear Nueva Noticia</h3>
          </div>

          <div class="card-body p-5">
            <!-- Formulario para crear noticia -->
            <form @submit.prevent="crearNoticia">
              <!-- Título -->
              <div class="mb-4">
                <label for="titulo" class="form-label fw-bold">Título de la Noticia</label>
                <input
                  id="titulo"
                  v-model="titulo"
                  type="text"
                  class="form-control form-control-lg"
                  placeholder="Escribe un título atractivo..."
                  required
                  maxlength="200"
                />
                <small class="text-muted">{{ titulo.length }}/200 caracteres</small>
              </div>

              <!-- Categoría -->
              <div class="mb-4">
                <label for="categoria" class="form-label fw-bold">Categoría</label>
                <select
                  id="categoria"
                  v-model="categoria"
                  class="form-select form-select-lg"
                  required
                >
                  <option value="">-- Selecciona una categoría --</option>
                  <option value="Tecnología">🔧 Tecnología</option>
                  <option value="Educación">📚 Educación</option>
                  <option value="Deportes">⚽ Deportes</option>
                  <option value="Política">🏛️ Política</option>
                  <option value="Salud">🏥 Salud</option>
                  <option value="Entretenimiento">🎬 Entretenimiento</option>
                  <option value="Negocios">💼 Negocios</option>
                  <option value="Otros">📰 Otros</option>
                </select>
              </div>

              <!-- Contenido -->
              <div class="mb-4">
                <label for="contenido" class="form-label fw-bold">Contenido</label>
                <textarea
                  id="contenido"
                  v-model="contenido"
                  class="form-control"
                  rows="10"
                  placeholder="Escribe el contenido completo de tu noticia aquí..."
                  required
                  maxlength="5000"
                ></textarea>
                <small class="text-muted">{{ contenido.length }}/5000 caracteres</small>
              </div>

              <!-- Botones de acción -->
              <div class="d-flex gap-2">
                <button
                  type="submit"
                  class="btn btn-info btn-lg text-white fw-bold flex-grow-1"
                  :disabled="cargando"
                >
                  {{ cargando ? '⏳ Publicando...' : '✅ Publicar Noticia' }}
                </button>
                <router-link to="/" class="btn btn-outline-secondary btn-lg fw-bold">
                  Cancelar
                </router-link>
              </div>
            </form>

            <!-- Mensaje de error -->
            <div v-if="error" class="alert alert-danger mt-4" role="alert">
              {{ error }}
            </div>

            <!-- Mensaje de éxito -->
            <div v-if="exito" class="alert alert-success mt-4" role="alert">
              ✅ ¡Noticia publicada exitosamente! Redirigiendo...
            </div>
          </div>
        </div>

        <!-- Sección de consejos -->
        <div class="card border-0 bg-light mb-5">
          <div class="card-body">
            <h5 class="card-title fw-bold">💡 Consejos para una buena noticia:</h5>
            <ul class="list-unstyled">
              <li>✓ Usa un título claro y atractivo</li>
              <li>✓ Selecciona la categoría más relevante</li>
              <li>✓ Escribe contenido original y veraz</li>
              <li>✓ Organiza tu texto en párrafos claros</li>
              <li>✓ Revisa tu ortografía antes de publicar</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { collection, addDoc, serverTimestamp } from 'firebase/firestore'
import { db, auth } from '../firebase/config.js'

const router = useRouter()
const titulo = ref('')
const categoria = ref('')
const contenido = ref('')
const cargando = ref(false)
const error = ref('')
const exito = ref(false)

// Función para crear noticia
const crearNoticia = async () => {
  try {
    cargando.value = true
    error.value = ''
    exito.value = false

    // Validar campos
    if (!titulo.value || !categoria.value || !contenido.value) {
      error.value = 'Por favor completa todos los campos.'
      return
    }

    // Validar usuario
    const user = auth.currentUser
    if (!user) {
      error.value = 'Debes estar logueado para crear noticias.'
      return
    }

    // Agregar documento a Firestore
    await addDoc(collection(db, 'noticias'), {
      titulo: titulo.value,
      categoria: categoria.value,
      contenido: contenido.value,
      autorEmail: user.email,
      fecha: serverTimestamp(),
      likes: 0,
      comentarios: 0
    })

    // Mostrar mensaje de éxito
    exito.value = true

    // Redirigir a inicio después de 2 segundos
    setTimeout(() => {
      router.push('/')
    }, 2000)
  } catch (err) {
    console.error('Error al crear noticia:', err)
    error.value = 'Error al publicar la noticia. Intenta más tarde.'
  } finally {
    cargando.value = false
  }
}
</script>

<style scoped>
.card {
  border-radius: 15px;
}

.form-label {
  color: #333;
}

.form-control,
.form-select {
  border-radius: 8px;
  border: 1px solid #ddd;
  transition: border-color 0.3s ease;
}

.form-control:focus,
.form-select:focus {
  border-color: #17a2b8;
  box-shadow: 0 0 0 0.2rem rgba(23, 162, 184, 0.25);
}

.btn-info {
  background: linear-gradient(135deg, #17a2b8 0%, #117a8b 100%);
  border: none;
  border-radius: 8px;
}

.btn-info:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(23, 162, 184, 0.4);
}

textarea {
  resize: vertical;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}
</style>
