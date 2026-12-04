import { collection, config, fields } from "@keystatic/core";
import { PLATFORMS } from "./src/lib/platforms";

// Panel de administración: http://127.0.0.1:4321/keystatic (solo con `npm run dev`).
// storage "local": guarda los archivos en src/content/products/ de este repo; luego se hace commit.
export default config({
  storage: { kind: "local" },
  ui: { brand: { name: "Worth It · Productos" } },
  collections: {
    products: collection({
      label: "Productos",
      slugField: "name",
      path: "src/content/products/*",
      format: "yaml",
      columns: ["name", "platform", "order"],
      schema: {
        name: fields.slug({
          name: { label: "Nombre", validation: { isRequired: true } },
          slug: { label: "Identificador (nombre del archivo)" },
        }),
        order: fields.integer({
          label: "Orden",
          description: "Entero desde 1. Menor número = aparece antes.",
          defaultValue: 100,
          validation: { isRequired: true, min: 1 },
        }),
        platform: fields.select({
          label: "Plataforma",
          options: PLATFORMS.map((p) => ({ label: p, value: p })),
          defaultValue: PLATFORMS[0],
        }),
        description: fields.text({
          label: "Descripción",
          multiline: true,
          validation: { isRequired: true, length: { max: 300 } },
        }),
        url: fields.url({
          label: "Enlace",
          description: "Se usa para el QR (escritorio) y el botón (móvil).",
          validation: { isRequired: true },
        }),
        cta: fields.text({
          label: "Texto del botón (móvil)",
          defaultValue: "Abrir la aplicación",
          validation: { isRequired: true },
        }),
      },
    }),
  },
});
