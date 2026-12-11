# worthit-productos

Landing estática (Astro) con el catálogo de productos de Worth It.

## Decisiones
- 2026-12-04 (Omar): en escritorio cada producto muestra un **QR** (para abrirlo desde el smartphone); en smartphone, un **botón** al enlace. Se decide por CSS: `max-width: 767px` o `pointer: coarse` → móvil.
- 2026-12-11 (Omar): **se quita la vista móvil**. En cualquier dispositivo cada tarjeta muestra lo mismo: plataforma, nombre, descripción, enlace y QR (ya no hay botón). En pantallas < 768px solo se apila (QR debajo). Reemplaza la decisión anterior.
- 2026-12-04: el QR se genera en el build como SVG con `qrcode` (sin JavaScript en el cliente).
- 2026-12-11 (Omar): cada tarjeta tiene **"Descargar QR"** → PNG de 1024 px (`/qr/<id>.png`, `<id>` = nombre del YAML), generado en el build por `src/pages/qr/[id].png.ts`. Se eligió PNG (no SVG) porque se abre en cualquier celular y programa. Colores y opciones comunes en `src/lib/qr.ts`.
- 2026-12-04 (Omar): los productos se añaden con un panel **Keystatic** (solo lo usa Omar). Cada producto es un YAML en `src/content/products/`; no hay base de datos. Se descartó "formulario a mi correo" porque obligaba a copiar los datos a mano.
- 2026-12-04 (Omar): eliminar debe verse en la tabla. Como la tabla de Keystatic no admite acciones por fila, hay una tabla propia en `/admin` (Editar → Keystatic, Eliminar con confirmación). Crear y editar siguen en Keystatic.
- 2026-12-04 (Omar): dentro de /keystatic se ocultan Eliminar, Copiar, Pegar y Duplicar; eliminar solo desde `/admin`. Keystatic no tiene opción para esto: se reemplaza su página por `src/admin/keystatic.astro` (mismo panel + script `hide-keystatic-actions.ts` que oculta los botones por su texto).
- 2026-12-04 (Omar): Keystatic ya no muestra el listado de productos ni el Dashboard: `/keystatic`, `/keystatic/collection/products` redirigen a `/admin` (en el servidor y al navegar dentro de Keystatic). En Keystatic solo quedan crear y editar. Rutas en `src/admin/keystatic-paths.ts`.
- 2026-12-04 (Omar): los `.yaml` de productos **no se versionan** (`.gitignore`); viven solo en la computadora de Omar. Los que ya estaban se sacaron con `git rm --cached` (siguen en commits anteriores; no se reescribió el historial). Se publica construyendo en esa computadora (ver "Publicar").
- 2026-12-04: Keystatic y `/admin` solo se cargan en `astro dev` (storage `local`); el sitio publicado sigue 100 % estático, sin servidor ni login.

## Estructura
- `src/content/products/*.yaml`: un archivo por producto (lo crea/edita el panel). **No está en git.** `ejemplo.yaml.example` es la plantilla versionada.
- `src/content.config.ts`: esquema de la colección; valida en el build (URL inválida o campo vacío → el build falla).
- `keystatic.config.ts`: campos del formulario del panel.
- `src/components/ProductCard.astro`: tarjeta (descripción, enlace y QR en todos los dispositivos).
- `src/pages/index.astro`: página; ordena por `order` y luego por nombre.
- `src/admin/index.astro` + `src/admin/delete.ts`: tabla `/admin` y endpoint `POST /admin/api/delete` (solo dev; se registran en `astro.config.mjs`). El endpoint exige mismo origen y un slug válido.

## Añadir un producto
1. `npm run dev` → abrir http://127.0.0.1:4321/admin → **+ Nuevo** (abre el formulario de Keystatic).
2. Llenar y pulsar **Create** (escribe el YAML).
3. No hay commit: el archivo queda solo en esta computadora.

## Eliminar un producto
1. `npm run dev` → abrir http://127.0.0.1:4321/admin.
2. **Eliminar** en la fila del producto → confirmar. Borra su YAML. (En Keystatic el borrado está oculto.)
3. No se puede recuperar con git (no está versionado).

## Publicar (Vercel, build local)
El deploy automático desde git está **desactivado** (`vercel.json` → `git.deploymentEnabled: false`): construir desde el repo daría una landing sin productos.
- Una sola vez: `npx vercel login` y `npx vercel link` (crea `.vercel/`, no versionado).
- Publicar: `npm run deploy` (producción) o `npm run deploy:preview` (URL de prueba).
- `scripts/deploy.mjs` bloquea el deploy si no hay productos `.yaml` o si el proyecto no está vinculado; luego `vercel pull` → `vercel build` → `vercel deploy --prebuilt`.
- Solo se sube `dist` ya construido; `/keystatic` y `/admin` no existen en el build.

## Comandos
`npm run dev` · `npm run build` (incluye `astro check`) · `npm run preview` · `npm run deploy` · `npm run deploy:preview`

## Trampas conocidas
- Si el servidor de desarrollo ya estaba corriendo cuando se creó o cambió `content.config.ts`, la colección sale vacía en dev: reiniciar `npm run dev`.
- Keystatic fuerza el host `127.0.0.1` en dev.
- Las acciones ocultas de Keystatic se detectan por su texto en inglés ("Delete entry", "Copy entry"…). Si al actualizar Keystatic vuelven a aparecer, revisar `HIDDEN` en `src/admin/hide-keystatic-actions.ts`.
- Un clon limpio no trae productos: el build funciona, muestra "Pronto publicaremos nuestros productos" y avisa por consola `[productos] No hay productos…`.
- `injectScript("page")` de Astro no llega a la página que Keystatic inyecta desde `node_modules`; por eso se reemplaza la página.

## Abierto
- Primer deploy pendiente: falta repo en GitHub, `vercel login`/`vercel link` y probar `npm run deploy:preview` (el flujo con Vercel no se ha ejecutado aún).
- `npm audit` reporta vulnerabilidades en dependencias de desarrollo/build (Vercel CLI, Astro). No llegan a la web publicada (HTML estático); revisar al actualizar.
- **Sin respaldo de los productos**: si se pierde esta computadora, se pierden. Definir un respaldo (copia a una carpeta sincronizada, etc.).
- Editar productos desde producción (sin abrir el proyecto) requiere storage `github` + adapter de Vercel + GitHub App de Keystatic.
- Descripción de "Gastos personales" genérica: confirmar texto.
- Sin rama `develop` ni remoto todavía.
