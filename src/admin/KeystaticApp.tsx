// El mismo panel que inyecta @keystatic/astro, pero desde nuestro código para poder añadirle el script
// que oculta acciones (ver keystatic.astro).
import { makePage } from "@keystatic/astro/ui";
import config from "../../keystatic.config";

export default makePage(config);
