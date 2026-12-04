// Datos de contacto del desarrollador que se muestran en la página principal.
export const developer = {
  role: "Software Developer",
  name: "Juan Omar Huanca Balboa",
  phone: "+591 71476576",
  email: "omar.huanca.balboa@gmail.com",
};

/** Número en formato para enlaces `tel:` (sin espacios). */
export const phoneHref = `tel:${developer.phone.replace(/\s+/g, "")}`;
