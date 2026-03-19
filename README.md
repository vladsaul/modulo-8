# 📰 Portafolio de Noticias - Módulo 8

## 📋 Descripción del Proyecto

**Portafolio de Noticias** es una aplicación web moderna y profesional desarrollada como proyecto final del Módulo 8. Permite a usuarios registrarse, crear, leer y comentar noticias en tiempo real, con una interfaz intuitiva y responsive.

### Características Principales:

✅ **Autenticación Completa** - Registro e inicio de sesión con Firebase Auth  
✅ **CRUD de Noticias** - Crear, leer, actualizar y gestionar noticias  
✅ **Sistema de Comentarios** - Comentar en noticias (solo logueados)  
✅ **Historial Local** - Seguimiento automático de noticias vistas  
✅ **Diseño Responsive** - Interface moderna con Bootstrap 5  
✅ **Ordenamiento Automático** - Noticias ordenadas de más a menos reciente  
✅ **Gestión de Usuarios** - Sesiones y control de acceso  

---

## 🛠️ Tecnologías Utilizadas

| Tecnología | Versión | Propósito |
|-----------|---------|----------|
| **Vue.js** | 3.3.4 | Framework JavaScript |
| **Vite** | 4.4.9 | Bundler y dev server |
| **Vue Router** | 4.2.4 | Enrutamiento de aplicación |
| **Firebase** | 10.4.0 | Backend (Auth + Firestore) |
| **Bootstrap** | 5.3.1 | Estilos y componentes |
| **Composition API** | 3.3.4 | API moderna de Vue |

---

## 📁 Estructura del Proyecto

```
M8/
├── src/
│   ├── components/          # Componentes reutilizables
│   │   ├── Navbar.vue       # Barra de navegación
│   │   └── Footer.vue       # Pie de página
│   ├── views/               # Vistas/Páginas principales
│   │   ├── Home.vue         # Página de inicio
│   │   ├── NewsDetail.vue   # Detalle de noticia
│   │   ├── Login.vue        # Inicio de sesión
│   │   ├── Register.vue     # Registro de usuario
│   │   └── CreateNews.vue   # Crear noticia
│   ├── router/
│   │   └── index.js         # Configuración de rutas
│   ├── firebase/
│   │   └── config.js        # Configuración de Firebase
│   ├── App.vue              # Componente principal
│   └── main.js              # Punto de entrada
├── public/                  # Archivos estáticos
├── index.html              # HTML principal
├── vite.config.js          # Configuración de Vite
├── package.json            # Dependencias
├── .gitignore             # Archivos ignorados por Git
└── README.md              # Este archivo
```

---

## 🚀 Instalación y Configuración

### Requisitos Previos

- **Node.js** (v14 o superior)
- **npm** (v6 o superior)
- Cuenta en **Firebase** (gratuita)
- **Git** para control de versiones

### Paso 1: Clonar el Repositorio

```bash
git clone https://github.com/tu-usuario/modulo-8.git
cd modulo-8
```

### Paso 2: Instalar Dependencias

```bash
npm install
```

Este comando instalará:
- vue@3.3.4
- vue-router@4.2.4
- firebase@10.4.0
- bootstrap@5.3.1
- Y todas las herramientas de desarrollo necesarias

### Paso 3: Configurar Firebase

#### 3.1 Crear un Proyecto en Firebase

