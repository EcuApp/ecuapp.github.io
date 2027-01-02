# Sistema de diseño de EcuApp

## Producto y audiencia <!-- product and audience -->

- Producto y dominio: sitio institucional de EcuApp, software empresarial y desarrollo de software con inteligencia artificial.
- Usuarios principales: dueños de negocios que buscan software de gestión; responsables técnicos que necesitan software a medida o integrar agentes de IA.
- Tareas principales: entender la oferta, elegir entre un producto existente y un proyecto a medida, y contactar a EcuApp.
- Superficies y modo: portada (Persuade), catálogo de productos (Experience), contenido técnico (Read), contacto (Persuade).
- Dispositivos y entrada: móvil, tablet y escritorio; teclado, mouse y pantalla táctil.
- Activos y restricciones: emblema de EcuApp en `assets/ecuapp-logo.png`; la identidad de marca está en `IDENTIDAD_ECUAPP.md`.
- Confianza y seguridad: describir cada producto y su disponibilidad con precisión; no inventar precios, métricas, clientes ni promesas. Los precios de El Veci se copian de https://ecuapp.net/veci/.

## Principios de diseño <!-- design principles -->

1. Explicar primero qué se puede contratar y cómo empezar; evita obligar a recorrer la página para entender la oferta.
2. Mostrar Mnemosine como la tecnología que planifica, predice, modela y diseña antes del código.
3. Usar capturas reales de los productos como evidencia; no presentar conceptos o interfaces ficticias como productos disponibles.
4. Diferenciar software disponible, servicios a medida y trabajo en desarrollo.

## Dirección visual <!-- visual direction -->

- Carácter: directo, tecnológico y cercano; evita el lenguaje corporativo genérico.
- Mundo: el negocio de barrio que vende, y el software que se ve antes de programarse.
- Momentos: las dos puertas de la primera vista; el recorrido de los productos de El Veci que se enciende; la ruta de Mnemosine de la idea al código.
- Firma: líneas con estaciones. Explican cómo se conectan los productos y cómo una idea llega a ser código.
- Dirección vigente: «dos puertas», evolución de la composición de dos rutas que aprobó el propietario. Decisión `docs/design/decisions/sitio-2027-01.md`.
- Composición: una página en el orden en que se compra: El Veci, software a medida, Mnemosine, skills, próximos productos, nosotros, preguntas y contacto.
- Jerarquía: cada bloque tiene una sola acción principal. El amarillo marca la acción sobre azul y la puerta de El Veci.
- Densidad: lectura amplia; líneas finas antes que tarjetas.
- Evitar: antetítulos en mayúsculas sobre los títulos, tarjetas repetidas como estructura, jerga sin explicar y animación decorativa.

## Tokens <!-- tokens -->

- Token file: `assets/site.css`

La primera parte del archivo declara los tokens de color, forma, espacio, movimiento y letra, con su valor para el tema oscuro. `.on-navy` redefine los mismos tokens sobre azul marino: un componente se usa igual en las dos superficies. Ningún componente usa un color suelto, salvo la ilustración de la tienda.

Marca: marfil `#f7f4ea`, tinta `#142033`, azul marino `#07172e`, petróleo `#3f6476`, amarillo `#ffeb00` y terracota `#a94e16` para enlaces y recorridos.

## Tipografía <!-- typography -->

Manrope para títulos y precios, DM Sans para texto. Las dos se sirven desde `assets/fonts/` con licencia OFL; no se pide ninguna fuente a terceros. Los comandos usan la letra monoespaciada del sistema. El texto de lectura mide 16 px, el secundario 15 px y las notas 14 px. El título principal llega a 44 px y los de sección a 32 px: son los tamaños que pidió el propietario.

## Maquetación y densidad <!-- layout and density -->

Contenedor de hasta 1220 px y CSS Grid. Cortes: 1140 px (menú plegado y puertas apiladas por dentro), 860 px (una columna), 640 px (teléfono, con barra de compra fija) y 340 px. A 360 × 640 caben el titular y la puerta de El Veci con su botón; desde 641 px caben los dos botones.

## Componentes <!-- components -->

| Componente | Uso |
|---|---|
| `.door` | Las dos ofertas de la primera vista. No se agregan más |
| `.plan` | Planes con precio. El recomendado usa el botón sólido |
| `.rail` | Productos conectados, con `.estado` para su disponibilidad |
| `.skill` | Una skill con su comando. La lista crece al copiar un `<li>`, sin tocar el CSS |
| `.ruta` | Pestañas con teclado; sin JavaScript se ven todos los paneles |
| `.proximo` | Productos en desarrollo |
| `.barra-compra` | Comprar o escribir desde el teléfono; se oculta en la primera vista y en el contacto |

