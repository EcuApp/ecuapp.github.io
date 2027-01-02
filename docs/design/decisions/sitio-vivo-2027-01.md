# Decisión de diseño: productos vivos

Fecha: 2027-01-01 · Veredicto de la clasificación: HUMAN_DECIDES · Estado: APROBADO por el propietario, que ordenó publicarlo

## Decisión

Cada producto se dibuja y funciona dentro de la página, con el fondo de su propia sección. Ninguna captura va en un recuadro puesto encima.

| Producto | Qué hace la persona | Con qué se dibuja |
|---|---|---|
| El Veci | Vende, cobra y ve cambiar su inventario, su factura y su día | HTML, CSS y SVG |
| Mnemosine | Recorre seis pasos: los mismos puntos pasan de idea a plan, datos y pantallas; elige una versión | Canvas 2D y HTML con datos de un proyecto real |
| Helios | El rostro la sigue y una línea lo recorre; ve valores de una prueba real | Canvas 2D |
| Fitness | Mueve el tiempo, gira la figura y elige hombre o mujer | Canvas 2D con vistas del modelo 3D de la aplicación |
| Soundtrack | Cambia entre voz a texto, texto a voz y voz clonada | HTML y CSS |
| Fierro Slug | Elige un héroe; el lugar cambia por bloques, como en un videojuego | Arte del juego y Canvas 2D |

Además: el plano de la puerta de software a medida se convierte en un sistema, el tema se abre como un círculo desde su botón y el formulario muestra el mensaje antes de enviarlo.

## Clasificación

Datos en `docs/design/options/sitio-vivo-2027-01.json`.

| # | Opción | R | I | C | E | Puntaje | Filtros |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | `productos-vivos` | 1 | 2 | 0,9 | 4 | 0,45 | pasa |
| 2 | `marcos-mejores`: las mismas capturas en marcos de aparatos | 1 | 1 | 0,8 | 2 | 0,40 | pasa |
| 3 | `cine`: una escena 3D continua | 1 | 1 | 0,8 | 6 | 0,13 | pasa |

Las dos primeras empatan (1,13 veces). Se construyó la primera porque un marco sigue siendo un objeto puesto encima, que es lo que el propietario pidió corregir. Cambiaría la decisión que él prefiera una página más quieta. Para volver atrás: revertir el commit de este cambio.

- Psicología: estética clásica y expresiva (la base ordenada no cambia; lo expresivo queda dentro de cada demostración); efecto estética-usabilidad.
- Venta: la credibilidad web empieza por el diseño (quien evalúa a un desarrollador juzga su propio sitio); ver el producto en 3D ayuda a entenderlo antes de tenerlo.
- Verdad: la venta dice que es una demostración; la figura es de muestra; los valores de Helios son de una prueba real y se dice que el rostro es un modelo.

## Motor, presupuesto y respaldo

- Sin bibliotecas. `vivo.js` 14 KB, `figuras.js` 16 KB y `figuras.bin` 57 KB. Fitness pide 3 vistas al acercarse (unos 75 KB) y las demás solo al girarla o cambiar de persona. Las figuras no se piden hasta que la persona se acerca a Mnemosine o a los próximos productos.
- Un lienzo solo dibuja mientras se ve y algo se mueve.
- Movimiento reducido: figuras formadas y quietas. Sin JavaScript: se ocultan las demostraciones y queda el texto.
- Origen: el rostro de Helios sale de la malla MakeHuman HM08 (CC0) con `scripts/build-figuras.mjs`. La persona de Fitness se tomó del visor de la aplicación; licencias en `DESIGN.md`.

## Juez

Un agente independiente, que no construyó la página, la usó a 360 y 1280 px.

- Ronda 1, CAMBIOS: experiencia 2, intuitivo 3, aspecto 2, vida 2. En el teléfono no se veía el resultado de cobrar ni la figura de Fitness al mover el tiempo; cuatro pasos de Mnemosine seguían siendo capturas.
- Ronda 2, ACEPTADO: 3, 3, 3 y 3, sin bloqueos. Después se corrigieron sus dos observaciones: la línea que une las tablas y el pie de las tareas.

## Comprobado

- `validate-site.mjs` y las 24 pruebas de `test-responsive.mjs` pasan: venta de prueba, escenas, versiones, 17 anchos, contraste en los dos temas, inglés, teclado, movimiento reducido y sin JavaScript.
- `check_ui.py`: P0 0, P1 0, P2 1 (la altura de las preguntas frecuentes, ya existente), P3 2.
- Lighthouse en teléfono simulado, tres veces: rendimiento 93, 99 y 99; accesibilidad, buenas prácticas y SEO 100. LCP de 1,0 a 1,3 s, CLS 0.
- NOT_RUN: teléfonos físicos, Safari, Firefox y lectores de pantalla.

## Cómo medir

La página no usa analítica. Con Search Console y los mensajes que llegan por WhatsApp se compara el antes y el después; para el KPI exacto hace falta que el propietario apruebe una analítica sin cookies. Sin ella, prueba de cinco segundos y tarea con cinco dueños de negocio: «muéstrame cómo se hace una venta».

## Cambios pedidos por el propietario en su revisión

- Fitness usa la figura actual de la aplicación, con hombre y mujer, también en las versiones A y B de Mnemosine.
- Fitness y Fierro Slug tienen un botón «Quiero invertir o ser socio» que abre WhatsApp con el mensaje escrito. Dice solo lo confirmado: serán gratis y tendrán publicidad. No promete ganancias.
- El juez revisó la página antes de estos cambios; después se comprobaron con las pruebas y mirándolos a 360, 820 y 1280 px.
