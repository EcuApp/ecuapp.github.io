/* Abre la página en Chrome y prueba lo que una persona ve y toca. Los anchos corren en paralelo. */
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname } from "node:path";
import { chromium } from "playwright";
import { PUBLIC_FILES } from "./public-files.mjs";

const MIME = { ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp", ".woff2": "font/woff2" };
const isPublic = path => PUBLIC_FILES.some(file => path === file || path.startsWith(`${file}/`));
// Respuesta de Hefesto con la forma real y los precios de hoy.
const PLANS = [["EMPRENDEDOR", 23], ["PRO", 34.5], ["VECINAZO", 57.5]].map(([code, monthlyPriceWithIvaUsd]) => ({ code, monthlyPriceWithIvaUsd, active: true }));
const server = createServer(async (request, response) => {
  const path = new URL(request.url, "http://localhost").pathname.slice(1) || "index.html";
  if (path.endsWith("/public/plans")) return response.writeHead(200, { "content-type": "application/json" }).end(JSON.stringify(PLANS));
  try {
    if (!isPublic(path) || path.includes("..")) throw new Error("no publicado");
    const body = await readFile(path);
    response.writeHead(200, { "content-type": MIME[extname(path)] ?? "application/octet-stream" }).end(body);
  } catch { response.writeHead(404).end(); }
});
await new Promise(ready => server.listen(0, "127.0.0.1", ready));
const url = `http://127.0.0.1:${server.address().port}/`;

const launch = { headless: true };
if (process.env.PUBLIC_AUDIT_BROWSER_CHANNEL) launch.channel = process.env.PUBLIC_AUDIT_BROWSER_CHANNEL;
if (process.env.PUBLIC_AUDIT_BROWSER_EXECUTABLE) launch.executablePath = process.env.PUBLIC_AUDIT_BROWSER_EXECUTABLE;
const browser = await chromium.launch(launch);

async function open(options, run) {
  const context = await browser.newContext({ reducedMotion: "reduce", ...options });
  const page = await context.newPage();
  page.setDefaultTimeout(10000);
  const problems = [];
  page.on("pageerror", error => problems.push(error.message));
  page.on("console", message => message.type() === "error" && problems.push(message.text()));
  page.on("response", response => response.status() >= 400 && problems.push(`${response.status()} ${response.url()}`));
  await page.goto(url);
  await page.evaluate(() => document.fonts.ready);
  try { await run(page, context); assert.deepEqual(problems, [], "Errores en la consola"); } finally { await context.close(); }
}

/* Contraste real de cada texto con su fondo, sin contar los que están sobre una imagen. */
const contrastFailures = () => {
  const canvas = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
  const rgba = color => { canvas.clearRect(0, 0, 1, 1); canvas.fillStyle = color; canvas.fillRect(0, 0, 1, 1); const d = canvas.getImageData(0, 0, 1, 1).data; return [d[0], d[1], d[2], d[3] / 255]; };
  const light = ([r, g, b]) => { const f = v => (v /= 255) <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; return .2126 * f(r) + .7152 * f(g) + .0722 * f(b); };
  const failures = [];
  for (const node of document.querySelectorAll("body *")) {
    if (![...node.childNodes].some(child => child.nodeType === 3 && child.textContent.trim()) || !node.checkVisibility({ visibilityProperty: true, opacityProperty: true })) continue;
    let back = node, background;
    while (back) { background = rgba(getComputedStyle(back).backgroundColor); if (background[3] > .99) break; back = back.parentElement; }
    if (!background) continue;
    const style = getComputedStyle(node), size = parseFloat(style.fontSize);
    const [a, b] = [light(rgba(style.color)), light(background)].sort((x, y) => y - x);
    const ratio = (a + .05) / (b + .05), needed = size >= 24 || (size >= 18.66 && style.fontWeight >= 700) ? 3 : 4.5;
    if (ratio < needed) failures.push(`${ratio.toFixed(2)} ${node.textContent.trim().slice(0, 40)}`);
  }
  return failures;
};

/* Verdadero cuando el lienzo tiene algo dibujado. */
const dibujado = selector => { const c = document.querySelector(selector); return c.width > 0 && c.getContext("2d").getImageData(0, 0, c.width, c.height).data.some((v, i) => i % 4 === 3 && v > 0); };

const tests = {};
// Cada grupo carga la página una vez y recorre sus anchos.
for (const sizes of [
  [[280, 653], [360, 640], [430, 932], [641, 900], [860, 900], [1141, 800]],
  [[320, 640], [390, 844], [640, 900], [768, 1024], [861, 900], [1140, 800]],
  [[1024, 768], [1280, 720], [1440, 900], [1920, 1080], [2560, 1300]]
]) {
  tests[`anchos ${sizes.map(([width]) => width).join(", ")}`] = () => open({ viewport: { width: sizes[0][0], height: sizes[0][1] } }, async page => {
    for (const [width, height] of sizes) {
      await page.setViewportSize({ width, height });
      // Al cambiar de tamaño hay un instante intermedio: cuenta lo que queda cuando la página se asienta.
      await page.waitForTimeout(80);
      await page.waitForFunction(() => document.documentElement.scrollWidth <= innerWidth, null, { timeout: 1000 }).catch(() => {});
      const layout = await page.evaluate(() => ({
        overflow: document.documentElement.scrollWidth - innerWidth,
        small: [...document.querySelectorAll("button, select, input, textarea, .button, .main-nav a, .site-footer nav a, .canales a, summary")].filter(e => e.checkVisibility({ visibilityProperty: true })).filter(e => { const r = e.getBoundingClientRect(); return r.height < 24 || r.width < 24; }).map(e => e.outerHTML.slice(0, 80)),
        cut: [...document.querySelectorAll("h1, h2, h3, h4, .button, .estado, .door p, .plan p")].filter(e => e.checkVisibility({ visibilityProperty: true }) && e.scrollWidth > e.clientWidth + 1 && e.clientWidth).map(e => e.textContent.trim().slice(0, 40)),
        doors: [...document.querySelectorAll(".door .button")].map(e => e.getBoundingClientRect().bottom)
      }));
      assert.ok(layout.overflow <= 0, `A ${width} se desborda ${layout.overflow} px`);
      assert.deepEqual(layout.small, [], `A ${width} hay controles demasiado pequeños`);
      assert.deepEqual(layout.cut, [], `A ${width} hay textos cortados`);
      assert.ok(layout.doors[0] <= height, `A ${width} el botón de El Veci no cabe en la primera vista`);
      if (width > 640) assert.ok(layout.doors[1] <= height, `A ${width} el botón de software a medida no cabe en la primera vista`);
    }
  });
}

for (const colorScheme of ["light", "dark"]) for (const width of [360, 1280]) {
  tests[`contraste ${colorScheme} ${width}`] = () => open({ viewport: { width, height: 800 }, colorScheme }, async page => {
    await page.evaluate(() => document.querySelectorAll("details").forEach(item => { item.removeAttribute("name"); item.open = true; }));
    assert.deepEqual(await page.evaluate(contrastFailures), []);
    assert.equal(await page.locator("html").getAttribute("data-theme"), colorScheme, "No sigue el tema del sistema");
  });
}

tests["inglés"] = () => open({ viewport: { width: 1280, height: 720 } }, async page => {
  const spanish = await page.locator("body").innerText();
  await page.selectOption("#language-select", "en");
  assert.equal(await page.locator("html").getAttribute("lang"), "en");
  assert.match(await page.locator("h1").innerText(), /with AI and for AI/);
  assert.match(await page.title(), /with AI and for AI/);
  const mixed = (await page.locator("main").innerText()).match(/\b(nuestra?|negocio|desarrollo|cuando|para tu|próximos?|escríbenos)\b/gi);
  assert.equal(mixed, null, `Queda español en la versión inglesa: ${mixed}`);
  for (const width of [320, 360, 768, 1141, 1280]) {
    await page.setViewportSize({ width, height: 720 });
    await page.waitForFunction(() => document.documentElement.scrollWidth <= innerWidth, null, { timeout: 1500 }).catch(() => assert.fail(`El inglés se desborda a ${width}`));
  }
  await page.setViewportSize({ width: 1280, height: 720 });
  await page.reload();
  assert.equal(await page.locator("#language-select").inputValue(), "en", "No recuerda el idioma");
  await page.selectOption("#language-select", "es");
  assert.equal(await page.locator("body").innerText(), spanish, "El español no vuelve igual");
});

tests["precios de Hefesto"] = () => open({ viewport: { width: 1280, height: 720 } }, async (page, context) => {
  const shown = () => page.locator("[data-precio]").evaluateAll(nodes => nodes.map(node => node.textContent));
  const plans = [{ code: "EMPRENDEDOR", monthlyPriceWithIvaUsd: 25.3 }, { code: "PRO", monthlyPriceWithIvaUsd: 40 }, { code: "VECINAZO", monthlyPriceWithIvaUsd: 57.5 }];
  await context.route("**/public/plans", route => route.fulfill({ json: plans }));
  await page.reload();
  await page.locator('[data-precio="PRO"]').getByText("$40").first().waitFor();
  assert.deepEqual(await shown(), ["$25,30", "$25,30", "$40", "$57,50", "$25,30", "$40", "$57,50"]);
  await page.selectOption("#language-select", "en");
  assert.deepEqual((await shown()).slice(0, 4), ["$25.30", "$25.30", "$40", "$57.50"]);
  await page.selectOption("#language-select", "es");
  for (const answer of [{ json: [{ code: "PRO", monthlyPriceWithIvaUsd: null }] }, { body: "<html>" }, { json: { error: true } }]) {
    await context.unroute("**/public/plans");
    await context.route("**/public/plans", route => route.fulfill(answer));
    await page.reload();
    await page.waitForLoadState("networkidle");
    assert.deepEqual(await shown(), ["$23", "$23", "$34,50", "$57,50", "$23", "$34,50", "$57,50"], "Una respuesta mala cambió los precios");
  }
});

tests["tema oscuro sin parpadeo"] = () => open({ viewport: { width: 1280, height: 720 }, colorScheme: "dark" }, async (page, context) => {
  await context.route("**/assets/site.js", route => route.fulfill({ contentType: "text/javascript", body: "" }));
  await page.reload();
  assert.equal(await page.locator("html").getAttribute("data-theme"), "dark", "El tema espera a site.js");
});

tests["tema"] = () => open({ viewport: { width: 1280, height: 720 } }, async page => {
  await page.click("#theme-toggle");
  assert.equal(await page.locator("html").getAttribute("data-theme"), "dark");
  assert.equal(await page.locator("#theme-toggle").getAttribute("aria-label"), "Usar tema claro");
  await page.reload();
  assert.equal(await page.locator("html").getAttribute("data-theme"), "dark", "No recuerda el tema");
});

tests["menú del teléfono"] = () => open({ viewport: { width: 360, height: 640 } }, async page => {
  const menu = page.locator("#menu"), toggle = page.locator("#menu-toggle");
  assert.equal(await menu.isVisible(), false);
  await toggle.click();
  assert.equal(await toggle.getAttribute("aria-expanded"), "true");
  await page.keyboard.press("Escape");
  await menu.waitFor({ state: "hidden" });
  assert.equal(await page.evaluate(() => document.activeElement.id), "menu-toggle", "Escape no devuelve el foco");
  await toggle.click();
  await menu.getByText("Contacto").click();
  await page.waitForFunction(() => Math.abs(document.querySelector("#contacto").getBoundingClientRect().top) < 120);
  await toggle.click();
  await menu.getByText("Nosotros").click();
  await menu.waitFor({ state: "hidden" });
  await page.waitForFunction(() => Math.abs(document.querySelector("#nosotros").getBoundingClientRect().top) < 120);
  await page.locator("#barra-compra").getByText("Probar El Veci").waitFor({ state: "visible" });
  await page.locator("#contacto").scrollIntoViewIfNeeded();
  await page.locator("#barra-compra").waitFor({ state: "hidden" });
});

tests["pestañas de Mnemosine"] = () => open({ viewport: { width: 1280, height: 720 } }, async page => {
  const tabs = page.getByRole("tab");
  assert.equal(await tabs.count(), 6);
  for (let i = 0; i < 6; i++) {
    await tabs.nth(i).click();
    const panel = page.locator(`#${await tabs.nth(i).getAttribute("aria-controls")}`);
    await panel.waitFor({ state: "visible" });
    assert.equal(await page.locator(".ruta-panel.is-active").count(), 1);
    // El primer paso es el lienzo de la memoria; los demás muestran sus datos.
    if (i) await panel.locator(".vista, .variantes").waitFor({ state: "visible" });
    else await page.waitForFunction(dibujado, "#lienzo-memoria");
  }
  await page.keyboard.press("ArrowRight");
  assert.equal(await tabs.first().getAttribute("aria-selected"), "true");
  await page.keyboard.press("End");
  assert.equal(await tabs.last().getAttribute("aria-selected"), "true");
});

for (const reducedMotion of ["reduce", "no-preference"]) tests[`venta de prueba, ${reducedMotion}`] = () => open({ viewport: { width: 360, height: 640 }, reducedMotion }, async page => {
  const text = id => page.locator(`#${id}`).innerText();
  assert.equal(await text("ticket-total"), "$6,25");
  await page.click("[data-producto=detergente]");
  assert.equal(await text("ticket-total"), "$8,50");
  await page.click("#cobrar");
  await page.waitForFunction(() => { const top = document.querySelector(".site-header").getBoundingClientRect().bottom; return ["#cobrar", "#dia-vendido", "#tramite"].every(s => { const r = document.querySelector(s).getBoundingClientRect(); return r.top >= top && r.bottom <= innerHeight; }) && !document.querySelector("#barra-compra").classList.contains("is-visible"); }, null, { timeout: 3000 }).catch(() => assert.fail("En el teléfono no se ve el resultado de cobrar"));
  await page.getByText("Toca un producto para empezar.").waitFor();
  assert.deepEqual([await text("dia-vendido"), await text("dia-ganancia"), await text("ticket-total")], ["$257,00", "$76,73", "$0,00"]);
  assert.equal(await page.locator("#tramite").getAttribute("class"), "tramite paso-1 paso-2 paso-3 paso-4");
  // Con 3 unidades y 1 vendida quedan 2: la tercera pulsación no puede vender de más.
  for (let i = 0; i < 3; i++) await page.locator("[data-producto=aceite]").click({ force: true });
  assert.equal(await text("ticket-total"), "$7,00", "Vende más de lo que hay");
  await page.selectOption("#language-select", "en", { force: true });
  assert.deepEqual([await text("ticket-total"), await text("dia-vendido")], ["$7.00", "$257.00"]);
});

for (const reducedMotion of ["reduce", "no-preference"]) tests[`escenas de productos, ${reducedMotion}`] = () => open({ viewport: { width: 1280, height: 800 }, reducedMotion }, async page => {
  const copy = selector => page.evaluate(s => document.querySelector(s).toDataURL(), selector);
  await page.locator("#lienzo-helios").scrollIntoViewIfNeeded();
  await page.waitForFunction(dibujado, "#lienzo-helios");
  await page.locator("#lienzo-fitness").scrollIntoViewIfNeeded();
  await page.waitForFunction(dibujado, "#lienzo-fitness");
  await page.waitForTimeout(reducedMotion === "reduce" ? 200 : 2500);
  const today = await copy("#lienzo-fitness");
  assert.equal(await copy("#lienzo-fitness"), today, "La figura sigue dibujando cuando ya está quieta");
  await page.locator("#fit-tiempo").focus();
  await page.keyboard.press("End");
  await page.waitForTimeout(1300);
  const later = await copy("#lienzo-fitness");
  assert.notEqual(later, today, "El tiempo no cambia la figura");
  assert.equal(await page.locator("#fit-tiempo").getAttribute("aria-valuetext"), "Con tu rutina");
  for (const product of ["Fitness", "Fierro Slug"]) assert.equal(await page.locator(`[data-socio][href$="${encodeURIComponent(`socio de ${product}.`)}"]`).count(), 1, `Falta invitar a socios en ${product}`);
  await page.click("#fit-girar");
  await page.waitForTimeout(1300);
  assert.notEqual(await copy("#lienzo-fitness"), later, "El botón no gira la figura");
  await page.click("[data-voz=poseido]");
  assert.equal(await page.locator(".voz").getAttribute("data-voz"), "poseido");
  for (const [hero, place] of [["valeria", "salinas"], ["lucho", "centro"], ["bryan", "rio"], ["meche", "malecon"]]) {
    await page.click(`[data-heroe=${hero}]`);
    await page.waitForFunction(([h, p]) => document.querySelector("#heroe").src.endsWith(`fierro-${h}.webp`) && document.querySelector("#lugar").src.endsWith(`fierro-${p}.webp`), [hero, place]);
    assert.equal(await page.locator("[data-heroe][aria-pressed=true]").count(), 1);
  }
});

tests["elegir una versión"] = () => open({ viewport: { width: 1280, height: 720 } }, async page => {
  await page.getByRole("tab", { name: "Diseño" }).click();
  await page.locator(".variantes label").nth(1).click();
  await page.getByText("Elegiste la versión B.").waitFor();
  await page.keyboard.press("ArrowRight");
  await page.getByText("Elegiste la versión C.").waitFor();
});

tests["copiar comando"] = () => open({ viewport: { width: 1280, height: 720 }, permissions: ["clipboard-read", "clipboard-write"] }, async page => {
  await page.locator("[data-copy]").first().click();
  await page.getByText("Comando copiado").waitFor({ state: "attached" });
  assert.equal(await page.evaluate(() => navigator.clipboard.readText()), "npx skills add https://ecuapp.net/skill-planner");
});

tests["formulario"] = () => open({ viewport: { width: 360, height: 640 } }, async (page, context) => {
  await context.route("https://wa.me/**", route => route.fulfill({ body: "ok" }));
  await page.evaluate(() => { window.opened = []; window.open = address => { window.opened.push(address); }; });
  const send = page.getByRole("button", { name: "Enviar por WhatsApp" });
  await send.click();
  assert.deepEqual(await page.evaluate(() => window.opened), [], "Envía sin los datos obligatorios");
  await page.getByLabel("Tu nombre").fill("Ana & Luis");
  await page.getByLabel("Qué quieres resolver").fill("x");
  await send.click();
  assert.deepEqual(await page.evaluate(() => window.opened), [], "Envía un interés que la persona no eligió");
  await page.getByLabel("Qué te interesa").selectOption("El Veci");
  await page.getByLabel("Qué quieres resolver").fill("Necesito controlar 2 locales.");
  assert.match(await page.locator(".vista-mensaje").innerText(), /Ana & Luis[\s\S]*El Veci[\s\S]*2 locales/, "La vista previa no muestra el mensaje");
  await send.click();
  const [address] = await page.evaluate(() => window.opened);
  assert.ok(address.startsWith("https://wa.me/593981100645?text="));
  assert.equal(new URL(address).searchParams.get("text"), "Hola EcuApp, soy Ana & Luis.\nMe interesa: El Veci para mi negocio.\n\nNecesito controlar 2 locales.");
  await page.getByText("Solo falta que lo envíes.").waitFor();
});

tests["imágenes"] = () => open({ viewport: { width: 1280, height: 720 } }, async page => {
  await page.evaluate(() => document.querySelectorAll("img").forEach(image => { image.loading = "eager"; }));
  await page.waitForFunction(() => [...document.images].every(image => image.complete && image.naturalWidth > 0));
});

tests["teclado"] = () => open({ viewport: { width: 1280, height: 720 } }, async page => {
  await page.keyboard.press("Tab");
  await page.waitForFunction(() => { const e = document.querySelector(".skip-link"); return e === document.activeElement && e.getBoundingClientRect().top >= 0; }, null, { timeout: 2000 }).catch(() => assert.fail("El primer Tab no muestra «Saltar al contenido»"));
  const hidden = [];
  for (let i = 0; i < 70; i++) {
    await page.keyboard.press("Tab");
    const state = await page.evaluate(() => { const e = document.activeElement; if (e === document.body) return null; const s = getComputedStyle(e); return { html: e.outerHTML.slice(0, 70), seen: e.checkVisibility({ visibilityProperty: true, opacityProperty: true }), ring: s.outlineStyle !== "none" && parseFloat(s.outlineWidth) >= 2 }; });
    if (!state) break;
    if (!state.seen || !state.ring) hidden.push(state);
  }
  assert.deepEqual(hidden, [], "Foco oculto o sin contorno");
});

tests["sin JavaScript"] = () => open({ viewport: { width: 360, height: 640 }, javaScriptEnabled: false }, async page => {
  for (const text of ["Desarrollamos software con IA y para IA.", "Los datos se dibujan", "Nuestra visión", "$57,50"]) assert.ok(await page.getByText(text).first().isVisible(), `Sin JavaScript no se ve: ${text}`);
});

tests["con movimiento"] = () => open({ viewport: { width: 1280, height: 720 }, reducedMotion: "no-preference" }, async page => {
  await page.locator(".rail").first().scrollIntoViewIfNeeded();
  await page.locator(".rail.is-live").first().waitFor();
  await page.locator("#contacto").scrollIntoViewIfNeeded();
  const shift = await page.evaluate(() => new Promise(done => { let total = 0; new PerformanceObserver(list => list.getEntries().forEach(e => { if (!e.hadRecentInput) total += e.value; })).observe({ type: "layout-shift", buffered: true }); setTimeout(() => done(total), 400); }));
  assert.ok(shift <= .1, `La página se mueve al cargar: CLS ${shift}`);
});

// Un grupo de páginas a la vez: rápido sin cargar la computadora.
const queue = Object.entries(tests).filter(([name]) => name.includes(process.env.ONLY ?? "")), total = queue.length, failed = [];
await Promise.all(Array.from({ length: 6 }, async () => {
  for (let next; (next = queue.shift());) {
    const start = Date.now();
    try { await next[1](); } catch (error) { failed.push(next[0]); console.error(`FALLA ${next[0]}: ${error.message}\n`); }
    if (process.env.TIMES) console.log(`${Date.now() - start} ms ${next[0]}`);
  }
}));
await browser.close();
server.close();
console.log(`${total - failed.length} de ${total} pruebas pasan`);
process.exitCode = failed.length ? 1 : 0;
