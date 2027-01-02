/*
 * EcuApp: demostraciones que se pueden usar dentro de la página.
 * Nada de lo que ocurre aquí sale del navegador. Los textos fijos se traducen en site.js.
 */
const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
const root = document.documentElement;
const quieto = matchMedia('(prefers-reduced-motion: reduce)');
const esperar = ms => new Promise(listo => setTimeout(listo, quieto.matches ? 0 : ms));
const entre = (valor, minimo, maximo) => Math.min(maximo, Math.max(minimo, valor));

const AVISOS = {
  es: { vacio: 'Toca un producto para empezar.', agotado: 'Agotado', listo: 'Venta registrada y factura autorizada en la demostración.', elegida: 'Elegiste la versión', hoy: 'Hoy', meta: 'Con tu rutina', tipos: ['Requisito', 'Regla', 'Decisión', 'Riesgo', 'Tarea', 'Tu idea'] },
  en: { vacio: 'Tap a product to start.', agotado: 'Sold out', listo: 'Sale recorded and invoice authorized in the demonstration.', elegida: 'You chose version', hoy: 'Today', meta: 'With your routine', tipos: ['Requirement', 'Rule', 'Decision', 'Risk', 'Task', 'Your idea'] }
};
const aviso = clave => AVISOS[root.lang === 'en' ? 'en' : 'es'][clave];
const dinero = valor => `$${root.lang === 'en' ? valor.toFixed(2) : valor.toFixed(2).replace('.', ',')}`;
const alCambiarIdioma = hacer => document.addEventListener('ecuapp:idioma', hacer);

/* Una tarea que corre una sola vez, cuando su bloque se acerca a la pantalla. */
function alAcercarse(nodo, margen, hacer) {
  const ojo = new IntersectionObserver(([entrada]) => { if (entrada.isIntersecting) { ojo.disconnect(); hacer(); } }, { rootMargin: margen });
  ojo.observe(nodo);
}

