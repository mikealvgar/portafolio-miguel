# AGENTS.md

Guía de desarrollo, arquitectura y reglas operativas para agentes de Inteligencia Artificial (Antigravity, Gemini, Claude, Copilot, Cursor, etc.) que trabajen en este repositorio.

---

## 1. Descripción del Proyecto

**portafolio-miguel** es el sitio web personal y blog técnico de **Miguel Alvarez Garcia**, Ingeniero Informático y Desarrollador Frontend Web & Móvil. El proyecto destaca su experiencia profesional, habilidades técnicas, proyectos, y una sección de blog con artículos técnicos orientados a desarrollo asistido por IA, arquitecturas frontend y metodologías ágiles.

---

## 2. Stack Tecnológico

| Categoría | Tecnología / Librería | Versión | Propósito |
| :--- | :--- | :--- | :--- |
| **Core Framework** | React | `^19.2.8` | Biblioteca de UI declarativa y basada en componentes |
| **Build Tool & Bundler** | Vite | `^8.2.0` | Servidor de desarrollo ultrarrápido y empaquetador de producción |
| **Lenguaje** | TypeScript | `~6.0.2` | Tipado estático estricto |
| **Enrutamiento** | React Router DOM | `^7.18.2` | SPA Router con soporte para parámetros dinámicos |
| **Estilos** | Vanilla CSS | Modern CSS | Sistema de diseño propio sin frameworks utility-first (No Tailwind) |
| **Animaciones** | Framer Motion | `^13.0.0` | Animaciones fluidas, scroll reveals y transiciones de estado |
| **Linter** | Oxlint | `^1.75.0` | Linter de alto rendimiento en Rust |
| **Iconografía** | Lucide React / React Icons | `^1.31.0` / `^5.7.0` | Iconos de interfaz y logotipos de tecnologías |
| **Contenido Blog** | React Markdown | `^10.1.0` | Renderizado dinámico de artículos en formato Markdown |
| **SEO & Metadatos** | React Helmet Async | `^3.0.0` | Gestión dinámica de tags `<head>`, Open Graph y Twitter Cards |
| **Despliegue** | Vercel | SPA Configuration | Despliegue estático con reescritura de URLs en `vercel.json` |

---

## 3. Estructura del Directorio

```text
portafolio-miguel/
├── public/
│   ├── CV_Miguel_Alvarez.pdf      # Archivo descargable del Curriculum Vitae
│   ├── favicon.svg                # Favicon del sitio
│   ├── posts/                     # Archivos Markdown de los artículos del blog
│   │   ├── el-poder-del-plan.md
│   │   ├── figma-mcp.md
│   │   ├── herdr-profundidad.md
│   │   ├── mi-primer-post.md
│   │   ├── qa-criterios.md
│   │   └── que-son-las-skills.md
│   └── *.png / *.jpg              # Banners y recursos gráficos de posts y perfil
├── scripts/
│   └── prerender.mjs              # Genera el HTML de cada ruta
├── src/
│   ├── assets/                    # Recursos estáticos locales importables
│   ├── components/                # Componentes reutilizables de UI
│   │   ├── ContactSection.tsx     # Formulario de contacto y sus estados
│   │   ├── Hero.tsx               # Portada
│   │   ├── LatestPosts.tsx        # Artículos recientes en el inicio
│   │   ├── Navigation.tsx         # Menú principal con anclas
│   │   ├── ProjectsSection.tsx    # Proyectos destacados
│   │   └── ...                    # Reveal, ScrollManager, Section, Seo, ShareButton
│   ├── data/                      # Datos estáticos e interfaces
│   │   ├── contact.ts             # Envío del formulario
│   │   ├── postContent.ts         # Carga del Markdown
│   │   ├── profile.ts             # Datos personales y enlaces
│   │   ├── projects.ts            # Proyectos destacados
│   │   └── posts.ts               # Catálogo de posts (id, title, date, thumbnail, file)
│   ├── pages/                     # Vistas / Páginas de la aplicación
│   │   ├── BlogList.tsx           # Catálogo/Listado de artículos del blog
│   │   ├── BlogPost.tsx           # Vista individual de lectura de artículo
│   │   └── Home.tsx               # Portafolio principal (Hero, Experiencia, IA, Skills)
│   ├── App.tsx                    # Enrutador principal con HelmetProvider
│   ├── entry-server.tsx           # Entrada para generar el HTML en el build
│   ├── index.css                  # Sistema de diseño global, tokens CSS y utilidades
│   └── main.tsx                   # Punto de entrada de React 19
├── .gitignore
├── .oxlintrc.json                 # Configuración de Oxlint
├── AGENTS.md                      # Instrucciones para agentes de IA (este archivo)
├── index.html                     # Plantilla base HTML con metadatos OpenGraph por defecto
├── package.json                   # Dependencias y scripts de ejecución
├── tsconfig.app.json              # Configuración TypeScript para la aplicación
├── tsconfig.json                  # Configuración TypeScript raíz
├── tsconfig.node.json             # Configuración TypeScript para herramientas de Node
├── vercel.json                    # Reglas de enrutamiento SPA para Vercel
└── vite.config.ts                 # Configuración de plugins de Vite
```

