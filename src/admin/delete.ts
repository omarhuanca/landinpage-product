import type { APIRoute } from "astro";
import { unlink } from "node:fs/promises";
import { fileURLToPath } from "node:url";

// POST /admin/api/delete  { id: "slug-del-producto" }
// Solo se registra en `astro dev` (ver astro.config.mjs). Borra src/content/products/<id>.yaml.
const PRODUCTS_DIR = fileURLToPath(new URL("../content/products/", import.meta.url));
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export const prerender = false;

export const POST: APIRoute = async ({ request, url }) => {
  // Evita que otra web abierta en el navegador dispare el borrado contra localhost.
  const origin = request.headers.get("origin");
  if (origin !== url.origin) {
    return Response.json({ error: "Origen no permitido." }, { status: 403 });
  }

  let id: unknown;
  try {
    ({ id } = await request.json());
  } catch {
    return Response.json({ error: "JSON inválido." }, { status: 400 });
  }

  // Solo slugs simples: impide rutas como "../../package".
  if (typeof id !== "string" || !SLUG.test(id)) {
    return Response.json({ error: "Identificador inválido." }, { status: 400 });
  }

  try {
    await unlink(`${PRODUCTS_DIR}${id}.yaml`);
  } catch (err) {
    if ((err as NodeJS.ErrnoException).code === "ENOENT") {
      return Response.json({ error: "El producto no existe." }, { status: 404 });
    }
    throw err;
  }

  return Response.json({ ok: true, id });
};
