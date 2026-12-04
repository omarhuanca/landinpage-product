import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import keystatic from "@keystatic/astro";

// El panel /keystatic y la tabla /admin solo existen en `astro dev`: el sitio publicado sigue
// 100 % estático (sin servidor ni login). Para editar en producción haría falta storage "github" + adapter.
const isDev = process.argv.includes("dev");

/**
 * Keystatic con nuestra propia página /keystatic (src/admin/keystatic.astro), que oculta
 * Eliminar/Copiar/Pegar/Duplicar. El resto (API, config) es el de @keystatic/astro.
 */
function keystaticCustom() {
  const base = keystatic();
  return {
    ...base,
    hooks: {
      "astro:config:setup": (options) =>
        base.hooks["astro:config:setup"]({
          ...options,
          injectRoute: (route) =>
            options.injectRoute(
              route.pattern === "/keystatic/[...params]"
                ? { ...route, entrypoint: "./src/admin/keystatic.astro" }
                : route,
            ),
        }),
    },
  };
}

/** Tabla /admin con botón Eliminar y su endpoint; solo en desarrollo. */
const adminTable = {
  name: "admin-table",
  hooks: {
    "astro:config:setup": ({ injectRoute }) => {
      injectRoute({ pattern: "/admin", entrypoint: "./src/admin/index.astro", prerender: false });
      injectRoute({ pattern: "/admin/api/delete", entrypoint: "./src/admin/delete.ts", prerender: false });
    },
  },
};

export default defineConfig({
  integrations: [react(), ...(isDev ? [keystaticCustom(), adminTable] : [])],
});
