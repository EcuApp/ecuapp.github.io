/* Comprueba sin navegador que la página, sus datos estructurados y sus archivos dicen lo mismo. */
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { Script, runInNewContext } from "node:vm";
import { PUBLIC_FILES } from "./public-files.mjs";

const read = path => readFileSync(path, "utf8");
const expand = path => statSync(path).isDirectory() ? readdirSync(path, { recursive: true, withFileTypes: true }).filter(e => e.isFile()).map(e => `${e.parentPath.replaceAll("\\", "/")}/${e.name}`) : [path];
const decode = text => text.replaceAll("&amp;", "&").replaceAll("&quot;", '"').replaceAll("&lt;", "<").replaceAll("&gt;", ">");
const all = (text, pattern) => [...text.matchAll(pattern)];

for (const file of PUBLIC_FILES) assert.ok(existsSync(file), `Falta un archivo público: ${file}`);
const published = new Set(PUBLIC_FILES.flatMap(expand));
const html = read("index.html"), css = read("assets/site.css"), js = read("assets/site.js"), vivo = read("assets/vivo.js"), figuras = read("assets/figuras.js");
const robots = read("robots.txt"), sitemap = read("sitemap.xml"), llms = read("llms.txt");
new Script(js, { filename: "assets/site.js" });
for (const input of [vivo, figuras]) execFileSync(process.execPath, ["--input-type=module", "--check", "-"], { input });

// Productos internos: no pueden aparecer en ningún archivo de texto del repositorio. Se guardan como hash para no nombrarlos aquí.
const INTERNAL = new Set(["77f1d1c04d32a84a569b4aed05ef453ec4f464fcac98de97bb2f5033df2c4a04", "6f76bc3af2b410561c9536f78414210e4263c100b84db5fe3cdcbc7babe05679", "b55da833de7bf61afc99d260fc99529294ca23abd474be6d512be4f22e3a952f"]);
const textFiles = ["README.md", "DESIGN.md", "IDENTIDAD_ECUAPP.md", ...["docs", "scripts", ".github"].filter(existsSync).flatMap(expand), ...published].filter(f => /\.(html|css|js|mjs|md|txt|xml|json|yml|svg)$/.test(f));
for (const file of textFiles) {
  for (const word of new Set(read(file).toLowerCase().match(/\p{L}+/gu) ?? [])) {
    assert.ok(!INTERNAL.has(createHash("sha256").update(word).digest("hex")), `${file} nombra un producto interno`);
  }
}