---

## 4. Comandos de Desarrollo y Verificación

| Comando | Acción |
| :--- | :--- |
| `npm run dev` | Inicia el servidor local de desarrollo con HMR (por defecto en `http://localhost:5173`). |
| `npm run build` | Ejecuta verificación de tipos con `tsc -b` y compila con `vite build` y genera el HTML de cada ruta con `scripts/prerender.mjs`. |
| `npm run lint` | Ejecuta el linter `oxlint` para detectar problemas en código React y TypeScript. |
| `npm run preview` | Levanta un servidor local para previsualizar los archivos generados en `dist/`. |

> [!IMPORTANT]
> Antes de dar por finalizada cualquier tarea o cambio en el código, el agente debe ejecutar `npm run lint` y `npm run build` para garantizar que no existan errores de compilación ni advertencias de linting.

---

## 5. Sistema de Diseño y Reglas de Estilo

1. **Tokens CSS (`src/index.css`)**:
   - Fondo `--bg-color: #14122B`, tarjetas `--bg-card` y elementos elevados `--bg-raised`.
   - Texto `--text-main: #F5F3FF`, `--text-muted: #B9B4D6` y `--text-on-color: #14122B` sobre bloques de color.
   - Verde `--green` (principal, proyectos y experiencia), violeta `--violet` (IA y blog), amarillo `--yellow` (stack) y coral `--coral` (contacto).
   - `--accent-color` es el color activo. Cada sección lo define con `.accent-green`, `.accent-violet`, `.accent-yellow` o `.accent-coral`.
   - Tipografía principal: `'Outfit', sans-serif` (importada desde Google Fonts).

2. **Clases Principales**:
   - `.card`: Tarjeta con fondo sólido y borde sutil. `.project-card`: bloque de color sólido.
   - `.skill-chip`: Píldora de tecnología; su icono usa el color de la sección.
   - `.btn-primary` / `.btn-secondary`: Botón sólido y botón con contorno.
   - `.text-accent` / `.text-muted`: Colores para jerarquía de texto.
   - `.heading-xl` / `.heading-lg` / `.heading-md`: Tamaños de encabezados.

3. **Restricciones de Diseño**:
   - **No instalar ni usar TailwindCSS** a menos que el usuario lo solicite explícitamente. Se debe mantener la coherencia con Vanilla CSS y las variables definidas en `src/index.css`.
   - Mantener el modo oscuro, el color propio de cada sección y un contraste mínimo WCAG AA.
   - No escribir colores directos en los componentes: usar las variables CSS.

---

## 6. Arquitectura del Blog y Gestión de Contenido

El blog utiliza un patrón desacoplado híbrido:

1. **Metadatos (`src/data/posts.ts`)**:
   Cada post se registra en el arreglo `posts`:
   ```typescript
   export interface Post {
     id: string;          // Slug para la URL (/blog/:id)
     title: string;       // Título visible del post
     date: string;        // Fecha ISO 'AAAA-MM-DD' (ordena el blog)
     description: string; // Resumen corto para tarjetas y meta tags SEO
     thumbnail: string;   // Ruta a la imagen en /public (ej: '/plan-banner.png')
     file: string;        // Nombre del archivo Markdown en /public/posts/
   }
   ```

