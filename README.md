# Portfolio de Noel Martínez

Portfolio bilingüe (ES/EN) de un Backend Software Engineer especializado en IA/LLMs. Tema claro (hueso / negro / grises), sin WebGL.

**Stack:** Vite 4 · React 18 · Tailwind 3 · GSAP (+ScrollTrigger) · framer-motion · react-router 6. Despliegue en Vercel.

## Comandos

```bash
npm install
npm run dev         # http://localhost:3000
npm run build       # genera dist/
npm run preview     # sirve dist/
npm run lint
npm run check:i18n  # paridad de claves ES/EN
```

Añade `?nointro` a la URL para saltar la intro animada.

## Estructura

- `src/components/` secciones (`Hero`, `About`, `Skills`, `Projects`, `WebsWall`, `Demos`, `Experience`, `Formacion`, `Contact`) y `fx/` con los efectos reutilizables.
- `src/constants/` datos invariables (iconos, enlaces); los textos viven en `src/i18n/` (`translations.js` para la interfaz y `data.js` para las colecciones; mismas claves en ES y EN).
- `src/index.css` tokens de diseño (`:root`) y estilos por sección.

## Medios que se añaden aparte

Los archivos llevan sufijo de versión (`.v1`) y se sirven con caché `immutable` (ver `vercel.json`).

- **Hero:** `public/hero/noel.v1.webm`, `noel.v1.mp4` y `noel-poster.v1.webp` (vídeo sobre fondo blanco; se mezcla con `mix-blend-mode: multiply`). Sin ellos el hero se ve con el nombre de contorno y el texto.
- **Webs de cliente:** `public/webs/{esencia,anabelperez}-{desktop,mobile}.v1.mp4` (+ `.v1.webp` de póster). Mientras no existan se muestran las capturas de `src/assets/freelance/`.
