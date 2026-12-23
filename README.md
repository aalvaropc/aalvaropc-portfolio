# Alvaro Peña — Portfolio

[![CI Pipeline](https://github.com/aalvaropc/aalvaropc-portfolio/actions/workflows/ci-cd.yml/badge.svg)](https://github.com/aalvaropc/aalvaropc-portfolio/actions)

Portafolio personal construido con Next.js 15, React 19, Tailwind CSS v4 y shadcn/ui. Bilingüe (ES/EN), con tema claro/oscuro, identidad minimalista Tech Blue, rutas dinámicas para casos de estudio y CV imprimible.

## Comandos principales

```bash
pnpm install
pnpm dev
pnpm run sitemap:generate
pnpm run lint
pnpm run test:ci
pnpm run build
```

## Cómo actualizar el portafolio

Todo el contenido vive en **4 archivos dentro de `data/`** con traducciones `es`/`en` juntas:

- [`data/site.js`](data/site.js) — Datos de contacto, redes sociales y textos de interfaz.
- [`data/profile.js`](data/profile.js) — Titular, bio, disponibilidad, experiencia, stack técnico y certificaciones. Home, `/certificates` y `/cv` se actualizan automáticamente.
- [`data/projects.js`](data/projects.js) — Proyectos, métricas clave, características y capturas con pie de foto. Home, `/works`, `/works/[slug]`, `/cv` y el sitemap leen de aquí.
- [`data/posts.js`](data/posts.js) — Charlas, grupos de estudio y artículos (`/posts` y `/posts/[slug]`).

Después de añadir o eliminar proyectos o publicaciones, regenera el sitemap con:

```bash
pnpm run sitemap:generate
```

Para ocultar temporalmente proyectos sin borrarlos, usa `lib/works-visibility.js`.
