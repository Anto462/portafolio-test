# CLAUDE.md — Portfolio Anto462

## Descripción del Proyecto

Portfolio personal construido con **Next.js (App Router)** y desplegado en **Vercel**.
La estética visual está inspirada en tres juegos de Atlus, fusionando sus lenguajes de diseño en un sistema coherente.

---

## Stack Técnico

- **Framework:** Next.js 16+ con App Router (Turbopack)
- **Lenguaje:** JSX en archivos `.tsx` — sin anotaciones de tipos TypeScript
- **Estilos:** CSS-in-JS (objetos `style` inline) + `app/globals.css` para keyframes y reset
- **Fuentes:** `Orbitron` (headings) y `Rajdhani` (body) — cargadas con `next/font/google` en `app/layout.tsx`
- **Datos:** JSON estático (`src/data/portfolio.json`) — NO hay base de datos
- **Imágenes:** Carpeta `public/assets/` — referenciadas desde el JSON
- **Deploy:** Vercel (auto-deploy desde GitHub)
- **Alias `@/`:** apunta a `./src/` — configurado en `tsconfig.json` con `"@/*": ["./src/*"]`
- **NO instalar Tailwind** — Tailwind está en devDependencies pero NO se usa

---

## Estructura de Carpetas

```
mi-portafolio/
├── app/                          ← App Router de Next.js (en la RAÍZ, NO dentro de src/)
│   ├── page.tsx                  ← Página principal del portfolio (Server Component)
│   ├── layout.tsx                ← Layout global: fuentes, metadata, globals.css
│   ├── globals.css               ← Keyframes, scrollbar, reset — SIN Tailwind
│   └── proyecto/
│       └── [id]/
│           └── page.jsx          ← Página de detalle (Server Component + async params)
├── public/
│   └── assets/
│       ├── projects/
│       │   ├── {id}/             ← screenshot-1.webp, screenshot-2.webp, ...
│       ├── certificates/
│       └── profile/
│           └── avatar.webp
├── src/
│   ├── lib/
│   │   └── p3r.js               ← Paleta P3R+DDS+SMTV compartida (export { P3R })
│   ├── components/
│   │   ├── Icon.jsx              ← SVG icons mapeados por nombre (del JSON)
│   │   ├── Bubbles.jsx           ← Partículas flotantes de fondo ('use client')
│   │   ├── DiagonalSlash.jsx     ← Separador diagonal SVG entre secciones
│   │   ├── P3Card.jsx            ← Tarjeta con bordes angulares y glow ('use client')
│   │   ├── SectionTitle.jsx      ← Título con número y línea vertical ('use client')
│   │   ├── SkillBadge.jsx        ← Hexágono de habilidad con barra ('use client')
│   │   ├── ProjectCard.jsx       ← Tarjeta de proyecto con Link ('use client')
│   │   ├── CertCard.jsx          ← Tarjeta cert/objetivo con colores DDS/SMTV ('use client')
│   │   ├── P3RCarousel.jsx       ← Carrusel de imágenes con controles angulares ('use client')
│   │   ├── FeatureItem.jsx       ← Item de feature con rombo y animación ('use client')
│   │   ├── TechTag.jsx           ← Tag de tecnología con clip-path ('use client')
│   │   ├── Nav.jsx               ← Barra de navegación principal ('use client')
│   │   └── ProjectDetailView.jsx ← Vista completa del detalle ('use client')
│   └── data/
│       └── portfolio.json        ← Fuente de datos central ("mini DB")
├── next.config.ts
├── tsconfig.json                 ← "@/*" → "./src/*"
├── package.json
└── CLAUDE.md                     ← Este archivo
```

---

## Routing y Navegación

### Página principal: `/`
- Archivo: `src/app/page.jsx`
- Consume del JSON: `profile`, `skills`, `certificates`, `objectives`, `projects` (resumen)
- Cada tarjeta de proyecto enlaza a `/proyecto/{id}`

### Página de detalle: `/proyecto/[id]`
- Archivo: `src/app/proyecto/[id]/page.jsx`
- Recibe `params.id` (ej: "nyx", "tartarus", "velvet")
- Filtra `portfolio.json → projects.find(p => p.id === id)`
- Consume del JSON: datos completos del proyecto (imágenes, features, tags, etc.)
- Navegación lateral entre proyectos (anterior/siguiente)

