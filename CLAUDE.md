# worthit-productos

Landing estática (Astro) con el catálogo de productos de Worth It.

## Decisiones
- 2026-12-04 (Omar): en escritorio cada producto muestra un **QR** (para abrirlo desde el smartphone); en smartphone, un **botón** al enlace. Se decide por CSS: `max-width: 767px` o `pointer: coarse` → móvil.
- 2026-12-04: el QR se genera en el build como SVG con `qrcode` (sin JavaScript en el cliente).
- 2026-12-04 (Omar): los productos se añaden con un panel **Keystatic** (solo lo usa Omar). Cada producto es un YAML en `src/content/products/`; no hay base de datos. Se descartó "formulario a mi correo" porque obligaba a copiar los datos a mano.
- 2026-12-04 (Omar): para eliminar productos se usa el borrado propio de Keystatic (desde la página del producto). La tabla de Keystatic no admite acciones por fila; se descartó una tabla de admin propia.
- 2026-12-04: Keystatic solo se carga en `astro dev` (storage `local`); el sitio publicado sigue 100 % estático, sin servidor ni login.

## Estructura
- `src/content/products/*.yaml`: un archivo por producto (lo crea/edita el panel).
- `src/content.config.ts`: esquema de la colección; valida en el build (URL inválida o campo vacío → el build falla).
- `keystatic.config.ts`: campos del formulario del panel.
- `src/components/ProductCard.astro`: tarjeta (QR + enlace en escritorio, botón en móvil).
- `src/pages/index.astro`: página; ordena por `order` y luego por nombre.

## Añadir un producto
1. `npm run dev` → abrir http://127.0.0.1:4321/keystatic → Productos → **+**.
2. Llenar y pulsar **Create** (escribe el YAML).
3. Commit y push → el despliegue reconstruye la landing.

## Eliminar un producto
1. En /keystatic → Productos, abrir el producto (clic en su fila).
2. Ícono de papelera arriba a la derecha (**Delete entry…**) → **Yes, delete**. Borra su YAML.
3. Commit y push. Mientras no haya commit, se recupera con `git restore src/content/products/<archivo>.yaml`.

## Comandos
`npm run dev` · `npm run build` (incluye `astro check`) · `npm run preview`

## Trampas conocidas
- Si el servidor de desarrollo ya estaba corriendo cuando se creó o cambió `content.config.ts`, la colección sale vacía en dev: reiniciar `npm run dev`.
- Keystatic fuerza el host `127.0.0.1` en dev.

## Abierto
- Sin despliegue todavía (sitio estático: Vercel/Netlify sirven `dist/`).
- Editar productos desde producción (sin abrir el proyecto) requiere storage `github` + adapter de Vercel + GitHub App de Keystatic.
- Descripción de "Gastos personales" genérica: confirmar texto.
- Sin rama `develop` ni remoto todavía.
