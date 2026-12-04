// Catálogo de productos. Para añadir uno nuevo, agrega un objeto a esta lista:
// la tarjeta, el QR (escritorio) y el botón (móvil) se generan solos.
export type Product = {
  id: string;
  name: string;
  description: string;
  /** Etiqueta corta: plataforma o tipo de producto. */
  platform: string;
  url: string;
  /** Texto del botón en móvil. */
  cta: string;
};

export const products: Product[] = [
  {
    id: "ddrr-cochabamba",
    name: "Servicios en línea DDRR Cochabamba",
    description:
      "Llena el formulario de solicitud de servicios en línea de Derechos Reales (FORM. DDRR DJ 003) desde tu celular o computadora y descarga el PDF listo para imprimir y firmar.",
    platform: "Aplicación web",
    url: "https://online-service-ddrr.vercel.app/",
    cta: "Abrir la aplicación",
  },
  {
    id: "gastos-personales",
    name: "Gastos personales",
    description: "Aplicación para Android para registrar y controlar tus gastos personales.",
    platform: "Android · Google Play",
    url: "https://play.google.com/store/apps/details?id=com.worthit.gastospersonales",
    cta: "Ver en Google Play",
  },
];
