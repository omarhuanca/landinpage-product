// Opciones del dropdown "Plataforma" del panel y valores válidos en el esquema.
// Para añadir una, agrégala aquí (el YAML guarda el texto tal cual).
export const PLATFORMS = ["Aplicación web", "Android · Google Play", "iOS · App Store"] as const;

export type Platform = (typeof PLATFORMS)[number];
