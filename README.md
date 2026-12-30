# Manuel Honrado Vega — Portfolio Personal

> Portfolio web personal construido con React, TypeScript, Vite y Tailwind CSS.
> Diseño dark minimalista con fondo barroco interactivo, cursor magnético y animaciones elegantes.

**Web:** https://portfolio-pearl-two-wtadehf6sh.vercel.app
**Autor:** Manuel Honrado Vega
**Email:** myjhonradov@gmail.com
**LinkedIn:** [linkedin.com/in/manuel-honrado-desarrollador](https://www.linkedin.com/in/manuel-honrado-desarrollador)
**GitHub:** [github.com/Manumost93](https://github.com/Manumost93)

---

## Sobre el proyecto

Este portfolio presenta mi perfil como **Desarrollador Junior Fullstack** con un background híbrido:

- Desarrollo fullstack en React, TypeScript, Node.js y ASP.NET Core / .NET
- Ciberseguridad aplicada: JWT, OWASP, autenticación por roles (SecureFM SOC)
- Experiencia técnica real en mantenimiento, instalaciones y entornos facility tech

El diseño visual combina un aesthetic dark minimalista con una imagen barroca de fondo (fresco de iglesia) que responde al movimiento del ratón con efecto parallax. Construido como SPA con animaciones fluidas, layout responsive y navegación por sidebar.

---

## Tecnologías utilizadas

| Capa | Tecnología |
|---|---|
| Framework | React 19 |
| Lenguaje | TypeScript |
| Bundler | Vite |
| Estilos | Tailwind CSS v3 |
| Animaciones | Framer Motion (`LazyMotion`) |
| Iconos | Lucide React |
| Fuentes | Inter y JetBrains Mono, servidas desde el propio sitio |
| Deploy | Vercel |

---

## Secciones

- **Inicio**: presentación, disponibilidad y terminal interactiva
- **Resumen**: métricas; proyectos y certificaciones se cuentan solos desde los datos
- **Proyectos**: tarjetas con filtros por área y ficha de detalle
- **Stack** y **Dominio por área**
- **Intereses**, **Experiencia** y **Formación**
- **Contacto**: email (con botón de copiar), LinkedIn, GitHub y CV

---

## Funcionalidades

- **Terminal interactiva**: `ayuda`, `sobre-mi`, `proyectos`, `stack`, `experiencia`, `contacto`, `cv` y `limpiar`. Las flechas ↑ ↓ recorren el historial. Los comandos están en `src/data/terminal.ts`.
- **Fondo barroco con parallax**, cursor magnético, tarjetas con inclinación y resplandor. Solo se activan con ratón y no vuelven a renderizar React en cada movimiento.
- **Accesibilidad**: navegación con teclado, foco visible, enlace para saltar al contenido y respeto a `prefers-reduced-motion`.
- **Rendimiento**: imágenes WebP con versión para móvil.
- **Seguridad**: CSP y demás cabeceras en `vercel.json`. Si añades un recurso externo, tendrás que permitirlo ahí.

---

## Estructura del proyecto

```
portfolio/
├── index.html            ← título, descripción y datos para compartir en redes
├── vercel.json           ← cabeceras de seguridad y caché
├── public/               ← favicon, og.jpg, 404, robots, sitemap, certificados
└── src/
    ├── assets/           ← foto y fondo optimizados
    ├── data/             ← todo el contenido editable
    ├── hooks/            ← contador, typewriter, scramble y copiar
    └── components/
```

---

## Cómo ejecutarlo en local

```bash
# Clona el repositorio
git clone https://github.com/Manumost93/portfolio.git
cd portfolio

# Instala dependencias
npm install

# Servidor de desarrollo (http://localhost:5173)
npm run dev

# Build de producción
npm run build

# Preview del build
npm run preview
```

---

## Cómo personalizar el contenido

Todo el contenido está en `src/data/`. Edita esos archivos sin tocar los componentes.

| Archivo | Qué editar |
|---|---|
| `src/data/profile.ts` | Nombre, bio, email, LinkedIn, GitHub, `cvEnabled` |
| `src/data/projects.ts` | Proyectos, stack, URLs de GitHub y demo |
| `src/data/skills.ts` | Categorías de tecnologías, niveles y áreas de interés |
| `src/data/experience.ts` | Experiencia, educación y certificaciones |
| `src/data/stats.ts` | Métricas rápidas |

### Activar/desactivar el CV

```ts
// src/data/profile.ts
cvEnabled: true,   // true = botón activo | false = botón desactivado
```

El PDF no está en el proyecto mientras el botón está desactivado: todo lo que hay en `public/` es accesible por su dirección. Para activarlo, añade `public/CV_Manuel_Honrado.pdf` y cambia `cvEnabled`.

### Cambiar el fondo barroco

Reemplaza `src/assets/bg-baroque.webp` (1920 px de ancho) y `src/assets/bg-baroque-sm.webp` (900 px, móvil). La capa oscura está en `Layout.tsx`.

### Cambiar de dominio

Actualiza la dirección en `index.html`, `public/robots.txt`, `public/sitemap.xml` y `src/data/projects.ts`.

---

## Despliegue

Desplegado en **Vercel** con auto-deploy en cada push a `main`. También compatible con Netlify y GitHub Pages.

---

## Licencia

Propiedad intelectual de **Manuel Honrado Vega**.
El código puede usarse como referencia. El contenido personal no está disponible para reutilización.

---

_Desarrollado por [Manuel Honrado Vega](https://github.com/Manumost93) · 2025_
