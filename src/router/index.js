import { createRouter, createWebHashHistory } from 'vue-router'
import { auth } from '../firebase/config.js'

// Importar vistas
import Home from '../views/Home.vue'
import NewsDetail from '../views/NewsDetail.vue'
import Login from '../views/Login.vue'
import Register from '../views/Register.vue'
import CreateNews from '../views/CreateNews.vue'

// Definir rutas
const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home
  },
  {
    path: '/noticia/:id',
    name: 'NewsDetail',
    component: NewsDetail
  },
  {
    path: '/login',
    name: 'Login',
    component: Login
  },
  {
    path: '/registro',
    name: 'Register',
    component: Register
  },
  {
    path: '/crear-noticia',
    name: 'CreateNews',
    component: CreateNews,
    meta: { requiresAuth: true } // Proteger con autenticación
  }
]

// Crear router
const router = createRouter({
  history: createWebHashHistory(),
  routes
})

// Guard de navegación para rutas protegidas
router.beforeEach((to, from, next) => {
  if (to.meta.requiresAuth) {
    // Verificar si el usuario está autenticado
    const user = auth.currentUser
    if (user) {
      next()
    } else {
      // Redirigir a login si no está autenticado
      next({ name: 'Login' })
    }
  } else {
    next()
  }
})

export default router
