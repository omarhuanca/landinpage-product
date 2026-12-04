import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import keystatic from "@keystatic/astro";

// El panel /keystatic y la tabla /admin solo existen en `astro dev`: el sitio publicado sigue
// 100 % estático (sin servidor ni login). Para editar en producción haría falta storage "github" + adapter.
const isDev = process.argv.includes("dev");

/** Tabla de productos con botón Eliminar (/admin) y su endpoint, solo en desarrollo. */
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
  integrations: [react(), ...(isDev ? [keystatic(), adminTable] : [])],
});
