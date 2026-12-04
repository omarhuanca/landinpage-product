import { collection, config, fields } from "@keystatic/core";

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
          description: "Menor número = aparece antes.",
          defaultValue: 100,
          validation: { isRequired: true },
        }),
        platform: fields.text({
          label: "Plataforma",
          description: "Etiqueta corta. Ej.: Aplicación web · Android · Google Play · iOS · App Store",
          validation: { isRequired: true },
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
