<template>
  <div class="container">
    <div class="row justify-content-center">
      <div class="col-md-5">
        <div class="card shadow-lg border-0 mt-5">
          <div class="card-header bg-success text-white text-center py-4">
            <h3 class="mb-0">✍️ Crear Cuenta</h3>
          </div>

          <div class="card-body p-5">
            <!-- Formulario de registro -->
            <form @submit.prevent="registrarse">
              <!-- Nombre de usuario (opcional) -->
              <div class="mb-3">
                <label for="nombre" class="form-label">Nombre (Opcional)</label>
                <input
                  id="nombre"
                  v-model="nombre"
                  type="text"
                  class="form-control"
                  placeholder="Tu nombre"
                />
              </div>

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
              <div class="mb-3">
                <label for="password" class="form-label">Contraseña</label>
                <input
                  id="password"
                  v-model="password"
                  type="password"
                  class="form-control"
                  placeholder="••••••••"
                  required
                />
                <small class="text-muted">
                  Mínimo 6 caracteres
                </small>
              </div>

              <!-- Confirmar contraseña -->
              <div class="mb-4">
                <label for="confirmPassword" class="form-label">Confirmar Contraseña</label>
                <input
                  id="confirmPassword"
                  v-model="confirmPassword"
                  type="password"
                  class="form-control"
                  placeholder="••••••••"
                  required
                />
              </div>

              <!-- Botón de envío -->
              <button
                type="submit"
                class="btn btn-success w-100 btn-lg"
                :disabled="cargando"
              >
                {{ cargando ? 'Registrando...' : 'Registrarse' }}
              </button>
            </form>

            <!-- Mensaje de error -->
            <div v-if="error" class="alert alert-danger mt-3" role="alert">
              {{ error }}
            </div>

            <!-- Enlace a login -->
            <hr class="my-4" />
            <p class="text-center mb-0">
              ¿Ya tienes cuenta?
              <router-link to="/login" class="text-primary text-decoration-none fw-bold">
                Inicia sesión aquí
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
import { createUserWithEmailAndPassword } from 'firebase/auth'
import { auth } from '../firebase/config.js'

const router = useRouter()
const nombre = ref('')
const email = ref('')
const password = ref('')
const confirmPassword = ref('')
const cargando = ref(false)
const error = ref('')

// Función para registrarse
const registrarse = async () => {
  try {
    cargando.value = true
    error.value = ''

    // Validar campos
    if (!email.value || !password.value || !confirmPassword.value) {
      error.value = 'Por favor completa todos los campos requeridos.'
      return
    }

    // Validar que las contraseñas coincidan
    if (password.value !== confirmPassword.value) {
      error.value = 'Las contraseñas no coinciden.'
      return
    }

    // Validar longitud de contraseña
    if (password.value.length < 6) {
      error.value = 'La contraseña debe tener al menos 6 caracteres.'
      return
    }

    // Crear usuario en Firebase
    await createUserWithEmailAndPassword(auth, email.value, password.value)

    // Redirigir a inicio
    router.push('/')
  } catch (err) {
    console.error('Error al registrarse:', err)

    // Mensajes de error personalizados
    if (err.code === 'auth/email-already-in-use') {
      error.value = 'Este correo ya está registrado.'
    } else if (err.code === 'auth/invalid-email') {
      error.value = 'Correo inválido.'
    } else if (err.code === 'auth/weak-password') {
      error.value = 'La contraseña es muy débil. Usa mayúsculas, minúsculas y números.'
    } else {
      error.value = 'Error al registrarse. Intenta más tarde.'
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
  border-color: #28a745;
  box-shadow: 0 0 0 0.2rem rgba(40, 167, 69, 0.25);
}

.btn-success {
  background: linear-gradient(135deg, #28a745 0%, #1e7e34 100%);
  border: none;
  border-radius: 8px;
  font-weight: 600;
  transition: transform 0.2s ease;
}

.btn-success:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(40, 167, 69, 0.4);
}

.btn-success:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}
</style>
