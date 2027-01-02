<p align="center">
  <img src="assets/og-ecuapp.jpg" alt="EcuApp: desarrollamos software con IA y para IA" width="100%" />
</p>

<h1 align="center">EcuApp · Sitio institucional</h1>

<p align="center">
  Sitio web público de EcuApp, que desarrolla software con IA y para IA.<br/>
  HTML, CSS y JavaScript estáticos, publicados con <strong>GitHub Pages</strong>.
</p>

<p align="center">
  <a href="https://ecuapp.net/"><img src="https://img.shields.io/badge/Sitio-ecuapp.net-001749?style=flat-square&logo=googlechrome&logoColor=white" alt="Sitio" /></a>
  <a href="https://github.com/EcuApp/ecuapp.github.io/actions/workflows/pages.yml"><img src="https://github.com/EcuApp/ecuapp.github.io/actions/workflows/pages.yml/badge.svg" alt="Deploy EcuApp website" /></a>
  <a href="https://github.com/EcuApp/ecuapp.github.io/actions/workflows/audit-public-site.yml"><img src="https://github.com/EcuApp/ecuapp.github.io/actions/workflows/audit-public-site.yml/badge.svg" alt="Audit live EcuApp website" /></a>
  <img src="https://img.shields.io/badge/Idiomas-ES_·_EN-4D7285?style=flat-square" alt="Idiomas: español e inglés" />
</p>

<p align="center">
  <a href="https://ecuapp.net/">Sitio</a> ·
  <a href="https://github.com/EcuApp">Organización</a> ·
  <a href="IDENTIDAD_ECUAPP.md">Identidad de marca</a> ·
  <a href="mailto:ecuappmail@gmail.com">ecuappmail@gmail.com</a> ·
  Fundador y desarrollador: <a href="https://jhonnyminian92.github.io/">Jhonny Miñan</a>
</p>

---

## Qué comunica el sitio

EcuApp desarrolla software **con IA y para IA**. La página ofrece dos formas de comprar: **El Veci**, con planes y prueba de 15 días, y **software a medida**, con cotización. Después explica Mnemosine, las skills, los próximos productos, la misión, la visión y el contacto.

La voz y los mensajes están en [IDENTIDAD_ECUAPP.md](IDENTIDAD_ECUAPP.md). Los colores, la letra y los componentes, en [DESIGN.md](DESIGN.md).

## Estructura

```text
index.html                 Contenido en español, datos estructurados y preguntas
assets/site.css            Tokens y estilos
assets/site.js             Textos en inglés e interacciones
assets/fonts/              Manrope y DM Sans (OFL)
assets/mnemosine-vistas/   Recortes de Mnemosine que usa la página
assets/vivo.js             Demostraciones: venta de prueba, versiones, voz y héroes
assets/figuras.js          Figuras en Canvas 2D; se cargan al acercarse
assets/figuras.bin         Puntos del rostro de Helios
assets/productos/fitness/  Vistas de la persona de Fitness: {h,m}-{momento}-{giro}.webp
assets/productos/          Arte de Fierro Slug
assets/mnemosine/          Capturas originales; no se publican
assets/screens/            Capturas de la versión anterior; no se publican
llms.txt                   Resumen para asistentes de IA
scripts/public-files.mjs   Lista única de lo que se publica
scripts/sync-plans.mjs     Copia los precios desde Hefesto
scripts/build-figuras.mjs  Crea assets/figuras.bin; solo se usa si cambian las figuras
docs/design/               Decisiones de diseño
```

## Actualizar el portafolio

- **Un texto:** cámbialo en `index.html` y su traducción en `EN`, dentro de `assets/site.js`.
- **Un precio de El Veci:** no se toca aquí. Se cambia en Hefesto; la página lo lee en cada visita y `scripts/sync-plans.mjs` lo copia al HTML y a `llms.txt` en cada publicación y una vez al día. Si cambia un límite del plan (locales, cajas o comprobantes), la publicación muestra un aviso para corregir el texto. GitHub pausa la tarea diaria si el repositorio pasa 60 días sin actividad.
- **Una skill:** copia un `<li class="skill">` completo en `#skills`, y agrega su dirección a `sitemap.xml`.
- **El estado de un producto:** cambia su etiqueta en `#el-veci`, y `llms.txt`.
- **Un archivo nuevo:** agrégalo a `scripts/public-files.mjs`; lo que no está ahí no se publica.

## Calidad

| Comprobación | Qué verifica | Cuándo corre |
|---|---|---|
| `validate-site.mjs` | Enlaces, traducciones, precios, preguntas, datos estructurados, sitemap, peso y nombres que no se publican. | Antes de cada publicación. |
| `test-responsive.mjs` | 17 anchos de pantalla, contraste, inglés, tema, menú, pestañas, venta de prueba, escenas de productos, formulario, teclado y página sin JavaScript. | Antes de cada publicación. |
| `audit-public-site.mjs` | Capturas y errores del sitio publicado. | Después de cada push. |

## Desarrollo local

No se necesita un proceso de compilación.

```bash
python -m http.server 8000
```

Abre http://localhost:8000 y ejecuta las pruebas:

```bash
node scripts/validate-site.mjs
npm install --no-save playwright@1.52.0
node scripts/test-responsive.mjs
```

## Publicación

El workflow `.github/workflows/pages.yml` valida el sitio y publica solo los archivos de `scripts/public-files.mjs` al hacer push a `main`.

`ecuapp.net` es un servidor nginx que muestra esta página. Para que los buscadores los encuentren, debe entregar también `/robots.txt`, `/sitemap.xml` y `/llms.txt` de este sitio.

```nginx
location ~ ^/(robots\.txt|sitemap\.xml|llms\.txt)$ {
    proxy_pass https://ecuapp.github.io;
    proxy_set_header Host ecuapp.github.io;
    proxy_ssl_server_name on;
}
```

En GitHub, configura **Settings → Pages → Build and deployment → Source: GitHub Actions** y revisa **Actions → Deploy EcuApp website** para verificar cada publicación.

## Criterios de contenido

El estado de cada producto debe coincidir con lo que dice su propia página. No se publican métricas, clientes ni certificaciones sin evidencia.

---

<p align="center"><sub>© EcuApp. Todos los derechos reservados.</sub></p>