// Estructura y anclas
const ids = all(html, /\sid="([^"]+)"/g).map(m => m[1]);
assert.deepEqual(ids.filter((id, i) => ids.indexOf(id) !== i), [], "Hay ids repetidos");
for (const [, id] of all(html, /(?:href|aria-controls|aria-labelledby|aria-describedby|for)="#?([a-z][\w-]*)"/g)) assert.ok(ids.includes(id), `No existe el ancla o id: ${id}`);
assert.equal(all(html, /<h1[\s>]/g).length, 1, "Debe haber un solo h1");
for (const id of ["el-veci", "precios", "a-medida", "mnemosine", "skills", "productos", "nosotros", "preguntas", "contacto"]) assert.ok(ids.includes(id), `Falta la sección ${id}`);
for (const [image] of all(html, /<img[^>]*>/g)) assert.ok(/\salt="/.test(image) && /\swidth="/.test(image) && /\sheight="/.test(image), `Imagen sin alt o sin medidas: ${image}`);
for (const [link] of all(html, /<a[^>]*target="_blank"[^>]*>/g)) assert.match(link, /rel="noopener"/, `Enlace externo sin noopener: ${link}`);

// Cada archivo que usa la página existe y se publica
const used = [...all(html, /(?:src|href)="\/(assets\/[^"#?]+)"/g), ...all(html, /https:\/\/ecuapp\.net\/(assets\/[^"]+)"/g), ...all(css, /url\("\/(assets\/[^"]+)"\)/g), ...all(vivo + figuras, /'\/(assets\/[^']+)'/g)].map(m => m[1]);
// figuras.js arma el nombre de cada vista de la persona de Fitness: hombre o mujer, tres momentos y 24 giros.
for (const sexo of "hm") for (let m = 0; m < 3; m++) for (let g = 0; g < 24; g++) used.push(`assets/productos/fitness/${sexo}-${m}-${String(g).padStart(2, "0")}.webp`);
// vivo.js arma el nombre de cada héroe y de su lugar con los datos de su botón.
for (const [, heroe, lugar] of all(html, /data-heroe="(\w+)" data-lugar="(\w+)"/g)) used.push(`assets/productos/fierro-${heroe}.webp`, `assets/productos/fierro-${lugar}.webp`);
for (const file of used) assert.ok(published.has(file), `La página usa un archivo que no se publica: ${file}`);
for (const file of published) if (file.startsWith("assets/") && !/LICENSE/.test(file) && !["assets/site.css", "assets/site.js"].includes(file)) assert.ok(used.includes(file), `Se publica un archivo que nadie usa: ${file}`);
for (const [, name] of all(html, /<use href="#([^"]+)"/g)) assert.ok(ids.includes(name), `No existe el icono ${name}`);
for (const [, name] of all(css, /var\((--[\w-]+)/g)) assert.ok(new RegExp(`${name}\\s*:`).test(css + html + js) || (js + vivo).includes(`'${name}'`), `Variable CSS sin definir: ${name}`);

// Traducción: cada clave tiene su texto en inglés y no sobra ninguna
const EN = runInNewContext(`(${js.match(/const EN = (\{[\s\S]*?\n {2}\});/)[1]})`);
const keys = new Set(["meta.title", ...all(html, /data-i18n="([^"]+)"/g).map(m => m[1]), ...all(html, /data-i18n-attr="([^"]+)"/g).flatMap(m => m[1].split(";").map(pair => pair.split(":")[1]))]);
assert.deepEqual([...keys].filter(key => !EN[key]), [], "Faltan textos en inglés");
assert.deepEqual(Object.keys(EN).filter(key => !keys.has(key)), [], "Sobran textos en inglés");

// Datos estructurados iguales a lo que se ve
const graph = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])["@graph"];
const node = type => graph.find(item => item["@type"] === type);
const visible = all(html, /<details[^>]*><summary><span[^>]*>([^<]+)<\/span>[\s\S]*?<p[^>]*>([\s\S]*?)<\/p><\/details>/g).map(m => [decode(m[1]), decode(m[2].replace(/<[^>]+>/g, ""))]);
assert.deepEqual(node("FAQPage").mainEntity.map(q => [q.name, q.acceptedAnswer.text]), visible, "Las preguntas visibles y las de FAQPage no son iguales");
const shown = all(html, /class="plan-price"><strong[^>]*>\$([\d,]+)</g).map(m => Number(m[1].replace(",", ".")));
assert.deepEqual(node("SoftwareApplication").offers.map(o => Number(o.price)), shown, "Los precios visibles y los de los datos estructurados no son iguales");
for (const price of shown) assert.ok(llms.includes(`$${price.toFixed(2)}`), `llms.txt no tiene el precio ${price}`);
assert.match(html, /door-price"><strong><span[^>]*>Desde<\/span> <span data-precio="EMPRENDEDOR">/, "La primera vista no muestra el precio más bajo");
for (const [, code, price] of all(html, /data-precio="(\w+)">\$([\d,]+)/g)) assert.equal(price, html.match(new RegExp(`<strong data-precio="${code}">\\$([\\d,]+)`))[1], `El precio de ${code} no es igual en toda la página`);
for (const ids of [graph.map(item => item["@id"])]) assert.equal(new Set(ids).size, ids.length, "Hay @id repetidos en los datos estructurados");

// Contacto: un solo correo y un solo teléfono en todas partes
for (const [file, text] of [["index.html", html], ["assets/site.js", js], ["llms.txt", llms]]) {
  assert.deepEqual([...new Set(text.match(/[\w.]+@[\w-]+\.[\w.]*\w/g))], ["ecuappmail@gmail.com"], `${file}: correo distinto`);
}
assert.deepEqual([...new Set(all(html, /(?:wa\.me\/|tel:\+|t\.me\/\+)(\d+)/g).map(m => m[1]))], ["593981100645"], "Hay un teléfono distinto");

// Buscadores
const title = html.match(/<title>([^<]+)</)[1], description = html.match(/name="description" content="([^"]+)"/)[1];
assert.ok(title.length <= 65 && /con IA y para IA/.test(title), "El título debe decir qué hace EcuApp y caber en los resultados");
assert.ok(description.length >= 110 && description.length <= 165, `La descripción mide ${description.length} caracteres`);
assert.match(html, /<link rel="canonical" href="https:\/\/ecuapp\.net\/">/);
assert.match(robots, /^Sitemap: https:\/\/ecuapp\.net\/sitemap\.xml$/m);
const urls = all(sitemap, /<loc>([^<]+)<\/loc>/g).map(m => m[1]);
assert.ok(urls.includes("https://ecuapp.net/") && urls.every(url => url.startsWith("https://ecuapp.net/")), "El sitemap tiene una dirección ajena");
assert.equal(new Set(urls).size, urls.length, "El sitemap repite direcciones");
for (const [, path] of all(html, /href="(\/(?:veci|app-|skill-)[^"#]*)"/g)) assert.ok(urls.includes(`https://ecuapp.net${path}`), `Falta ${path} en el sitemap`);

// Peso de lo que se carga
const kb = file => statSync(file).size / 1024;
assert.ok(kb("index.html") < 70 && kb("assets/site.css") < 60 && kb("assets/site.js") < 30, "HTML, CSS o JS pasan su presupuesto");
assert.ok(kb("assets/vivo.js") < 18 && kb("assets/figuras.js") < 20 && kb("assets/figuras.bin") < 70, "Las escenas pasan su presupuesto");
assert.doesNotMatch(html, /<(?:script|link)[^>]*figuras/, "Las figuras solo se cargan cuando la persona se acerca a ellas");
for (const file of published) if (/\.(webp|woff2)$/.test(file)) assert.ok(kb(file) < 120, `${file} pesa más de 120 KB`);
for (const file of published) if (file.includes("/fitness/")) assert.ok(kb(file) < 30, `${file} pesa más de 30 KB`);

console.log(`Sitio válido: ${published.size} archivos públicos, ${keys.size} textos traducidos, ${visible.length} preguntas, ${shown.length} planes.`);
