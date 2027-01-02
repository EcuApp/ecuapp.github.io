/*
 * Lista única de lo que se publica en ecuapp.net. Todo lo demás (docs, scripts, capturas originales) queda fuera.
 * `node scripts/public-files.mjs _site` copia estos archivos a la carpeta _site, que es la que sube pages.yml.
 */
import { cpSync } from "node:fs";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

export const PUBLIC_FILES = [
  "index.html", "robots.txt", "sitemap.xml", "llms.txt", ".nojekyll",
  "assets/site.css", "assets/site.js", "assets/vivo.js", "assets/figuras.js", "assets/figuras.bin",
  "assets/ecuapp-logo.png", "assets/ecuapp-logo-120.webp", "assets/og-ecuapp.jpg",
  "assets/fonts", "assets/mnemosine-vistas", "assets/productos"
];

if (import.meta.url === pathToFileURL(resolve(process.argv[1] ?? "")).href) {
  const target = process.argv[2];
  if (!target) throw new Error("Falta la carpeta de destino: node scripts/public-files.mjs _site");
  for (const file of PUBLIC_FILES) cpSync(file, join(target, file), { recursive: true });
  console.log(`${PUBLIC_FILES.length} rutas copiadas a ${target}`);
}
