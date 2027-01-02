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
3. Mostrar el producto funcionando dentro de la página antes que una captura enmarcada. Una demostración dice que lo es, usa datos de ejemplo y no promete lo que el producto no hace.
4. Diferenciar software disponible, servicios a medida y trabajo en desarrollo.

## Dirección visual <!-- visual direction -->

- Carácter: directo, tecnológico y cercano; evita el lenguaje corporativo genérico.
- Mundo: el negocio de barrio que vende, y el software que se ve antes de programarse.
- Momentos: las dos puertas de la primera vista; el recorrido de los productos de El Veci que se enciende; la ruta de Mnemosine de la idea al código; los productos que se pueden probar sin salir de la página.
- Firma: líneas con estaciones. Explican cómo se conectan los productos y cómo una idea llega a ser código.
- Dirección vigente: «dos puertas», evolución de la composición de dos rutas que aprobó el propietario. Decisión `docs/design/decisions/sitio-2027-01.md`.
- Composición: una página en el orden en que se compra: El Veci, software a medida, Mnemosine, skills, próximos productos, nosotros, preguntas y contacto.
- Jerarquía: cada bloque tiene una sola acción principal. El amarillo marca la acción sobre azul y la puerta de El Veci.
- Densidad: lectura amplia; líneas finas antes que tarjetas.
- Integración: ninguna imagen va en un recuadro puesto sobre la página. El fondo de la escena es el de su tarjeta, los bordes se funden con una máscara y los personajes van recortados.
- Evitar: antetítulos en mayúsculas sobre los títulos, tarjetas repetidas como estructura, jerga sin explicar y animación decorativa.

## Tokens <!-- tokens -->

- Token file: `assets/site.css`

La primera parte del archivo declara los tokens de color, forma, espacio, movimiento y letra, con su valor para el tema oscuro. `.on-navy` redefine los mismos tokens sobre azul marino: un componente se usa igual en las dos superficies. Ningún componente usa un color suelto, salvo las ilustraciones y las escenas de cada producto, que tienen sus propios colores.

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
| `.venta` | Venta de prueba de El Veci: productos, cobro, factura y resultado del día |
| `.vista` | Datos de un paso de Mnemosine, en lugar de una captura |
| `.variantes` | Elegir entre tres versiones de una pantalla, con botones de radio reales |
| `.proximo` | Productos en desarrollo. Cada uno es una escena: `.p-helios`, `.p-fitness`, `.p-sonido` y `.p-juego` |
| `.vista-mensaje` | El mensaje de contacto, tal como llegará |
| `.barra-compra` | Comprar o escribir desde el teléfono; se oculta en la primera vista y en el contacto |

Estados permitidos: Disponible, Acceso por solicitud y Uso interno. Los decide el propietario. El SRI se dibuja distinto porque es una entidad pública y no un producto.

Un precio se escribe siempre dentro de `data-precio="CÓDIGO"`: así se actualiza desde Hefesto.

## Contenido y voz <!-- content and voice -->

Frases cortas, con palabras del cliente. Primero qué recibe; después cómo se hace. Cada producto se explica en una línea. Los precios dicen si incluyen IVA. El español vive en `index.html`, que es lo que leen los buscadores; el inglés, en `assets/site.js`. No afirmar ventas, resultados, disponibilidad o certificaciones sin evidencia.

## Interacción y movimiento <!-- interaction and motion -->

