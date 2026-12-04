import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { PLATFORMS } from "./lib/platforms";

// Cada producto es un archivo YAML en src/content/products/ (lo crea y edita el panel /keystatic).
// Este esquema valida en el build: si falta un campo o la URL no es válida, el build falla.
const products = defineCollection({
  loader: glob({ pattern: "*.yaml", base: "./src/content/products" }),
  schema: z.object({
    name: z.string().min(1),
    order: z.number().int().min(1).default(100),
    platform: z.enum(PLATFORMS),
    description: z.string().min(1),
    url: z.url(),
    cta: z.string().min(1),
  }),
});

export const collections = { products };