### Cómo conectar las páginas
```jsx
// En ProjectCard (página principal), el link es:
<Link href={`/proyecto/${project.id}`}>

// En la página de detalle (async Server Component):
import portfolioData from '@/data/portfolio.json';
export default async function Page({ params }) {
  const { id } = await params;  // Next.js 15+ — params es una Promise
  const project = portfolioData.projects.find(p => p.id === id);
}
```

### Patrón Server + Client
- `app/page.tsx` → **Server Component** — importa JSON, renderiza componentes
- `app/proyecto/[id]/page.jsx` → **Server Component async** — await params, pasa datos a `ProjectDetailView`
- Todos los componentes con `useState`/`useEffect` tienen `'use client'` al inicio
- La paleta P3R se importa en cada componente: `import { P3R } from '@/lib/p3r'`

---

## Sistema de Diseño — Fusión Atlus MegaTen

La estética combina tres lenguajes visuales de juegos Atlus.
**Persona 3 Reload es la base dominante (70%)**, con acentos de DDS y SMT V.

### Fuentes de Referencia Visual

| Juego | Referencia |
|---|---|
| Persona 3 Reload | https://www.gameuidatabase.com/gameData.php?id=1884 |
| Persona 3 Reload (recreation) | https://ultipuk.xyz/blog/recreation-of-persona-3-reload-ui/ |
| Persona 3 Reload (Behance) | https://www.behance.net/gallery/244578233/PORTOFOLIO-MOTION-GRAPHIC-GRAPHIC-DESIGN |
| Digital Devil Saga | Buscar "Digital Devil Saga menu UI" en imágenes |
| SMT V | https://www.gameuidatabase.com/gameData.php?id=1231 |

### Paleta de Colores

```javascript
const P3R = {
  // === BASE P3R — Azul submarino ===
  deepBlue:    "#0a0e27",   // Fondo principal — el "abismo" submarino de P3R
  midBlue:     "#0d1b3e",   // Capa intermedia
  surfaceBlue: "#121f4d",   // Superficie de tarjetas/paneles

  // === ACENTOS ===
  cyan:        "#00f0ff",   // Acento principal — el cyan icónico de P3R Reload
  cyanDim:     "#0088aa",   // Cyan apagado para elementos secundarios
  red:         "#ff3366",   // Acento secundario — brazalete SEES de P3R

  // === ACENTOS DDS (usar con moderación) ===
  // Digital Devil Saga usa naranjas, verdes desaturados y grises industriales
  // Su UI tiene un estilo militar/sci-fi con overlays semitransparentes
  ddsOrange:   "#e87830",   // Naranja cálido de los menús DDS
  ddsGreen:    "#5aaa6e",   // Verde apagado de las barras HP de DDS
  ddsGray:     "#3a4555",   // Gris azulado industrial — paneles DDS

  // === ACENTOS SMT V (usar con moderación) ===
  // SMT V usa azul oscuro con dorado/ámbar, estrellas y líneas ley
  // Su UI es más orgánica y caótica con fondos de partículas brillantes
  smtvGold:    "#d4a854",   // Dorado/ámbar de los menús SMT V
  smtvBlue:    "#1a2a5e",   // Azul profundo del mundo Da'at

  // === TEXTO ===
  white:       "#e8f4ff",   // Blanco con tinte azul — texto principal
  textDim:     "#7eb8d0",   // Texto secundario/apagado

  // === UTILIDAD ===
  glass:       "rgba(10, 20, 60, 0.7)", // Efecto vidrio submarino
};
```

### Dónde Usar Cada Influencia

#### Persona 3 Reload (dominante — 70%)
- **Fondo general:** Azul profundo submarino con partículas/burbujas
- **Formas:** `clip-path` angulares en TODAS las tarjetas y botones (nunca rectángulos normales)
- **Bordes:** Glow cyan con `box-shadow` y `border` semi-transparente
- **Transiciones:** Crossfade con zoom sutil, entrada escalonada (staggered)
- **Indicadores:** Barras horizontales (no círculos), rombos como bullets
- **Scanlines:** Línea de escaneo horizontal que recorre la pantalla
- **Tipografía:** Orbitron bold con letter-spacing amplio y text-shadow cyan
- **Numeración:** Siempre con cero al inicio: "01", "02", "03"
- **Separadores:** Cortes diagonales SVG con línea cyan en el borde

