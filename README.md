<p align="center">
  <img src="assets/og-ecuapp.jpg" alt="EcuApp — Software a medida, diseñado antes de escribirse. Impulsado por Mnemosine." width="100%" />
</p>

<h1 align="center">EcuApp · Sitio institucional</h1>

<p align="center">
  Sitio web público de EcuApp, startup ecuatoriana de software a medida impulsada por <strong>Mnemosine</strong>.<br/>
  HTML, CSS y JavaScript estáticos, publicados con <strong>GitHub Pages</strong>.
</p>

<p align="center">
  <a href="https://ecuapp.github.io/"><img src="https://img.shields.io/badge/Sitio-ecuapp.github.io-001749?style=flat-square&logo=googlechrome&logoColor=white" alt="Sitio" /></a>
  <a href="https://github.com/EcuApp/ecuapp.github.io/actions/workflows/pages.yml"><img src="https://github.com/EcuApp/ecuapp.github.io/actions/workflows/pages.yml/badge.svg" alt="Deploy EcuApp website" /></a>
  <a href="https://github.com/EcuApp/ecuapp.github.io/actions/workflows/audit-public-site.yml"><img src="https://github.com/EcuApp/ecuapp.github.io/actions/workflows/audit-public-site.yml/badge.svg" alt="Audit live EcuApp website" /></a>
  <img src="https://img.shields.io/badge/Idiomas-ES_·_EN-4D7285?style=flat-square" alt="Idiomas: español e inglés" />
</p>

<p align="center">
  <a href="https://ecuapp.github.io/">Sitio</a> ·
  <a href="https://github.com/EcuApp">Organización</a> ·
  <a href="IDENTIDAD_ECUAPP.md">Identidad de marca</a> ·
  <a href="mailto:ecuappmail@gmail.com">ecuappmail@gmail.com</a> ·
  Fundador y desarrollador: <a href="https://jhonnyminian92.github.io/">Jhonny Miñan</a>
</p>

---

## Qué comunica el sitio

EcuApp es una **startup tecnológica ecuatoriana** de software a medida. Construye cada proyecto con **Mnemosine**, su plataforma central de ingeniería con agentes de IA, que **analiza, prevé y previsualiza** la base de datos, el backend y el frontend antes del desarrollo. Además del portafolio propio, ofrece software a medida, APIs B2B, MCP e integración con sistemas existentes.

La plataforma de marca —propósito, voz, mensajes aprobados, paleta y reglas de comunicación— está en [IDENTIDAD_ECUAPP.md](IDENTIDAD_ECUAPP.md).

## Funcionalidad

| Área | Qué incluye |
|---|---|
| **Mnemosine** | Capturas reales en pestañas: memoria del proyecto, ruta de trabajo, base de datos, contratos, agentes de IA y camino a producción. |
| **Portafolio** | 15 productos con filtros, fichas de detalle y versión de cada producto. |
| **Cómo construimos** | Cinco etapas, con el aporte de Mnemosine en cada una. |
| **Quiénes somos** | Posicionamiento de startup, cifras del portafolio y tarjeta del fundador. |
| **Ingeniería** | Stack tecnológico, ejemplos conceptuales de API B2B, MCP e interfaces, y casos de ingeniería. |
| **Estado** | Tabla de versiones generada desde los mismos datos del catálogo. |
| **Contacto** | Formulario que prepara un correo; no crea cuentas ni emite credenciales. |
| **Experiencia** | Diseño adaptable a escritorio, tablet y móvil; tema claro/oscuro; español e inglés; animaciones que respetan `prefers-reduced-motion`. |

## Estructura

```text
.
├── index.html
├── IDENTIDAD_ECUAPP.md          # Plataforma de marca
├── assets/
│   ├── ecuapp-logo.png          # Emblema oficial
│   ├── favicon.svg
│   ├── og-ecuapp.jpg            # Imagen para compartir en redes (1200×630)
│   ├── mnemosine/               # Capturas originales de Mnemosine (fuente; la página no las carga)
│   ├── screens/
│   │   ├── hefesto-*.webp       # Vistas de Hefesto
│   │   └── mnemosine-*.webp     # Vistas de Mnemosine (1440×668)
│   ├── site.css
│   └── site.js                  # Incluye PRODUCTS, la lista única del portafolio
├── scripts/
│   ├── validate-site.mjs        # Validación estática (ids, anclas, traducciones, assets)
│   ├── test-responsive.mjs      # Pruebas de navegador en 29 anchos de pantalla
│   └── audit-public-site.mjs    # Auditoría visual del sitio publicado
├── .github/workflows/
│   ├── pages.yml                # Valida y publica en GitHub Pages
│   └── audit-public-site.yml    # Captura y audita el sitio en vivo
├── robots.txt
├── sitemap.xml
└── .nojekyll
```

## Actualizar el portafolio

> [!IMPORTANT]
> Todos los productos están en el arreglo `PRODUCTS` de [assets/site.js](assets/site.js). El catálogo, el diagrama principal, el menú, el footer, la tabla de estado, los formularios y los contadores se generan desde ahí. Es también la **fuente de verdad** para los perfiles de la organización en GitHub.

**Regla de versión:** un producto usa `stage:'release'` (se muestra como *V1 cerrada*) solo cuando su V1 está cerrada. Todo lo demás usa `stage:'dev'` (*En desarrollo*).

| Campo | Uso |
|---|---|
| `slot` | Posición 1–7 en el diagrama principal (`0` lo deja fuera). |
| `menu` / `footer` | Si aparece en el menú de productos o en el footer. |
| `code` | Enlace al código fuente, **solo** si el repositorio es público. Agrégalo también a `PUBLIC_SOURCE_LINKS` en `scripts/test-responsive.mjs`. |

Al agregar o quitar productos, o al cambiar una versión:

1. Actualiza `EXPECTED_PRODUCTS`, `EXPECTED_BUSINESS` y `EXPECTED_RELEASED` en `scripts/test-responsive.mjs`.
2. Actualiza la fecha de revisión (`status.review`, en español e inglés) y `sitemap.xml`.
3. Replica el cambio en los perfiles de la organización: [`EcuApp/.github`](https://github.com/EcuApp/.github) (público) y [`EcuApp/.github-private`](https://github.com/EcuApp/.github-private) (miembros).

## Calidad

| Comprobación | Qué verifica | Cuándo corre |
|---|---|---|
| `validate-site.mjs` | ids, anclas, traducciones y recursos estáticos. | Antes de cada publicación. |
| `test-responsive.mjs` | Maquetación e interacciones en 29 anchos de pantalla, catálogo y tabla de estado. | Antes de cada publicación. |
| `audit-public-site.mjs` | Capturas, errores de consola, peticiones fallidas y animaciones del sitio publicado en cinco viewports. | Workflow independiente tras cada push. |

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

El workflow `.github/workflows/pages.yml` valida y publica el contenido estático al hacer push a `main`.

En GitHub, configura **Settings → Pages → Build and deployment → Source: GitHub Actions** y revisa **Actions → Deploy EcuApp website** para verificar cada publicación.

## Criterios de contenido

Las versiones describen el avance de ingeniería de cada producto. No deben interpretarse como disponibilidad comercial, certificación, uptime, SLA o resultados de producción. Solo se enlaza código fuente que ya es público.

---

<p align="center"><sub>© EcuApp. Todos los derechos reservados. · Diseñado y desarrollado en Ecuador</sub></p>
