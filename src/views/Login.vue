<template>
  <div class="container">
    <div class="row justify-content-center">
      <div class="col-md-5">
        <div class="card shadow-lg border-0 mt-5">
          <div class="card-header bg-primary text-white text-center py-4">
            <h3 class="mb-0">🔑 Inicia Sesión</h3>
          </div>

          <div class="card-body p-5">
            <!-- Formulario de login -->
            <form @submit.prevent="iniciarSesion">
              <!-- Email -->
              <div class="mb-3">
                <label for="email" class="form-label">Correo Electrónico</label>
                <input
                  id="email"
                  v-model="email"
                  type="email"
                  class="form-control"
                  placeholder="tu@email.com"
                  required
                />
              </div>

              <!-- Contraseña -->
              <div class="mb-4">
                <label for="password" class="form-label">Contraseña</label>
                <input
                  id="password"
                  v-model="password"
                  type="password"
                  class="form-control"
                  placeholder="••••••••"
                  required
                />
              </div>

              <!-- Botón de envío -->
              <button
                type="submit"
                class="btn btn-primary w-100 btn-lg"
                :disabled="cargando"
              >
                {{ cargando ? 'Cargando...' : 'Iniciar Sesión' }}
              </button>
            </form>

            <!-- Mensaje de error -->
            <div v-if="error" class="alert alert-danger mt-3" role="alert">
              {{ error }}
            </div>

            <!-- Enlace a registro -->
            <hr class="my-4" />
            <p class="text-center mb-0">
              ¿No tienes cuenta?
              <router-link to="/registro" class="text-primary text-decoration-none fw-bold">
                Regístrate aquí
              </router-link>
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { signInWithEmailAndPassword } from 'firebase/auth'
import { auth } from '../firebase/config.js'

const router = useRouter()
const email = ref('')
const password = ref('')
const cargando = ref(false)
const error = ref('')

// Función para iniciar sesión
const iniciarSesion = async () => {
  try {
    cargando.value = true
    error.value = ''

    // Validar campos
    if (!email.value || !password.value) {
      error.value = 'Por favor completa todos los campos.'
      return
    }

    // Iniciar sesión con Firebase
    await signInWithEmailAndPassword(auth, email.value, password.value)

    // Redirigir a inicio
    router.push('/')
  } catch (err) {
    console.error('Error al iniciar sesión:', err)

    // Mensajes de error personalizados
    if (err.code === 'auth/user-not-found') {
      error.value = 'No encontramos una cuenta con ese correo.'
    } else if (err.code === 'auth/wrong-password') {
      error.value = 'Contraseña incorrecta.'
    } else if (err.code === 'auth/invalid-email') {
      error.value = 'Correo inválido.'
    } else {
      error.value = 'Error al iniciar sesión. Intenta más tarde.'
    }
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
  font-weight: 600;
  color: #333;
}

.form-control {
  border-radius: 8px;
  border: 1px solid #ddd;
  padding: 10px 15px;
  transition: border-color 0.3s ease;
}

.form-control:focus {
  border-color: #667eea;
  box-shadow: 0 0 0 0.2rem rgba(102, 126, 234, 0.25);
}

.btn-primary {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border: none;
  border-radius: 8px;
  font-weight: 600;
  transition: transform 0.2s ease;
}

.btn-primary:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
}

.btn-primary:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}
</style>
