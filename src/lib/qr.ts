// Opciones comunes del QR: el SVG de la tarjeta y el PNG descargable deben verse iguales.
export const QR_OPTIONS = {
  margin: 1,
  errorCorrectionLevel: "M",
  color: { dark: "#14213d", light: "#ffffff" },
} as const;

// Ruta del PNG descargable de un producto (lo genera src/pages/qr/[id].png.ts en el build).
export const qrPngPath = (id: string) => `/qr/${id}.png`;
