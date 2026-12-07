# EcuApp — Sitio institucional

Sitio web público de EcuApp, publicado mediante **GitHub Pages**.

EcuApp es una **startup tecnológica ecuatoriana** de software a medida. Construye cada proyecto con **Mnemosine**, su plataforma central de ingeniería con agentes de IA, que analiza, prevé y previsualiza la base de datos, el backend y el frontend antes del desarrollo. Además del portafolio propio, ofrece software a medida, APIs B2B, MCP e integración con sistemas existentes. Consulta [IDENTIDAD_ECUAPP.md](IDENTIDAD_ECUAPP.md) para la plataforma de marca.

- Sitio: https://ecuapp.github.io/
- Organización: https://github.com/EcuApp
- Contacto: ecuappmail@gmail.com
- Fundador y desarrollador: [Jhonny Miñan](https://jhonnyminian92.github.io/)

## Estructura

```text
.
├── index.html
├── assets/
│   ├── ecuapp-logo.png
│   ├── favicon.svg
│   ├── og-ecuapp.jpg            # Imagen para compartir en redes (1200×630)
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
│   ├── pages.yml
│   └── audit-public-site.yml
├── robots.txt
├── sitemap.xml
└── .nojekyll
```

## Funcionalidad del sitio

- Sección de **Mnemosine** con capturas reales en pestañas: memoria del proyecto, ruta de trabajo, base de datos, contratos, agentes de IA y camino a producción.
- Portafolio de 15 productos con filtros, fichas de detalle y versión de cada producto.
- Sección **Cómo construimos** (cinco etapas) con el aporte de Mnemosine en cada una.
- **Quiénes somos** con el posicionamiento de startup, cifras del portafolio y la tarjeta del fundador.
- Stack tecnológico, ejemplos conceptuales de API B2B, MCP e interfaces, y casos de ingeniería.
- Estado del portafolio generado desde los mismos datos del catálogo.
- Diseño adaptable a escritorio, tablet y móvil; tema claro/oscuro; español e inglés.
- Animaciones con respeto a `prefers-reduced-motion`.
- Formulario de consulta que prepara un correo; no crea cuentas ni emite credenciales.

## Actualizar el portafolio

Todos los productos están en el arreglo `PRODUCTS` de [assets/site.js](assets/site.js). El catálogo, el diagrama principal, el menú, el footer, la tabla de estado, los formularios y los contadores se generan desde ahí.

**Regla de versión:** un producto usa `stage:'release'` (se muestra como *V1 cerrada*) solo cuando su V1 está cerrada. Todo lo demás usa `stage:'dev'` (*En desarrollo*).

Campos útiles:

- `slot`: posición 1–7 en el diagrama principal (`0` lo deja fuera).
- `menu` / `footer`: si aparece en el menú de productos o en el footer.
- `code`: enlace al código fuente, **solo** si el repositorio es público. Agrégalo también a `PUBLIC_SOURCE_LINKS` en `scripts/test-responsive.mjs`.

Al agregar o quitar productos, actualiza `EXPECTED_PRODUCTS`, `EXPECTED_BUSINESS` y `EXPECTED_RELEASED` en `scripts/test-responsive.mjs`, y la fecha de revisión (`status.review`) y `sitemap.xml`.

## Publicación

El workflow `.github/workflows/pages.yml` valida y publica el contenido estático al hacer push a `main`.

En GitHub, configura **Settings → Pages → Build and deployment → Source: GitHub Actions**. Después, revisa **Actions → Deploy EcuApp website** para verificar el resultado de cada publicación.

## Desarrollo local

No se necesita un proceso de compilación. El sitio es HTML, CSS y JavaScript estático.

```bash
python -m http.server 8000
```

Abre http://localhost:8000.

Pruebas:

```bash
node scripts/validate-site.mjs
npm install --no-save playwright@1.52.0
node scripts/test-responsive.mjs
```

## Criterios de contenido

Las versiones describen el avance de ingeniería de cada producto. No deben interpretarse como disponibilidad comercial, certificación, uptime, SLA o resultados de producción. Solo se enlaza código fuente que ya es público.

© EcuApp. Todos los derechos reservados.