- Engine: HTML, CSS and native JavaScript, with Canvas 2D for the point figures; no external animation engine.
- Canvas 2D: un lienzo solo dibuja mientras se ve y algo se mueve. El módulo y los datos se piden al acercarse. Lo que el cursor mueve también se mueve con un control o un botón, o es solo un adorno.
- Cambio de tema: `document.startViewTransition`; sin soporte, cambia al instante.
- Motion tokens: `--fast` 160 ms, `--base` 280 ms, `--slow` 520 ms y `--ease`.
- Narrative scale: tres momentos, los recorridos de productos, la ruta de Mnemosine y las escenas de los próximos productos. Lo demás solo responde a una acción.
- Reduced motion: las figuras aparecen formadas y quietas, y las demostraciones muestran el resultado sin recorrido.
- Focus, hover, pressed, feedback, undo and recovery: conservar foco visible, controles nativos y mensajes accesibles.
- Budgets: HTML < 70 KB, CSS < 60 KB, `site.js` < 30 KB, `vivo.js` < 18 KB, `figuras.js` < 20 KB, `figuras.bin` < 70 KB, cada imagen < 120 KB y cada vista de la persona de Fitness < 30 KB; los comprueba `validate-site.mjs`. Medir rendimiento en navegador; objetivo Core Web Vitals: LCP <= 2.5 s, INP <= 200 ms y CLS <= 0.1 en el percentil 75.

## Accesibilidad <!-- accessibility -->

Objetivo WCAG 2.2 AA. Usar HTML semántico, etiquetas visibles, teclado, foco visible, contraste suficiente, texto alternativo y reflujo con zoom. La auditoría de la portada debe confirmar estos criterios antes de cerrar el cambio.

## Comportamiento adaptable <!-- responsive behavior -->

- Browser support: Baseline widely available
- Navegación y contenido se reorganizan en móvil; el menú colapsa y las columnas pasan a una sola columna.
- Sin JavaScript se ocultan las demostraciones y queda el texto de cada producto.
- Las animaciones ligadas al desplazamiento están dentro de `@supports`; sin soporte, el contenido se ve quieto.
- No se ha probado en teléfonos físicos.

## Imágenes e iconografía <!-- imagery and iconography -->

- Helios: rostro de puntos en `assets/figuras.bin`, hecho con la malla MakeHuman HM08 (CC0).
- Fitness: la persona de la aplicación, hombre y mujer, en 3 momentos y 24 giros (`assets/productos/fitness/{h,m}-{0..2}-{00..23}.webp`). Cuerpo: MakeHuman (CC0) y Momentum Human Rig de Meta (Apache-2.0, modificado); rostro, pelo y ropa: recursos de MakeHuman (CC0). Cuando cambie el modelo de la aplicación se vuelven a tomar las 144 vistas y las versiones A y B de Mnemosine.
- Ninguna figura es la foto ni el cuerpo de una persona. Los valores que muestra Helios salen de una prueba real.
- Fierro Slug: `assets/productos/` tiene personajes, lugares y dron del propio juego.
- Mnemosine: los pasos Plan, Predicción y Modelo son HTML con los datos de un proyecto real (`.vista`); se leen a 360 px y se traducen. Las versiones A, B y C son las de una revisión real de Fitness, con la figura actual. `idea.webp` solo se usa sin JavaScript.
- El Veci: la tienda, los productos y la venta de prueba están dibujados en SVG, con datos de ejemplo, y así se dice.
- Iconos de línea propios, de 24 px.

## Registro de aprobación <!-- approval record -->

| Scope | Revision | Decision | Decided by | Date | Evidence |
|---|---|---|---|---|---|
| Base visual existente | `HEAD` | Baseline documented; not a new visual approval | Project implementation | 2027-01-01 | `assets/site.css`, `IDENTIDAD_ECUAPP.md` |
| Homepage first view | `two-routes` | Approved for local implementation; not published | Owner | 2027-01-01 | `docs/design/decisions/ecuapp-home.md` |
| Escenas de productos | `productos-vivos` | Aprobado: el propietario lo revisó en local, pidió tres cambios y ordenó publicarlo | Propietario | 2027-01-01 | `docs/design/decisions/sitio-vivo-2027-01.md` |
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
| 2027-01-01 | Las imágenes enmarcadas se cambian por escenas que funcionan dentro de la página. Fitness usa la figura actual de la aplicación; Fitness y Fierro Slug invitan a inversionistas y socios. Aprobado por el propietario. | SITIO-VIVO-2027-01 |
