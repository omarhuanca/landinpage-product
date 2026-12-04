// Páginas de Keystatic que se reemplazan por la tabla /admin: el Dashboard y el listado de productos.
// Crear (/keystatic/collection/products/create) y editar (/item/<id>) siguen en Keystatic.
const LIST_PATHS = /^\/keystatic(?:\/collection\/products)?\/?$/;

export const isKeystaticListPath = (pathname: string) => LIST_PATHS.test(pathname);
