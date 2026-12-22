# <p align="center">🌌 MarioWorld — Portafolio Profesional</p>

<p align="center">
Portafolio personal desarrollado para presentar mi perfil como desarrollador de software, mis proyectos, experiencia, tecnologías y formas de contacto mediante una interfaz moderna, minimalista e inspirada en la tranquilidad del cielo nocturno.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/TailwindCSS-06B6D4?style=flat&logo=tailwindcss&logoColor=white" alt="Tailwind CSS">
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black" alt="JavaScript">
  <img src="https://img.shields.io/badge/PostCSS-DD3A0A?style=flat&logo=postcss&logoColor=white" alt="PostCSS">
  <img src="https://img.shields.io/badge/Vite-646CFF?style=flat&logo=vite&logoColor=white" alt="Vite JS">
  <img src="https://img.shields.io/badge/Vitest-6E9F18?style=flat&logo=vitest&logoColor=white" alt="Vitest">
  <img src="https://img.shields.io/badge/Google%20Analytics-E37400?style=flat&logo=googleanalytics&logoColor=white" alt="Google Analytics 4">
  <img src="https://img.shields.io/badge/EmailJS-FFB300?style=flat" alt="EmailJS">
  <img src="https://img.shields.io/badge/GitHub%20Actions-2088FF?style=flat&logo=githubactions&logoColor=white" alt="GitHub Actions">
  <img src="https://img.shields.io/badge/Vercel-000000?style=flat&logo=vercel&logoColor=white" alt="Vercel">
</p>

---

# 📖 Acerca del Proyecto

**MarioWorld** es mi portafolio profesional como desarrollador de software, diseñado para mostrar mis conocimientos, proyectos y experiencia mediante una interfaz moderna, elegante y minimalista.

El sitio fue desarrollado utilizando **HTML, Tailwind CSS y JavaScript**, priorizando el rendimiento, la accesibilidad y una experiencia de usuario fluida.

La identidad visual está inspirada en un **cielo nocturno**, utilizando un fondo oscuro con estrellas animadas de forma sutil para transmitir calma, profesionalidad y un estilo tecnológico sin recurrir a efectos exagerados.

---

# ✨ Características Principales

- 🌌 Fondo animado inspirado en el espacio profundo.
- 🌐 Soporte bilingüe **Español / Inglés** con selector `ES | EN` en el header, detección del idioma del navegador y persistencia en `localStorage`.
- 📊 Analítica de tráfico con **Google Analytics 4** y aviso de **consentimiento de cookies** (opt-in, con opción para cambiar la preferencia desde el footer).
- 🎨 Diseño minimalista y completamente responsive.
- ⚡ Navegación fluida entre secciones.
- 👨‍💻 Presentación profesional del perfil.
- 🛠 Sección dedicada a tecnologías utilizadas.
- 🚀 Galería de proyectos desarrollados.
- 💼 Experiencia profesional y formación académica.
- 📜 Certificaciones y logros.
- 📬 Formulario de contacto funcional mediante EmailJS.
- 🔗 Acceso directo a GitHub, LinkedIn y otras redes profesionales.
- ♿ Diseño accesible y optimizado para distintos dispositivos.
- 🧪 Pruebas unitarias con Vitest y pipeline de CI en GitHub Actions.

---

# 🛠 Tecnologías Utilizadas

### Frontend

- HTML5
- Tailwind CSS
- JavaScript (ES6)
- Vite JS

### Estilos

- Tailwind CSS
- PostCSS

### Comunicación y Analítica

- EmailJS
- Google Analytics 4 (con consentimiento de cookies)

### Testing y CI/CD

- Vitest
- GitHub Actions

### Despliegue

- Vercel

### Herramientas

- Git
- GitHub
- Visual Studio Code

---

# 📁 Estructura del Proyecto

```text
PortafolioWeb/
├── .github/workflows/ci.yml   # Pipeline de CI (tests + build)
├── css/
│   ├── input.css              # Fuente de estilos (Tailwind)
│   └── styles.css             # Hoja de estilos compilada
├── data/
│   ├── content.js             # Datos del portafolio ({ es, en })
│   └── translations.js        # Textos de la interfaz (ES/EN)
├── js/
│   ├── analytics.js           # GA4 + banner de consentimiento de cookies
│   ├── animations.js          # Animaciones de entrada y scroll
│   ├── contact.js             # Validación y envío con EmailJS
│   ├── i18n.js                # Sistema de idiomas ES/EN
│   ├── main.js                # Punto de entrada
│   ├── navigation.js          # Header, scroll activo y menú móvil
│   ├── render.js              # Renderizado dinámico de secciones
│   └── starfield.js           # Fondo animado de estrellas
├── public/assets/             # CV, íconos e imágenes de proyectos
├── tests/                     # Pruebas unitarias con Vitest
├── .env.example               # Plantilla de variables de entorno
└── index.html
```

