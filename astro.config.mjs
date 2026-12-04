import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import keystatic from "@keystatic/astro";

// El panel /keystatic solo existe en `astro dev`: el sitio publicado sigue 100 % estático
// (sin servidor ni login). Para editar en producción haría falta storage "github" + adapter.
const isDev = process.argv.includes("dev");

export default defineConfig({
  integrations: [react(), ...(isDev ? [keystatic()] : [])],
});
