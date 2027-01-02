/*
 * Copia los precios de El Veci desde Hefesto a index.html y llms.txt, para los buscadores que no ejecutan JavaScript.
 * Lo ejecuta pages.yml antes de publicar. Si Hefesto no responde, se publica con los precios que ya están.
 */
import { readFileSync, writeFileSync } from "node:fs";

const SOURCE = process.env.PLANS_URL ?? "https://ecuapp.net/microservices-hefesto-ec/api/v1/public/plans";
// Lo que dicen las tarjetas de cada plan. Si Hefesto lo cambia, el texto hay que revisarlo a mano.
const LIMITS = { EMPRENDEDOR: [1, 1, 0], PRO: [1, 3, 2000], VECINAZO: [null, null, null] };
const warn = text => console.log(`::warning::${text}`);

let plans;
try {
  const response = await fetch(SOURCE, { signal: AbortSignal.timeout(15000) });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  plans = await response.json();
  if (!Array.isArray(plans)) throw new Error("la respuesta no es una lista");
} catch (error) {
  warn(`No se pudieron leer los planes de Hefesto (${error.message}). Quedan los precios actuales.`);
  process.exit(0);
}

const html = readFileSync("index.html", "utf8"), llms = readFileSync("llms.txt", "utf8");
const comma = price => Number.isInteger(price) ? String(price) : price.toFixed(2).replace(".", ",");
const changes = new Map();
for (const [code, limits] of Object.entries(LIMITS)) {
  const plan = plans.find(item => item.code === code), price = Number(plan?.monthlyPriceWithIvaUsd);
  if (!plan?.active || !(price > 0)) { warn(`El plan ${code} ya no está activo en Hefesto. Revisa su tarjeta.`); continue; }
  const real = [plan.maxLocations ?? null, plan.maxRegisters ?? null, plan.includedDocumentsMonthly ?? null];
  if (String(real) !== String(limits)) warn(`El plan ${code} cambió sus límites a ${JSON.stringify(real)}. Revisa el texto de su tarjeta.`);
  const old = Number(html.match(new RegExp(`<strong data-precio="${code}">\\$([\\d,]+)`))[1].replace(",", "."));
  if (old !== price) changes.set(old, price);
}
if (!changes.size) { console.log("Los precios ya están al día."); process.exit(0); }

// Una sola pasada, para que un precio nuevo no se confunda con el antiguo de otro plan.
const swap = (text, pattern, format) => text.replace(pattern, (whole, before, number, after) => {
  const price = changes.get(Number(number.replace(",", ".")));
  return price === undefined ? whole : before + format(price) + after;
});
writeFileSync("index.html", swap(swap(html, /(\$)(\d+(?:,\d\d)?)()(?![.,]?\d)/g, comma), /("price": ")([\d.]+)(")/g, price => price.toFixed(2)));
writeFileSync("llms.txt", swap(llms, /(\$)(\d+\.\d\d)()/g, price => price.toFixed(2)));
console.log("Precios actualizados:", [...changes].map(([from, to]) => `${from} → ${to}`).join(", "));