/* ---------- Venta de prueba de El Veci ---------- */
function venta() {
  const MARGEN = .298;
  const productos = new Map($$('[data-producto]').map(boton => [boton.dataset.producto, { boton, valor: Number(boton.dataset.valor), quedan: Number(boton.dataset.quedan) }]));
  const lineas = new Map([['aceite', 1], ['arroz', 1]]);
  const dia = { vendido: 248.5, ganancia: 74.2 };
  const ticket = $('#ticket'), cobrar = $('#cobrar'), tramite = $('#tramite');
  const estado = document.body.appendChild(Object.assign(document.createElement('p'), { className: 'sr-only' }));
  estado.setAttribute('role', 'status');
  let ocupada = false;

  const total = () => [...lineas].reduce((suma, [clave, cantidad]) => suma + productos.get(clave).valor * cantidad, 0);
  function pintar(nueva) {
    ticket.replaceChildren(...(lineas.size ? [...lineas].map(([clave, cantidad]) => {
      const { boton, valor } = productos.get(clave), linea = document.createElement('li'), nombre = document.createElement('span'), monto = document.createElement('b');
      nombre.textContent = `${cantidad} × ${$('b', boton).textContent}`;
      monto.textContent = dinero(valor * cantidad);
      linea.append(nombre, monto);
      if (clave === nueva) linea.className = 'es-nueva';
      return linea;
    }) : [Object.assign(document.createElement('li'), { className: 'ticket-vacio', textContent: aviso('vacio') })]));
    $('#ticket-total').textContent = dinero(total());
    productos.forEach(({ boton, valor, quedan }, clave) => {
      const libres = quedan - (lineas.get(clave) ?? 0), caja = $('.venta-quedan', boton);
      $('.venta-valor', boton).textContent = dinero(valor);
      $('i', caja).textContent = libres;
      caja.classList.toggle('es-poco', libres < 5);
      boton.setAttribute('aria-disabled', String(!libres));
      if (!libres) $('i', caja).textContent = `0 · ${aviso('agotado')}`;
    });
    $('#dia-vendido').textContent = dinero(dia.vendido);
    $('#dia-ganancia').textContent = dinero(dia.ganancia);
  }
  const sacudir = nodo => nodo.animate?.([{ translate: '0' }, { translate: '-5px' }, { translate: '5px' }, { translate: '0' }], { duration: quieto.matches ? 0 : 260 });

  function volar(boton) {
    const dibujo = $('svg', boton), destino = ticket.lastElementChild?.getBoundingClientRect();
    if (quieto.matches || !destino) return;
    const desde = dibujo.getBoundingClientRect(), copia = dibujo.cloneNode(true);
    Object.assign(copia.style, { position: 'fixed', zIndex: 45, left: `${desde.left}px`, top: `${desde.top}px`, width: `${desde.width}px`, height: `${desde.height}px`, pointerEvents: 'none' });
    document.body.append(copia);
    const x = destino.left - desde.left, y = destino.top - desde.top;
    copia.animate([{ transform: 'none' }, { transform: `translate(${x * .5}px, ${Math.min(0, y) - 56}px) scale(.9)`, offset: .45 }, { transform: `translate(${x}px, ${y}px) scale(.3)`, opacity: .2 }], { duration: 460, easing: 'cubic-bezier(.3, 0, .3, 1)' }).finished.finally(() => copia.remove());
  }
  productos.forEach((producto, clave) => producto.boton.addEventListener('click', () => {
    if (ocupada) return;
    if (producto.quedan - (lineas.get(clave) ?? 0) < 1) return sacudir(producto.boton);
    tramite.className = 'tramite';
    lineas.set(clave, (lineas.get(clave) ?? 0) + 1);
    pintar(clave);
    volar(producto.boton);
  }));

  async function contar(hasta) {
    const desde = { ...dia }, inicio = performance.now(), dura = quieto.matches ? 1 : 800;
    await new Promise(listo => {
      const cuadro = ahora => {
        const t = Math.min(1, (ahora - inicio) / dura), avance = 1 - (1 - t) ** 3;
        for (const clave of ['vendido', 'ganancia']) { dia[clave] = desde[clave] + (hasta[clave] - desde[clave]) * avance; $(`#dia-${clave}`).textContent = dinero(dia[clave]); }
        if (t < 1) requestAnimationFrame(cuadro); else listo();
      };
      requestAnimationFrame(cuadro);
    });
  }
  cobrar.addEventListener('click', async () => {
    if (ocupada) return;
    if (!lineas.size) { estado.textContent = aviso('vacio'); return sacudir(ticket); }
    ocupada = true;
    const monto = total();
    lineas.forEach((cantidad, clave) => { productos.get(clave).quedan -= cantidad; });
    ticket.parentElement.classList.add('es-cobrada');
    tramite.scrollIntoView({ block: 'nearest', behavior: quieto.matches ? 'instant' : 'smooth' });
    const hasta = { vendido: dia.vendido + monto, ganancia: dia.ganancia + monto * MARGEN };
    $('#dia-barra').style.setProperty('--v', hasta.vendido);
    $('.venta-dia').classList.add('es-viva');
    const cuenta = contar(hasta);
    tramite.className = 'tramite';
    for (let paso = 1; paso <= 4; paso++) { await esperar(paso === 1 ? 150 : 480); tramite.classList.add(`paso-${paso}`); }
    await cuenta;
    estado.textContent = aviso('listo');
    await esperar(300);
    lineas.clear();
    ticket.parentElement.classList.remove('es-cobrada');
    $('.venta-dia').classList.remove('es-viva');
    pintar();
    ocupada = false;
  });
  alCambiarIdioma(() => pintar());
  pintar();
}

/* ---------- Variantes de pantalla en Mnemosine ---------- */
function variantes() {
  const grupo = $('.variantes'), estado = $('.variantes-estado');
  const decir = () => { const elegida = $('input:checked', grupo); estado.textContent = elegida ? `${aviso('elegida')} ${elegida.value}.` : ''; };
  grupo.addEventListener('change', decir);
  alCambiarIdioma(decir);
}