Estados permitidos: Disponible, Acceso por solicitud y Uso interno. Los decide el propietario. El SRI se dibuja distinto porque es una entidad pública y no un producto.

Un precio se escribe siempre dentro de `data-precio="CÓDIGO"`: así se actualiza desde Hefesto.

## Contenido y voz <!-- content and voice -->

Frases cortas, con palabras del cliente. Primero qué recibe; después cómo se hace. Cada producto se explica en una línea. Los precios dicen si incluyen IVA. El español vive en `index.html`, que es lo que leen los buscadores; el inglés, en `assets/site.js`. No afirmar ventas, resultados, disponibilidad o certificaciones sin evidencia.

## Interacción y movimiento <!-- interaction and motion -->

- Engine: HTML, CSS and native JavaScript; no external animation engine.
- Motion tokens: `--fast` 160 ms, `--base` 280 ms, `--slow` 520 ms y `--ease`.
- Narrative scale: dos momentos, los recorridos de productos y la ruta de Mnemosine. Lo demás solo responde a una acción.
- Reduced motion: la página mantiene todo su contenido y funcionalidad con `prefers-reduced-motion`.
- Focus, hover, pressed, feedback, undo and recovery: conservar foco visible, controles nativos y mensajes accesibles.
- Budgets: medir rendimiento en navegador; objetivo Core Web Vitals: LCP <= 2.5 s, INP <= 200 ms y CLS <= 0.1 en el percentil 75.

## Accesibilidad <!-- accessibility -->

Objetivo WCAG 2.2 AA. Usar HTML semántico, etiquetas visibles, teclado, foco visible, contraste suficiente, texto alternativo y reflujo con zoom. La auditoría de la portada debe confirmar estos criterios antes de cerrar el cambio.

## Comportamiento adaptable <!-- responsive behavior -->

- Browser support: Baseline widely available
- Navegación y contenido se reorganizan en móvil; el menú colapsa y las columnas pasan a una sola columna.
- Las animaciones ligadas al desplazamiento están dentro de `@supports`; sin soporte, el contenido se ve quieto.
- No se ha probado en teléfonos físicos.

## Imágenes e iconografía <!-- imagery and iconography -->

`assets/proximos/` tiene pantallas reales de Helios y Fitness, sin rostros, correos ni identificadores. `assets/fierro-slug/` tiene el arte y una partida real del juego. `assets/mnemosine-vistas/diseno.webp` es la revisión de variantes de Fitness. El resto de `assets/mnemosine-vistas/` tiene recortes legibles de capturas reales de Mnemosine, sin datos de cuentas ni direcciones de repositorios. `assets/veci/` viene de la página pública de El Veci; su panel muestra datos de ejemplo y así se dice. Helios, Soundtrack y Fitness usan dibujos en SVG, no capturas, porque todavía no se pueden usar. Iconos de línea propios, de 24 px.

## Registro de aprobación <!-- approval record -->

| Scope | Revision | Decision | Decided by | Date | Evidence |
|---|---|---|---|---|---|
| Base visual existente | `HEAD` | Baseline documented; not a new visual approval | Project implementation | 2027-01-01 | `assets/site.css`, `IDENTIDAD_ECUAPP.md` |
| Homepage first view | `two-routes` | Approved for local implementation; not published | Owner | 2027-01-01 | `docs/design/decisions/ecuapp-home.md` |
| Sitio completo | `dos-puertas` | Revisado por el propietario, que autorizó publicarlo | Propietario | 2027-01-01 | `docs/design/decisions/sitio-2027-01.md` |

- Decision records: `docs/design/decisions/`
- Briefs in progress: `docs/design/briefs/`

## Historial <!-- change history -->

| Date | Change | Decision ID |
|---|---|---|
| 2027-01-01 | Se documenta la base visual existente; la nueva composición de portada sigue pendiente. | HOME-2027-01 |
| 2027-01-01 | Se registra la aprobación del propietario y la implementación local de la portada de dos rutas; no autoriza publicación. | HOME-2027-01 |
| 2027-01-01 | La portada de escritorio alinea su contenido al inicio para mostrar también el método Mnemosine sin desplazamiento. | HOME-2027-01 |
| 2027-01-01 | Se rehace el sitio completo sobre la composición de dos rutas: planes con precio, recorridos de productos, fuentes propias y nuevos tokens. | SITIO-2027-01 |