1. Ve a [console.firebase.google.com](https://console.firebase.google.com)
2. Haz clic en "Agregar Proyecto"
3. Completa el formulario:
   - **Nombre del Proyecto**: "modulo-8" (o el que prefieras)
   - Acepta las opciones predeterminadas
4. Espera a que se cree el proyecto

#### 3.2 Habilitar Firebase Authentication

1. En la consola de Firebase, ve a **Authentication**
2. Haz clic en **Comenzar**
3. En la pestaña **Sign-in method**, activa:
   - ✅ Correo electrónico/Contraseña

#### 3.3 Crear Base de Datos Firestore

1. Ve a **Firestore Database**
2. Haz clic en **Create database**
3. Selecciona:
   - Modo: **Test mode** (para desarrollo)
   - Ubicación: La más cercana a ti
4. Haz clic en **Create**

#### 3.4 Obtener Credenciales de Firebase

1. Ve a **Project Settings** (⚙️)
2. Busca la sección **SDK setup and configuration**
3. En **Web**, copia el objeto `firebaseConfig`
4. Debe verse así:

```javascript
{
  apiKey: "AIzaSyD...",
  authDomain: "modulo-8-xxx.firebaseapp.com",
  projectId: "modulo-8-xxx",
  storageBucket: "modulo-8-xxx.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abc123def456"
}
```

#### 3.5 Configurar el Archivo `src/firebase/config.js`

Abre `src/firebase/config.js` y reemplaza los valores:

```javascript
const firebaseConfig = {
  apiKey: "TU_API_KEY", // ← Reemplaza aquí
  authDomain: "tu-proyecto.firebaseapp.com", // ← Reemplaza aquí
  projectId: "tu-proyecto-id", // ← Reemplaza aquí
  storageBucket: "tu-proyecto.appspot.com", // ← Reemplaza aquí
  messagingSenderId: "tu-sender-id", // ← Reemplaza aquí
  appId: "tu-app-id" // ← Reemplaza aquí
}
```

### Paso 4: Ejecutar en Desarrollo

```bash
npm run dev
```

La aplicación estará disponible en:
```
http://localhost:5173
```

Abre tu navegador y ¡disfruta! 🎉

---

## 📦 Instalación de Dependencias Detallada

Si prefieres entender qué instala cada comando:

```bash
# Instala todas las dependencias del package.json
npm install

# O instala paquetes individuales:
npm install vue@3.3.4          # Vue.js 3
npm install vue-router@4.2.4   # Enrutamiento
npm install firebase@10.4.0    # Firebase
npm install bootstrap@5.3.1    # Bootstrap CSS
npm install -D vite            # Bundler (dev)
npm install -D @vitejs/plugin-vue  # Plugin de Vue para Vite
npm install -D gh-pages        # Para desplegar en GitHub Pages
```

---

## 🏗️ Construcción para Producción

### Paso 1: Compilar el Proyecto

```bash
npm run build
```

Esto genera una carpeta `dist/` con los archivos optimizados.

### Paso 2: Previsualizaer Localmente (Opcional)

```bash
npm run preview
```

---

## 🌐 Despliegue en GitHub Pages

### Requisitos:
- Repositorio en GitHub
- Instalación de `gh-pages` (ya incluida en package.json)

### Pasos:

#### 1. Crear Repositorio en GitHub

1. Crea un nuevo repositorio en [github.com/new](https://github.com/new)
2. Nombre: `modulo-8`
3. NO inicialices con README

#### 2. Vincular Repositorio Local

```bash
git init
git add .
git commit -m "Primera versión del proyecto Módulo 8"
git branch -M main
git remote add origin https://github.com/tu-usuario/modulo-8.git
git push -u origin main
```

#### 3. Configurar GitHub Pages

Edita `vite.config.js` y asegúrate que `base` sea correcto:

```javascript
// Para: https://tu-usuario.github.io/modulo-8/
base: '/modulo-8/'

// Para: https://tu-usuario.github.io/ (tu proyecto principal)
base: '/'
```

#### 4. Desplegar

```bash
npm run deploy
```

Esto ejecutará `npm run build && gh-pages -d dist`, que:
1. Compila el proyecto
2. Sube los archivos a la rama `gh-pages`

**¡Listo!** Tu aplicación está en: `https://tu-usuario.github.io/modulo-8/`

---

## 🔐 Reglas de Seguridad en Firestore

Reemplaza las reglas en Firebase Console → Firestore → Reglas en la pestaña Reglas:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Noticias: Cualquiera puede leer, solo logueados pueden escribir
    match /noticias/{document=**} {
      allow read: if true;
      allow create: if request.auth != null;
      allow update, delete: if request.auth.uid == resource.data.uid;
    }
    
    // Comentarios: Cualquiera puede leer, solo logueados pueden comentar
    match /comentarios/{document=**} {
      allow read: if true;
      allow create: if request.auth != null;
      allow delete: if request.auth.uid == resource.data.uid;
    }
  }
}
```

---

## 🎓 Características Implementadas

### ✅ Autenticación
- Registro de nuevos usuarios
- Inicio de sesión
- Cierre de sesión
- Validación de contraseñas
- Recuperación de errores auth

### ✅ CRUD de Noticias
- **Create**: Formulario para crear noticias
- **Read**: Lista en Home + Detalle individual
- **Update**: Editables por el autor (si implementas)
- **Delete**: Opción para eliminar propias noticias

### ✅ Comentarios
- Visualizar comentarios existentes
- Agregar comentarios (solo logueados)
- Mostrar autor y fecha
- Ordenamiento por fecha

### ✅ Historial Local
- Registro automático de noticias vistas
- Sidebar en Home con últimas vistas
- Persistencia en `localStorage`
- Función para limpiar historial

### ✅ Diseño
- Navbar responsive con Bootstrap
- Hero section en Home
- Footer en todas las páginas
- Tarjetas de noticias atractivas
- Diseño mobile-first

---

## 📸 Capturas de Pantalla

> [Aquí irían capturas del proyecto funcionando]

---

## 🐛 Solución de Problemas

### Error: "apiKey is invalid"
**Causa**: No copiaste correctamente las credenciales de Firebase
**Solución**: Copia nuevamente desde `Project Settings > SDK setup`

### Error: "Cannot read property 'email' of null"
**Causa**: Intenta acceder a usuario no autenticado
**Solución**: El código ya lo previene, pero verifica en el navegador las reglas de Firestore

### El proyecto no se ve en GitHub Pages
**Causa**: Base path incorrecto en `vite.config.js`
**Solución**: Asegúrate que `base: '/modulo-8/'` coincida con el nombre del repositorio

### Noticias no se guardan
**Causa**: Firestore no está habilitado o reglas son muy restrictivas
**Solución**: Verifica en Firebase Console que la colección `noticias` existe

---

## 🎥 Video Explicativo

**[AQUÍ IRÁ EL LINK DEL VIDEO EXPLICATIVO]**

En el video se explica:
- Configuración inicial de Firebase
- Flujo de la aplicación
- Cómo usar todas las funcionalidades
- Despliegue en GitHub Pages

---

## 📝 Notas Importantes

1. **Seguridad**: Las credenciales de Firebase en el código están públicas (es seguro, el API Key está restringido)
2. **Datos**: Los datos en Firestore son reales, no locales
3. **Límites Gratuitos**: Firebase free tier incluye:
   - 50,000 lecturas/día
   - 20,000 escrituras/día
   - 1GB de almacenamiento
4. **Idioma**: Todo el código está en español por requisitos académicos
5. **Responsive**: Probado en mobile, tablet y desktop

---

## 🤝 Contribuciones

Este es un proyecto académico finalizado. Si tienes mejoras, siéntete libre de crear un fork.

---

## 📄 Licencia

Proyecto académico - Módulo 8

---

## 👨‍💻 Autor

Desarrollado como proyecto final de **Módulo 8** del programa académico.

---

## 📞 Soporte

Para dudas o problemas:
1. Revisa la sección "Solución de Problemas"
2. Consulta la [documentación de Vue.js](https://vuejs.org)
3. Consulta la [documentación de Firebase](https://firebase.google.com/docs)

---

## ✨ Características Futuras

- [ ] Edición de noticias
- [ ] Búsqueda y filtrado
- [ ] Sistema de likes
- [ ] Notificaciones
- [ ] Perfil de usuario
- [ ] Noticias guardadas

---

## 📊 Información de Deployment

| Plataforma | URL | Estado |
|-----------|-----|--------|
| GitHub Pages | https://usuario.github.io/modulo-8/ | 🚀 En vivo |
| Firebase Hosting | (Opcional) | ⏳ No configurado |
| Vercel | (Opcional) | ⏳ No configurado |

---

**¡Gracias por usar Portafolio de Noticias! 📰**