/* ---------- Soundtrack ---------- */
function voz() {
  const escena = $('.voz');
  /* La silueta imita una frase hablada: sílabas con pausas. */
  $$('.onda', escena).forEach(onda => onda.replaceChildren(...Array.from({ length: 44 }, (_, i) => {
    const barra = document.createElement('i'), alto = (.16 + .84 * Math.abs(Math.sin(i * .62) * Math.cos(i * .21 + .6))) * (i % 11 > 8 ? .22 : 1);
    barra.style.setProperty('--h', alto.toFixed(2)); barra.style.setProperty('--i', i);
    return barra;
  })));
  const botones = $$('.voz-botones button');
  const usar = modo => {
    botones.forEach(boton => boton.setAttribute('aria-pressed', String(boton.dataset.voz === modo)));
    escena.dataset.voz = modo;
    escena.classList.remove('es-viva');
    void escena.offsetWidth;
    escena.classList.add('es-viva');
  };
  botones.forEach(boton => boton.addEventListener('click', () => usar(boton.dataset.voz)));
  alAcercarse(escena, '-20% 0px', () => usar('forcis'));
}

/* ---------- Héroes de Fierro Slug ---------- */
function heroes() {
  const fondo = $('#lugar'), pixeles = $('#pixeles');
  /* El escenario nuevo aparece por bloques, como en un videojuego. */
  function cambiarLugar(nueva, sigue) {
    if (quieto.matches) { fondo.src = nueva.src; return Promise.resolve(); }
    const LADO = 28, ancho = pixeles.width = pixeles.clientWidth, alto = pixeles.height = pixeles.clientHeight;
    const escala = Math.max(ancho / nueva.naturalWidth, alto / nueva.naturalHeight), [px, py] = getComputedStyle(fondo).objectPosition.split(' ').map(valor => parseFloat(valor) / 100);
    const lleno = new OffscreenCanvas(ancho, alto);
    lleno.getContext('2d').drawImage(nueva, (ancho - nueva.naturalWidth * escala) * px, (alto - nueva.naturalHeight * escala) * py, nueva.naturalWidth * escala, nueva.naturalHeight * escala);
    const columnas = Math.ceil(ancho / LADO), filas = Math.ceil(alto / LADO), ctx = pixeles.getContext('2d');
    const bloques = Array.from({ length: columnas * filas }, (_, i) => [i % columnas, Math.floor(i / columnas)]).map(([x, y]) => [x, y, x / columnas * .7 + Math.random() * .5]).sort((a, b) => a[2] - b[2]);
    return new Promise(listo => {
      const inicio = performance.now(); let hechos = 0;
      const cuadro = ahora => {
        if (!sigue()) return listo();
        const hasta = Math.min(bloques.length, Math.ceil((ahora - inicio) / 620 * bloques.length));
        for (; hechos < hasta; hechos++) { const [x, y] = bloques[hechos]; ctx.drawImage(lleno, x * LADO, y * LADO, LADO, LADO, x * LADO, y * LADO, LADO, LADO); }
        if (hechos < bloques.length) return requestAnimationFrame(cuadro);
        fondo.src = nueva.src;
        fondo.decode().catch(() => {}).then(() => { if (sigue()) ctx.clearRect(0, 0, ancho, alto); listo(); });
      };
      requestAnimationFrame(cuadro);
    });
  }
  const imagen = $('#heroe'), botones = $$('[data-heroe]');
  let pedido = 0;
  botones.forEach(boton => boton.addEventListener('click', async () => {
    if (boton.getAttribute('aria-pressed') === 'true') return;
    const turno = ++pedido, nueva = new Image(), lugar = new Image();
    botones.forEach(otro => otro.setAttribute('aria-pressed', String(otro === boton)));
    nueva.src = `/assets/productos/fierro-${boton.dataset.heroe}.webp`;
    lugar.src = `/assets/productos/fierro-${boton.dataset.lugar}.webp`;
    try { await Promise.all([nueva.decode(), lugar.decode()]); } catch { return; }
    if (turno !== pedido) return;
    cambiarLugar(lugar, () => turno === pedido);
    const dura = quieto.matches ? 0 : 200;
    await imagen.animate([{ transform: 'none', opacity: 1 }, { transform: 'translateX(-16%) scale(.94)', opacity: 0 }], { duration: dura, easing: 'ease-in' }).finished;
    if (turno !== pedido) return;
    imagen.src = nueva.src; imagen.width = nueva.naturalWidth; imagen.height = nueva.naturalHeight;
    imagen.animate([{ transform: 'translateX(-22%) scale(.94)', opacity: 0 }, { transform: 'translateX(2%)', opacity: 1, offset: .7 }, { transform: 'none' }], { duration: dura * 2.2, easing: 'cubic-bezier(.2, .7, .2, 1)' });
  }));
}

