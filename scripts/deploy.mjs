#!/usr/bin/env node
// Publica la landing en Vercel construyendo en ESTA computadora (los productos .yaml no están en git).
//
//   npm run deploy           → producción
//   npm run deploy:preview   → URL de vista previa (no toca producción)
//
// Pasos: verifica productos y vínculo con Vercel → vercel pull → vercel build → vercel deploy --prebuilt.
import { existsSync, readdirSync } from "node:fs";
import { spawnSync } from "node:child_process";

const prod = !process.argv.includes("--preview");
const env = prod ? "production" : "preview";
const PRODUCTS_DIR = "src/content/products";

function fail(msg) {
  console.error(`\n✖ ${msg}\n`);
  process.exit(1);
}

function run(args) {
  console.log(`\n▶ vercel ${args.join(" ")}`);
  const res = spawnSync("npx", ["vercel", ...args], { stdio: "inherit" });
  if (res.status !== 0) fail(`Falló: vercel ${args.join(" ")}`);
}

// 1. Sin productos, la landing saldría vacía: se bloquea el deploy.
const products = existsSync(PRODUCTS_DIR)
  ? readdirSync(PRODUCTS_DIR).filter((f) => f.endsWith(".yaml"))
  : [];
if (products.length === 0) {
  fail(
    `No hay productos en ${PRODUCTS_DIR}/*.yaml. Publica desde la computadora que tiene los productos ` +
      "(no están en git).",
  );
}
console.log(`Productos a publicar (${products.length}): ${products.join(", ")}`);

// 2. El proyecto tiene que estar vinculado (crea .vercel/project.json).
if (!existsSync(".vercel/project.json")) {
  fail("El proyecto no está vinculado a Vercel. Ejecuta una vez: npx vercel login && npx vercel link");
}

// 3. Construir aquí y subir solo el resultado.
run(["pull", "--yes", `--environment=${env}`]);
run(prod ? ["build", "--prod"] : ["build"]);
run(prod ? ["deploy", "--prebuilt", "--prod"] : ["deploy", "--prebuilt"]);

console.log(`\n✔ Publicado (${env}).`);
