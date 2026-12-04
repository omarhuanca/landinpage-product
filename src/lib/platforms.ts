// Opciones del dropdown "Plataforma" del panel y valores válidos en el esquema.
// Para añadir una, agrégala aquí y ponle su texto de botón en PLATFORM_CTA (el YAML guarda el texto tal cual).
export const PLATFORMS = ["Aplicación web", "Android · Google Play", "iOS · App Store"] as const;

export type Platform = (typeof PLATFORMS)[number];

// Texto del botón (móvil) de cada tarjeta, según la plataforma. No se edita en el panel.
export const PLATFORM_CTA: Record<Platform, string> = {
  "Aplicación web": "Abrir la aplicación",
  "Android · Google Play": "Ver en Google Play",
  "iOS · App Store": "Ver en App Store",
};
