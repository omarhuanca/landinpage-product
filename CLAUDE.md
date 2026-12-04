# worthit-productos

Landing estática (Astro) con el catálogo de productos de Worth It.

## Decisiones
- 2026-12-04 (Omar): en escritorio cada producto muestra un **QR** (para abrirlo desde el smartphone); en smartphone, un **botón** al enlace. Se decide por CSS: `max-width: 767px` o `pointer: coarse` → móvil.
- 2026-12-04: el QR se genera en el build como SVG con `qrcode` (sin JavaScript en el cliente).

## Estructura
- `src/data/products.ts`: lista de productos. Para añadir uno, agrega un objeto; no hace falta tocar nada más.
- `src/components/ProductCard.astro`: tarjeta (QR + enlace en escritorio, botón en móvil).
- `src/pages/index.astro`: página.

## Comandos
`npm run dev` · `npm run build` (incluye `astro check`) · `npm run preview`

## Abierto
- Sin despliegue todavía (sitio estático: Vercel/Netlify sirven `dist/`).
- Descripción de "Gastos personales" genérica: confirmar texto.
- Sin rama `develop` ni remoto todavía.