/* ---------- Figuras de puntos ---------- */
function figuras() {
  const motor = () => import('/assets/figuras.js');
  const conFallo = hacer => () => hacer().catch(() => { /* Sin la figura, el texto y los datos siguen ahí. */ });

  alAcercarse($('#mnemosine'), '300px 0px', conFallo(async () => {
    const ruta = $('#ruta'), { memoria } = await motor();
    const grafo = memoria($('#lienzo-memoria'), tipo => aviso('tipos')[tipo]);
    if (ruta.dataset.paso !== '0') grafo.ir(Number(ruta.dataset.paso));
    ruta.addEventListener('paso', ({ detail }) => grafo.ir(detail));
  }));

  const escenaHelios = $('.p-helios');
  alAcercarse(escenaHelios, '200px 0px', conFallo(async () => {
    const { rostro } = await motor(), cara = await rostro($('#lienzo-helios'));
    escenaHelios.classList.add('es-viva');
    escenaHelios.addEventListener('pointermove', evento => {
      const caja = $('#lienzo-helios').getBoundingClientRect();
      cara.girar(entre((evento.clientX - caja.left - caja.width / 2) / innerWidth * 1.5, -.75, .75), entre((evento.clientY - caja.top - caja.height / 2) / innerHeight * .7, -.3, .3));
    });
    escenaHelios.addEventListener('pointerenter', () => cara.barrer());
    escenaHelios.addEventListener('pointerdown', () => cara.barrer());
    escenaHelios.addEventListener('pointerleave', () => cara.girar(0));
  }));

  const lienzo = $('#lienzo-fitness'), tiempo = $('#fit-tiempo');
  alAcercarse(lienzo, '200px 0px', conFallo(async () => {
    const { persona } = await motor(), figura = await persona(lienzo);
    const mover = () => {
      figura.formar(tiempo.value / 100);
      tiempo.style.setProperty('--v', `${tiempo.value}%`);
      tiempo.setAttribute('aria-valuetext', tiempo.value < 50 ? aviso('hoy') : aviso('meta'));
    };
    tiempo.addEventListener('input', mover);
    alCambiarIdioma(mover);
    mover();
    $('#fit-girar').addEventListener('click', () => figura.girar(6));
    const sexos = $$('[data-sexo]');
    let pedido = 0;
    sexos.forEach(boton => boton.addEventListener('click', async () => {
      const turno = ++pedido;
      sexos.forEach(otro => otro.setAttribute('aria-pressed', String(otro === boton)));
      if (turno === pedido) await figura.vestir(boton.dataset.sexo === 'm');
    }));
    let antes = null;
    lienzo.addEventListener('pointerenter', () => figura.preparar());
    lienzo.addEventListener('pointerdown', evento => { antes = evento.clientX; lienzo.setPointerCapture(evento.pointerId); });
    lienzo.addEventListener('pointermove', evento => { if (antes === null) return; figura.arrastrar((evento.clientX - antes) / 18); antes = evento.clientX; });
    for (const fin of ['pointerup', 'pointercancel']) lienzo.addEventListener(fin, () => { if (antes !== null) { antes = null; figura.soltar(); } });
  }));
}

/* ---------- Profundidad: las capas de una escena siguen al cursor ---------- */
function profundidad() {
  if (quieto.matches || !matchMedia('(hover: hover)').matches) return;
  $$('.door, .p-juego').forEach(escena => {
    escena.addEventListener('pointermove', evento => {
      const caja = escena.getBoundingClientRect();
      escena.style.setProperty('--px', ((evento.clientX - caja.left) / caja.width * 2 - 1).toFixed(3));
      escena.style.setProperty('--py', ((evento.clientY - caja.top) / caja.height * 2 - 1).toFixed(3));
    }, { passive: true });
    escena.addEventListener('pointerleave', () => { escena.style.setProperty('--px', 0); escena.style.setProperty('--py', 0); });
  });
}

[venta, variantes, voz, heroes, figuras, profundidad].forEach(empezar => empezar());