#### Digital Devil Saga (acentos — 15%)
- **Color naranja:** Usar SOLO para estados de warning, hover alternativo, o elementos que necesiten contraste cálido contra el azul
- **Estilo industrial/militar:** Las tarjetas de certificados pueden tener un toque más austero y funcional, tipo panel de datos táctico
- **Texturas desaturadas:** Overlays con opacidad baja y colores desaturados para dar profundidad
- **Inspiración Hindu:** Patrones geométricos sutiles (mandalas simplificados) como decoración de fondo en secciones específicas — NO en toda la página
- **Dónde aplicar:** Sección de Certificados, estados hover alternativos, badges de "En progreso"

#### Shin Megami Tensei V (acentos — 15%)
- **Dorado/ámbar:** Usar para elementos "premium" o de logro — certificados completados, stats máximos, botones de acción principal
- **Partículas brillantes:** Agregar puntos de luz dorada pequeños en el fondo del hero (como las ley lines/estrellas de Da'at)
- **Caos controlado:** El fondo puede tener más textura y actividad visual que lo normal (SMT V tiene fondos muy vivos con ley lines moviéndose)
- **Dónde aplicar:** Hero section (partículas doradas), botones CTA principales, indicadores de "Completado"

### Reglas de Diseño Estrictas

1. **NUNCA** usar rectángulos normales → siempre `clip-path` con al menos una esquina cortada
2. **NUNCA** usar bordes redondeados genéricos (`border-radius`) → los cortes son ANGULARES, no suaves
3. **NUNCA** centrar todo simétricamente → la asimetría controlada es clave en P3R
4. **SIEMPRE** incluir scanlines sutiles sobre paneles (repeating-linear-gradient)
5. **SIEMPRE** usar animaciones de entrada escalonadas (cada item aparece después del anterior)
6. **SIEMPRE** mantener el glow cyan como feedback de hover (nunca cambios de color planos)
7. **SIEMPRE** numerar secciones con formato "01", "02" (padStart con 0)
8. Las fuentes son **Orbitron** (headings, números, labels) y **Rajdhani** (body, descripciones)
9. Los emojis en el código son placeholders → reemplazar con iconos SVG custom o lucide-react
10. Scrollbar personalizado con colores P3R
11. `::selection` en cyan semi-transparente

### Clip-paths Reutilizables

```css
/* Tarjeta estándar — esquina superior-izq y inferior-der cortadas */
clip-path: polygon(20px 0, 100% 0, 100% calc(100% - 20px), calc(100% - 20px) 100%, 0 100%, 0 20px);

/* Botón paralelogramo — inclinación derecha */
clip-path: polygon(15px 0, 100% 0, calc(100% - 15px) 100%, 0 100%);

/* Hexágono — para badges de skill */
clip-path: polygon(50% 0%, 93% 25%, 93% 75%, 50% 100%, 7% 75%, 7% 25%);

/* Tarjeta certificado — esquinas opuestas cortadas */
clip-path: polygon(12px 0, 100% 0, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0 100%, 0 12px);

/* Flecha navegación izq */
clip-path: polygon(30% 0, 100% 0, 100% 100%, 30% 100%, 0 50%);

/* Flecha navegación der */
clip-path: polygon(0 0, 70% 0, 100% 50%, 70% 100%, 0 100%);
```

### Keyframes de Animación

```css
/* Burbujas P3R — ascenso constante */
@keyframes bubbleRise { ... }

/* Scanline — barrido digital horizontal */
@keyframes scanline {
  0% { transform: translateY(-100%); }
  100% { transform: translateY(100vh); }
}

/* Glow pulsante — para indicadores y rombos decorativos */
@keyframes glowPulse {
  0%, 100% { opacity: 0.3; }
  50% { opacity: 0.8; }
}

/* Rotación lenta — círculos decorativos del hero */
@keyframes slowRotate {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

/* Float — elementos decorativos que flotan */
@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
}

/* Barra de progreso del carrusel */
@keyframes progressBar {
  0% { width: 0%; }
  100% { width: 100%; }
}
```

---

## Fuente de Datos: portfolio.json

El archivo `src/data/portfolio.json` es la única fuente de verdad para todo el contenido.

### Estructura del JSON

```
{
  "profile":      → nombre, tagline, avatar, bio, redes sociales
  "skills":       → array de { name, level (0-100), icon }
  "certificates": → array de { title, subtitle, icon, date, verifyUrl }
  "objectives":   → array de { title, subtitle, icon, status }
  "projects":     → array de { id, title, subtitle, description, tags[], features[], images[], link, liveUrl, year, status }
}
```

### Cómo Agregar Contenido Nuevo

**Agregar un proyecto nuevo:**
1. Crear carpeta `public/assets/projects/{nuevo-id}/`
2. Agregar screenshots como `screenshot-1.webp`, `screenshot-2.webp`, etc.
3. Agregar nuevo objeto al array `projects` en `portfolio.json`
4. El `id` debe ser único, en minúsculas, sin espacios (kebab-case o camelCase)
5. `git add . && git commit -m "nuevo proyecto: nombre" && git push`

**Agregar un skill:**
1. Agregar objeto al array `skills` con `name`, `level` (0-100) y `icon`

**Agregar un certificado:**
1. Agregar objeto al array `certificates`
2. Opcionalmente agregar imagen en `public/assets/certificates/`

**Mover un objetivo a certificado:**
1. Quitar del array `objectives`
2. Agregar al array `certificates` con `date` y `verifyUrl`

### Imágenes

- Formato recomendado: `.webp` (mejor compresión que .jpg/.png)
- Tamaño recomendado para screenshots de proyecto: 1200x800px
- Tamaño recomendado para avatar: 400x400px
- Las rutas en el JSON son relativas a `/public`: escribir `/assets/projects/nyx/screenshot-1.webp`
- En Next.js, usar `<Image>` de `next/image` para optimización automática

---

## Comportamiento de Componentes

### Carrusel (P3RCarousel)
- Auto-play cada 5 segundos
- Pausa en hover
- Transición crossfade (NO slide horizontal)
- Flechas con clip-path angular aparecen con más opacidad en hover
- Indicadores son barras horizontales, no círculos
- Contador formato "01/04"
- Barra de progreso inferior que se reinicia por slide

### Tarjetas (P3Card)
- Intersection Observer para animación de entrada
- Delay configurable para efecto escalonado
- Scanlines sutiles siempre presentes
- Acento diagonal en esquina superior-izquierda
- Borde con glow configurable por color

### Navegación entre proyectos (Project Detail)
- Transición tipo "corte de escena": fade out → swap datos → fade in
- Botones inferior muestran nombre del proyecto anterior/siguiente
- Nav bar indica "PROYECTO 01/03"

---

## Comandos

```bash
npm run dev          # Servidor local en http://localhost:3000
npm run build        # Build de producción
npm run start        # Servir build de producción localmente
```

---

## Notas para Claude Code

- La paleta completa está en `src/lib/p3r.js` → `import { P3R } from '@/lib/p3r'`
- El alias `@/` → `./src/` — configurado en tsconfig.json. Los archivos en `app/` también usan este alias.
- Las fuentes están cargadas en `app/layout.tsx` con `next/font/google`. En CSS/JS se usan como `var(--font-orbitron)` y `var(--font-rajdhani)`, o con el fallback `'Orbitron', sans-serif`.
- El JSON se importa con `import portfolioData from '@/data/portfolio.json'`.
- Para rutas dinámicas en Next.js 16+: `const { id } = await params` (params es async).
- El `Link` de Next.js es `import Link from 'next/link'` — usar para navegación interna, no `<a href>`.
- **NO usar event handlers** (`onClick`, `onError`, etc.) en Server Components — solo en Client Components.
- **NO usar `localStorage` ni `sessionStorage`** — los datos vienen del JSON.
- **NO instalar Tailwind para este proyecto** — los estilos son CSS-in-JS inline.
- Los iconos se mapean en `src/components/Icon.jsx` usando el nombre del campo `icon` del JSON.
- Los archivos `app/Main-page-portfolio.jsx` y `app/Project-detail.jsx` son los diseños **originales de referencia** — ya están implementados como páginas Next.js. NO modificar esos archivos.
- `app/globals.css` NO tiene `@import "tailwindcss"` — contiene solo keyframes P3R, scrollbar y reset.
- Las partículas doradas del hero son elementos SMT V — `goldFloat` keyframe en globals.css.
- Certificados completados → `smtvGold` (#d4a854). Objetivos en progreso → `ddsOrange` (#e87830). Objetivos planeados → `red` (#ff3366).