---

# 🚀 Instalación

### 1. Clonar el repositorio

```bash
git clone https://github.com/K1lluaZk/PortafolioWeb.git
```

### 2. Entrar al proyecto

```bash
cd PortafolioWeb
```

### 3. Instalar dependencias

```bash
npm install
```

### 4. Configurar variables de entorno

Copia `.env.example` a `.env` y completa tus credenciales:

```env
VITE_EMAILJS_SERVICE_ID=
VITE_EMAILJS_TEMPLATE_ID=
VITE_EMAILJS_PUBLIC_KEY=
VITE_GA_MEASUREMENT_ID=
```

- `VITE_EMAILJS_*`: credenciales de EmailJS para el formulario de contacto.
- `VITE_GA_MEASUREMENT_ID`: ID de medición de Google Analytics 4 (`G-XXXXXXXXXX`). Si se deja vacío, la analítica y el banner de cookies permanecen desactivados.

### 5. Ejecutar en modo desarrollo

```bash
npm run dev
```

---

# 🧰 Scripts Disponibles

| Comando | Descripción |
|---|---|
| `npm run dev` | Inicia el servidor de desarrollo con Vite. |
| `npm run build` | Genera la build de producción en `dist/`. |
| `npm run build:css` | Recompila `css/styles.css` a partir de `css/input.css` (Tailwind CSS minificado). |
| `npm run preview` | Previsualiza localmente la build de producción. |
| `npm test` | Ejecuta las pruebas unitarias con Vitest. |
| `npm run test:watch` | Ejecuta Vitest en modo observador. |

> Si modificas `css/input.css`, ejecuta `npm run build:css` antes de `npm run build`.

---

# 🧪 Pruebas e Integración Continua

El proyecto incluye pruebas unitarias con **Vitest** para validar:

- Detección, cambio y fallback de idiomas (`tests/i18n.test.js`).
- Paridad de claves entre español e inglés en la interfaz y el contenido (`tests/translations.test.js`).
- Validación del ID de GA4, consentimiento y limpieza de cookies (`tests/analytics.test.js`).

El workflow de **GitHub Actions** (`.github/workflows/ci.yml`) ejecuta `npm test` y `npm run build` en cada push o pull request hacia `main` y `dev`.

---

# 🎨 Diseño

El diseño del portafolio se basa en una estética limpia y elegante, donde el contenido es el principal protagonista.

Entre sus características destacan:

- Fondo oscuro inspirado en el cielo nocturno.
- Estrellas con animaciones sutiles.
- Amplios espacios en blanco.
- Tipografía moderna.
- Componentes minimalistas.
- Transiciones suaves.
- Navegación intuitiva.

---

# 📬 Formulario de Contacto

El portafolio incorpora un formulario de contacto funcional utilizando **EmailJS**, permitiendo enviar mensajes directamente desde la página sin necesidad de desarrollar un backend dedicado.

Los mensajes enviados incluyen:

- Nombre del remitente.
- Correo electrónico.
- Asunto.
- Mensaje.

---

# 📱 Capturas de Pantalla

<img width="1326" height="633" alt="image" src="https://github.com/user-attachments/assets/366c5fe7-a60f-4a87-8bdd-5d92e4ae672e" />
<img width="1905" height="946" alt="image" src="https://github.com/user-attachments/assets/13af6ca3-651f-4ca8-9fdf-050b1cdf4ddb" />
<img width="1297" height="547" alt="image" src="https://github.com/user-attachments/assets/33473611-846d-4215-b987-f23844ea6883" />


---

# 🌐 Demo

**Sitio web**

👉 https://marioworld.do

---

# 👨‍💻 Autor

**Mario Suero (K1lluaZk)**

GitHub:
https://github.com/K1lluaZk

LinkedIn:
https://www.linkedin.com/in/mario-de-jesus-suero-de-leon-4431602a8

---

# 📄 Licencia

Este proyecto se distribuye bajo la **Licencia MIT**.