2. **Cuerpo del Artículo (`public/posts/*.md`)**:
   - Los artículos se redactan en formato Markdown estándar.
   - El build los incluye en el HTML (`scripts/prerender.mjs`); al navegar dentro del sitio se cargan con `fetchPost` (`src/data/postContent.ts`). Se renderizan con `ReactMarkdown`.
   - Se estilizan automáticamente mediante el contenedor `.markdown-body` definido en `src/index.css`.

3. **Cómo Agregar un Nuevo Post**:
   1. Crear el archivo `public/posts/<nombre-post>.md`.
   2. Agregar la imagen de portada en `public/<imagen-banner>.png`.
   3. Registrar el nuevo post al final de `src/data/posts.ts`; el orden lo decide la fecha.
   4. Verificar que la vista de detalle y el compartir nativo funcionen correctamente.

---

## 7. Reglas y Buenas Prácticas para Agentes

1. **TypeScript Estricto**:
   - Definir interfaces explícitas para props y estructuras de datos.
   - Evitar el uso de `any`. Usar tipos específicos (`React.ChangeEvent<HTMLInputElement>`, `Variants` de `framer-motion`, etc.).
   - Utilizar importaciones de tipo explícitas: `import type { Variants } from 'framer-motion';`.

2. **Componentes React 19**:
   - Usar componentes funcionales con hooks estándar (`useState`, `useEffect`, `useParams`, `useLocation`).
   - Asegurarse de que los hooks cumplan con las reglas de React (`react/rules-of-hooks`).
   - Evitar dependencias innecesarias en `useEffect`.

3. **SEO & Accesibilidad**:
   - Cada página o vista debe incluir `<Seo>` (usa `Helmet`) con su correspondiente `<title>`, `<meta name="description">` y propiedades Open Graph (`og:title`, `og:description`, `og:image`).
   - Todas las imágenes (`<img>`) deben incluir atributo `alt` descriptivo.
   - Usar etiquetas semánticas (`<nav>`, `<section>`, `<header>`, `<footer>`, `<main>`).

4. **Animaciones Fluidas**:
   - Usar el componente `Reveal`. No animar la opacidad: el contenido debe verse aunque la animación o JavaScript fallen.
   - Respetar `prefers-reduced-motion`.
   - En secciones con scroll, usar `whileInView="visible"` con `viewport={{ once: true }}` para evitar reanimaciones molestas.

5. **Idioma y Tono**:
   - El contenido de la interfaz de usuario, títulos y publicaciones está en **español**.
   - Los nombres de variables, funciones, componentes y archivos deben mantenerse en **inglés** o según el estándar existente (`ContactSection.tsx`, `getSkillIcon`, `posts.ts`).

---

## 8. Guía de Modificación de Secciones del Portafolio

- **Hero & Presentación**: Modificar en `src/components/Hero.tsx`. Enlaces, disponibilidad y foto están en `src/data/profile.ts`.
- **Proyectos destacados**: Editar `src/data/projects.ts`.
- **Experiencia Laboral**: Actualizar las tarjetas en la sección `Experiencia` de `src/pages/Home.tsx`.
- **Desarrollo con IA & Metodologías**: Mantener y expandir en la sección `Desarrollo Asistido por IA` de `src/pages/Home.tsx`.
- **Stack de Tecnologías & Iconos**:
  - Para agregar un nuevo icono de lenguaje o herramienta, registrarlo en la función `getSkillIcon` en `src/pages/Home.tsx` utilizando `react-icons/si` o `react-icons/fa`.
  - Añadir el nombre al array correspondiente en la sección `Stack Tecnológico`.
- **Formulario de Contacto**: `src/data/contact.ts` envía JSON a `VITE_CONTACT_ENDPOINT` (clave pública opcional en `VITE_CONTACT_ACCESS_KEY`). Sin esa variable, abre un enlace `mailto:`.
