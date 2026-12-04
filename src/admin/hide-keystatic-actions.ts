// Quita de /keystatic las acciones Eliminar, Copiar, Pegar y Duplicar (Keystatic no tiene opción para ocultarlas).
// Eliminar se hace desde la tabla /admin. Se carga solo en `astro dev` (ver astro.config.mjs).
// Si se actualiza Keystatic y cambian los textos, revisar HIDDEN.
import { isKeystaticListPath } from "./keystatic-paths";

const HIDDEN = ["Delete entry", "Copy entry", "Paste entry", "Duplicate entry"];

const matches = (text: string | null | undefined) => {
  const t = (text ?? "").replace(/…/g, "").trim();
  return HIDDEN.some((label) => t === label);
};

function labelOf(el: Element): string {
  const ids = el.getAttribute("aria-labelledby");
  if (ids) {
    return ids
      .split(/\s+/)
      .map((id) => document.getElementById(id)?.textContent ?? "")
      .join(" ");
  }
  return el.getAttribute("aria-label") ?? el.textContent ?? "";
}

function hide(root: ParentNode) {
  // Botones de la barra (escritorio) y opciones del menú "más" (pantallas chicas).
  root.querySelectorAll<HTMLElement>('button, [role="menuitem"]').forEach((el) => {
    if (el.dataset.hiddenAction) return;
    if (matches(labelOf(el))) {
      el.dataset.hiddenAction = "true";
      el.style.display = "none";
      el.setAttribute("aria-hidden", "true");
      el.tabIndex = -1;
    }
  });
}

if (location.pathname.startsWith("/keystatic")) {
  const run = () => {
    // Keystatic navega sin recargar (p. ej. el enlace "Productos" del encabezado o tras guardar):
    // si termina en el listado o el Dashboard, se manda a la tabla /admin.
    if (isKeystaticListPath(location.pathname)) {
      location.replace("/admin");
      return;
    }
    hide(document);
  };
  run();
  new MutationObserver(run).observe(document.documentElement, { childList: true, subtree: true });
}
