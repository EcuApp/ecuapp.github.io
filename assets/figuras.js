/*
 * Figuras en un lienzo 2D: la memoria de Mnemosine y el rostro de Helios, hechos de puntos, y la persona de Fitness.
 * site.js carga este módulo cuando una de ellas está por entrar en la pantalla.
 * Un lienzo solo dibuja mientras se ve y algo se mueve; después se queda quieto y no gasta batería.
 */
const quieto = matchMedia('(prefers-reduced-motion: reduce)');
const TAU = Math.PI * 2;
const entre = (valor, minimo, maximo) => Math.min(maximo, Math.max(minimo, valor));
const suave = t => 1 - (1 - t) ** 3;
const mezclar = (a, b, t) => a.map((v, k) => v + (b[k] - v) * t);
const color = ([r, g, b], alfa = 1) => `rgb(${r | 0} ${g | 0} ${b | 0} / ${alfa.toFixed(2)})`;
/* Azar repetible: la figura se arma igual en cada visita. */
const azar = semilla => () => { semilla = (semilla * 16807) % 2147483647; return semilla / 2147483647; };

class Lienzo {
  constructor(canvas, pintar) {
    Object.assign(this, { canvas, pintar, ctx: canvas.getContext('2d'), visible: false, cuadro: 0, antes: 0 });
    new ResizeObserver(() => this.medir()).observe(canvas);
    new IntersectionObserver(([entrada]) => { this.visible = entrada.isIntersecting; if (this.visible) this.mover(); }).observe(canvas);
    this.medir();
  }
  medir() {
    const { clientWidth, clientHeight } = this.canvas, densidad = Math.min(2, devicePixelRatio || 1);
    this.ancho = clientWidth; this.alto = clientHeight;
    this.canvas.width = Math.round(clientWidth * densidad); this.canvas.height = Math.round(clientHeight * densidad);
    this.ctx.setTransform(densidad, 0, 0, densidad, 0, 0);
    this.mover();
  }
  mover() {
    if (this.cuadro || !this.visible || !this.ancho) return;
    this.cuadro = requestAnimationFrame(ahora => {
      const paso = this.antes ? Math.min(120, ahora - this.antes) : 16;
      this.cuadro = 0;
      this.ctx.clearRect(0, 0, this.ancho, this.alto);
      const sigue = this.pintar(this.ctx, this.ancho, this.alto, quieto.matches ? 9999 : paso);
      this.antes = sigue ? ahora : 0;
      if (sigue) this.mover();
    });
  }
}

/* ---------- Rostro de Helios: lo genera scripts/build-figuras.mjs ---------- */
async function leerRostro() {
  const respuesta = await fetch('/assets/figuras.bin');
  if (!respuesta.ok) throw new Error(respuesta.status);
  const datos = await respuesta.arrayBuffer(), [total] = new Uint16Array(datos, 0, 1);
  let lugar = 2;
  const tomar = (Tipo, cantidad) => new Tipo(datos.slice(lugar, lugar += cantidad * Tipo.BYTES_PER_ELEMENT));
  return { total, puntos: tomar(Int16Array, total * 3), normales: tomar(Int8Array, total * 3), partes: tomar(Uint8Array, total) };
}

/* Los colores se calculan una vez: una lista por tono y por nivel de luz. */
const NIVELES = 8;
const paleta = (oscuro, claro) => Array.from({ length: NIVELES }, (_, n) => color(mezclar(oscuro, claro, n / (NIVELES - 1)), .3 + .7 * n / (NIVELES - 1)));

function figura3D(canvas, { total, puntos, normales, partes }, { escala, centro = .5, pintura }) {
  const rnd = azar(7), nube = Float32Array.from({ length: total * 3 }, () => (rnd() - .5) * 2.6);
  const estado = { giro: 0, giroA: 0, alza: 0, alzaA: 0, llegada: 0, linea: -1 };
  const vista = new Float32Array(total * 7);
  let fondo = new Float32Array(0);
  const lienzo = new Lienzo(canvas, (ctx, ancho, alto, paso) => {
    const acercar = (clave, ritmo) => {
      const falta = estado[`${clave}A`] - estado[clave];
      if (Math.abs(falta) < .002) { estado[clave] = estado[`${clave}A`]; return false; }
      estado[clave] += falta * (1 - Math.exp(-paso / ritmo));
      return true;
    };
    let sigue = [acercar('giro', 190), acercar('alza', 190)].some(Boolean);
    if (estado.llegada < 1) { estado.llegada = Math.min(1, estado.llegada + paso / 1300); sigue = true; }
    if (estado.linea >= 0) { estado.linea += paso / 2400; if (estado.linea > 1) estado.linea = -1; else sigue = true; }
    const cg = Math.cos(estado.giro), sg = Math.sin(estado.giro), ca = Math.cos(estado.alza), sa = Math.sin(estado.alza);
    const radio = Math.min(alto * escala, ancho * .5 * escala * 2.1), cx = ancho / 2, cy = alto * centro, grano = entre(radio / 190, .8, 1.9);
    const altura = estado.linea < 0 ? 9 : 1.1 - estado.linea * 2.2;
    /* Primero la profundidad, por celdas: un punto tapado por otro más cercano no se dibuja. */
    const CELDA = 7, columnas = Math.ceil(ancho / CELDA) + 1, listos = estado.llegada === 1;
    if (fondo.length !== columnas * (Math.ceil(alto / CELDA) + 1)) fondo = new Float32Array(columnas * (Math.ceil(alto / CELDA) + 1));
    fondo.fill(-9);
    for (let i = 0; i < total; i++) {
      const j = i * 3;
      let x = puntos[j] / 24000, y = puntos[j + 1] / 24000, z = puntos[j + 2] / 24000;
      if (estado.llegada < 1) {
        const falta = 1 - suave(entre((estado.llegada - (1 - y) * .25) / .5, 0, 1));
        x += nube[j] * falta; y += nube[j + 1] * falta; z += nube[j + 2] * falta;
      }
      const nx0 = normales[j] / 127, ny0 = normales[j + 1] / 127, nz0 = normales[j + 2] / 127;
      const nz1 = -nx0 * sg + nz0 * cg, nx = nx0 * cg + nz0 * sg, nz = ny0 * sa + nz1 * ca;
      const k = i * 7;
      vista[k + 6] = 0;
      if (nz < -.12 && listos) continue;
      const z1 = -x * sg + z * cg, px = x * cg + z * sg, py = y * ca - z1 * sa, pz = y * sa + z1 * ca;
      const cerca = 4 / (4 - pz);
      vista[k] = cx + px * radio * cerca; vista[k + 1] = cy - py * radio * cerca; vista[k + 2] = pz; vista[k + 3] = nx; vista[k + 4] = ny0 * ca - nz1 * sa; vista[k + 5] = Math.max(0, nz); vista[k + 6] = cerca;
      const celda = Math.floor(vista[k + 1] / CELDA) * columnas + Math.floor(vista[k] / CELDA);
      if (celda >= 0 && celda < fondo.length && pz > fondo[celda]) fondo[celda] = pz;
    }
    for (let i = 0; i < total; i++) {
      const k = i * 7, cerca = vista[k + 6], x = vista[k], y = vista[k + 1];
      if (!cerca) continue;
      const atras = fondo[Math.floor(y / CELDA) * columnas + Math.floor(x / CELDA)];
      if (listos && atras - vista[k + 2] > .13) continue;
      const original = puntos[i * 3 + 1] / 24000;
      const { tinta, tamano } = pintura(vista[k + 3], vista[k + 4], vista[k + 5], partes[i], original, Math.abs(original - altura) < .035);
      const lado = tamano * grano * cerca;
      ctx.fillStyle = tinta;
      ctx.fillRect(x - lado / 2, y - lado / 2, lado, lado);
    }
    return sigue;
  });
  return {
    girar(giro, alza = 0) { estado.giroA = giro; estado.alzaA = alza; lienzo.mover(); },
    barrer() { if (!quieto.matches && estado.linea < 0) { estado.linea = 0; lienzo.mover(); } }
  };
}

export async function rostro(canvas) {
  const datos = await leerRostro();
  const base = paleta([24, 84, 112], [214, 246, 255]), rasgo = paleta([150, 226, 245], [255, 255, 255]);
  const figura = figura3D(canvas, datos, {
    escala: .56, centro: .56,
    pintura(nx, ny, nz, parte, y, linea) {
      /* Luz desde arriba a la izquierda y un filo de luz a la derecha: el tamaño de cada punto dibuja la sombra. */
      const frente = Math.max(0, nx * -.56 + ny * .5 + nz * .66), filo = Math.max(0, nx) * (1 - nz) ** 1.5;
      const luz = entre(frente ** 1.6 * .9 + .1 * nz + filo * .6, 0, 1) * (parte === 2 ? .5 : 1) * entre((y + 1.02) * 1.9, .06, 1), nivel = Math.round(luz * (NIVELES - 1));
      if (linea) return { tinta: '#ffeb00', tamano: 1 + luz * 2 };
      return { tinta: (parte === 3 ? rasgo : base)[nivel], tamano: .55 + luz * 2.1 };
    }
  });
  figura.barrer();
  return figura;
}

/* ---------- Persona de Fitness: la misma figura de la aplicación, tomada en 24 giros y 3 momentos ---------- */
const GIROS = 24, MOMENTOS = 3;
export async function persona(canvas) {
  const cuadros = new Map(), nombre = (sexo, momento, giro) => `${sexo}-${momento}-${String(((giro % GIROS) + GIROS) % GIROS).padStart(2, '0')}`;
  const pedir = clave => {
    if (!cuadros.has(clave)) cuadros.set(clave, (async () => {
      const imagen = new Image();
      imagen.src = `/assets/productos/fitness/${clave}.webp`;
      try { await imagen.decode(); cuadros.set(clave, imagen); } catch { cuadros.delete(clave); }
    })());
    return cuadros.get(clave);
  };
  const momentos = (sexo, giro) => Promise.all(Array.from({ length: MOMENTOS }, (_, m) => pedir(nombre(sexo, m, giro))));
  const estado = { giro: 21, giroA: 21, forma: 0, formaA: 0, mujer: 0, mujerA: 0, llegada: 0 };
  const sexoA = () => estado.mujerA ? 'm' : 'h';
  const vuelta = () => Promise.all(Array.from({ length: GIROS }, (_, g) => pedir(nombre(sexoA(), Math.round(estado.formaA), g))));
  await momentos('h', estado.giro);
  let ultimo = null;
  const lienzo = new Lienzo(canvas, (ctx, ancho, alto, paso) => {
    let sigue = false;
    for (const [clave, ritmo] of [['giro', 200], ['forma', 130], ['mujer', 150]]) {
      const falta = estado[`${clave}A`] - estado[clave];
      if (Math.abs(falta) < .01) estado[clave] = estado[`${clave}A`];
      else { estado[clave] += falta * (1 - Math.exp(-paso / ritmo)); sigue = true; }
    }
    if (estado.llegada < 1) { estado.llegada = Math.min(1, estado.llegada + paso / 1100); sigue = true; }
    /* Entre dos imágenes se suma una parte de cada una: así el cambio es continuo. */
    const partes = [], mitades = (valor, maximo) => { const a = Math.floor(valor), t = valor - a; return t < .001 ? [[a, 1]] : [[a, 1 - t], [Math.min(a + 1, maximo), t]]; };
    for (const [sexo, s] of [['h', 1 - estado.mujer], ['m', estado.mujer]]) if (s > .001)
      for (const [momento, m] of mitades(estado.forma, MOMENTOS - 1)) for (const [giro, g] of mitades(estado.giro, Infinity)) {
        const imagen = cuadros.get(nombre(sexo, momento, giro));
        if (imagen instanceof Image) partes.push([imagen, s * m * g]);
      }
    const suma = partes.reduce((total, [, peso]) => total + peso, 0);
    if (partes.length) ultimo = partes.reduce((a, b) => b[1] > a[1] ? b : a)[0];
    else if (ultimo) partes.push([ultimo, 1]);
    const largo = alto, lado = largo * 602 / 860, corte = alto * (1 - suave(estado.llegada));
    ctx.save();
    if (corte > 0) { ctx.beginPath(); ctx.rect(0, corte, ancho, alto); ctx.clip(); }
    ctx.globalCompositeOperation = 'lighter';
    for (const [imagen, peso] of partes) { ctx.globalAlpha = peso / (suma || 1); ctx.drawImage(imagen, (ancho - lado) / 2, 0, lado, largo); }
    ctx.restore();
    if (corte > 0) { ctx.fillStyle = `rgb(197 243 118 / ${(1 - estado.llegada).toFixed(2)})`; ctx.fillRect((ancho - lado * .7) / 2, corte, lado * .7, 2); }
    return sigue;
  });
  const quedar = async () => { estado.giroA = Math.round(estado.giroA); await momentos(sexoA(), estado.giroA); lienzo.mover(); };
  return {
    preparar: vuelta,
    formar(valor) { estado.formaA = valor * (MOMENTOS - 1); lienzo.mover(); },
    async girar(pasos) { const desde = Math.round(estado.giroA); await Promise.all(Array.from({ length: pasos + 1 }, (_, g) => pedir(nombre(sexoA(), Math.round(estado.formaA), desde + g)))); estado.giroA = Math.round(estado.giroA) + pasos; lienzo.mover(); quedar(); },
    arrastrar(pasos) { estado.giroA += pasos; lienzo.mover(); },
    soltar: quedar,
    async vestir(mujer) { await momentos(mujer ? 'm' : 'h', Math.round(estado.giroA)); estado.mujerA = Number(mujer); lienzo.mover(); }
  };
}

/* ---------- Memoria de Mnemosine: los mismos puntos toman la forma de cada paso ---------- */
const NODOS = 420;
const TIPOS = [[92, 152, 255], [124, 227, 245], [245, 184, 61], [176, 130, 255], [188, 201, 214]];

function formas() {
  const rnd = azar(23);
  const vacia = () => ({ xy: new Float32Array(NODOS * 2), tipo: new Uint8Array(NODOS) });
  const llenar = hacer => { const forma = vacia(); for (let i = 0; i < NODOS; i++) { const [x, y, tipo] = hacer(i); forma.xy[i * 2] = x; forma.xy[i * 2 + 1] = y; forma.tipo[i] = tipo; } return forma; };
  /* Recorre una lista de trazos [x1, y1, x2, y2, tipo] y reparte los puntos según su largo. */
  const trazos = lista => {
    const largos = lista.map(([a, b, c, d]) => Math.hypot(c - a, d - b)), suma = largos.reduce((a, b) => a + b, 0);
    return llenar(i => { let resto = (i + .5) / NODOS * suma, k = 0; while (resto > largos[k] && k < lista.length - 1) resto -= largos[k++]; const [a, b, c, d, tipo] = lista[k], t = resto / largos[k]; return [a + (c - a) * t, b + (d - b) * t, tipo]; });
  };
  const caja = (x, y, w, h, tipo) => [[x, y, x + w, y, tipo], [x + w, y, x + w, y + h, tipo], [x + w, y + h, x, y + h, tipo], [x, y + h, x, y, tipo]];
  const angulo = i => i * 2.39996;
  const idea = llenar(i => { if (!i) return [0, 0, 3]; const r = .5 * Math.sqrt(i / NODOS), a = angulo(i), sector = ((a % TAU) / TAU * 5 + r * 3.2) % 5; return [Math.cos(a) * r, Math.sin(a) * r, sector < 2 ? 0 : sector < 3.1 ? 1 : sector < 4 ? 2 : sector < 4.4 ? 3 : 4]; });
  const plan = trazos(Array.from({ length: 8 }, (_, f) => { const y = -.42 + f * .12; return [[-.8, y - .035, -.8, y + .035, 2], [-.74, y, -.74 + [1.3, 1.02, 1.42, .9, 1.18, .74, 1.06, .6][f], y, f < 3 ? 1 : 0]]; }).flat());
  const curva = x => .32 - .5 * (x + .82) ** 1.5 / 2.1;
  const prediccion = trazos([...Array.from({ length: 24 }, (_, k) => { const a = -.82 + k * .045, b = a + .045; return [a, curva(a), b, curva(b), 1]; }), ...[-.3, -.16, 0, .15, .3].map((d, k) => [.26, curva(.26), .84, curva(.84) + d, k === 2 ? 2 : 0]), [-.86, .42, .86, .42, 4]]);
  const modelo = trazos([...caja(-.82, -.42, .42, .36, 0), ...caja(-.82, .08, .42, .3, 0), ...caja(-.18, -.44, .42, .3, 1), ...caja(-.18, .02, .42, .4, 1), ...caja(.46, -.3, .4, .5, 2), [-.4, -.24, -.18, -.3, 4], [-.4, .22, -.18, .2, 4], [.24, -.28, .46, -.14, 4], [.24, .2, .46, .04, 4]]);
  const diseno = trazos([-.72, -.2, .32].flatMap((x, k) => [...caja(x, -.5, .4, 1, k === 1 ? 2 : 0), [x + .06, .36, x + .34, .36, k === 1 ? 2 : 1]]));
  const codigo = trazos([[0, .5, 1], [.08, .34, 0], [.08, .62, 1], [.16, .4, 2], [.16, .7, 0], [.16, .3, 1], [.08, .2, 4], [0, .16, 1], [0, .56, 3], [.08, .48, 0]].map(([sangria, largo, tipo], f) => [-.8 + sangria, -.45 + f * .1, -.8 + sangria + largo * 1.7, -.45 + f * .1, tipo]));
  return [idea, plan, prediccion, modelo, diseno, codigo].map(forma => ({ ...forma, demora: Float32Array.from({ length: NODOS }, () => rnd() * .35) }));
}

export function memoria(canvas, nombreDe) {
  const lista = formas(), desde = lista[0].xy.slice(), ahora = new Float32Array(NODOS * 2);
  const rnd = azar(5);
  for (let i = 0; i < NODOS * 2; i++) desde[i] = (rnd() - .5) * (i % 2 ? 1.1 : 2);
  const padre = Uint16Array.from({ length: NODOS }, (_, i) => {
    let mejor = 0, cerca = 9; const { xy } = lista[0], r = Math.hypot(xy[i * 2], xy[i * 2 + 1]);
    for (let j = 0; j < i; j++) { if (Math.hypot(xy[j * 2], xy[j * 2 + 1]) > r - .035) continue; const d = Math.hypot(xy[i * 2] - xy[j * 2], xy[i * 2 + 1] - xy[j * 2 + 1]); if (d < cerca) { cerca = d; mejor = j; } }
    return mejor;
  });
  const tintas = TIPOS.map(tipo => [color(tipo, .95), color(tipo, .3)]);
  let paso = 0, avance = 0, puntero = null;
  const lienzo = new Lienzo(canvas, (ctx, ancho, alto, tiempo) => {
    const forma = lista[paso], radio = Math.min(ancho / 2, alto / 1.06), cx = ancho / 2, cy = alto / 2;
    avance = Math.min(1, avance + tiempo / 1100);
    let sigue = avance < 1, elegido = -1, cerca = 30;
    for (let i = 0; i < NODOS; i++) {
      const t = suave(entre((avance - forma.demora[i]) / .65, 0, 1)), a = i * 2;
      let x = cx + (desde[a] + (forma.xy[a] - desde[a]) * t) * radio, y = cy + (desde[a + 1] + (forma.xy[a + 1] - desde[a + 1]) * t) * radio;
      if (puntero && paso === 0) {
        const dx = x - puntero.x, dy = y - puntero.y, d = Math.hypot(dx, dy) || 1;
        if (d < cerca) { cerca = d; elegido = i; }
        if (d < 90) { const fuerza = (1 - d / 90) ** 2 * 16; x += dx / d * fuerza; y += dy / d * fuerza; }
      }
      if (!ahora[a] && !ahora[a + 1]) { ahora[a] = x; ahora[a + 1] = y; }
      const freno = quieto.matches ? 1 : 1 - Math.exp(-tiempo / 70);
      const mx = (x - ahora[a]) * freno, my = (y - ahora[a + 1]) * freno;
      if (Math.abs(mx) + Math.abs(my) > .04) sigue = true;
      ahora[a] += mx; ahora[a + 1] += my;
    }
    if (paso === 0 && avance > .5) {
      ctx.lineWidth = 1; ctx.strokeStyle = `rgb(124 190 245 / ${((avance - .5) * .3).toFixed(3)})`; ctx.beginPath();
      for (let i = 1; i < NODOS; i++) { const p = padre[i] * 2; ctx.moveTo(ahora[i * 2], ahora[i * 2 + 1]); ctx.lineTo(ahora[p], ahora[p + 1]); }
      ctx.stroke();
    }
    const grano = entre(radio / 130, 1.5, 2.5);
    for (let i = 0; i < NODOS; i++) { ctx.fillStyle = tintas[forma.tipo[i]][0]; ctx.beginPath(); ctx.arc(ahora[i * 2], ahora[i * 2 + 1], i ? grano : grano * 2.6, 0, TAU); ctx.fill(); }
    if (elegido >= 0) {
      ctx.strokeStyle = '#ffeb00'; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(ahora[elegido * 2], ahora[elegido * 2 + 1]);
      for (let i = elegido; i; i = padre[i]) ctx.lineTo(ahora[padre[i] * 2], ahora[padre[i] * 2 + 1]);
      ctx.stroke();
      const x = ahora[elegido * 2], y = ahora[elegido * 2 + 1], nombre = nombreDe(elegido ? forma.tipo[elegido] : 5);
      ctx.fillStyle = '#ffeb00'; ctx.beginPath(); ctx.arc(x, y, grano * 2.2, 0, TAU); ctx.fill();
      ctx.font = '650 14px "DM Sans", sans-serif';
      const largo = ctx.measureText(nombre).width + 20, lado = x + largo + 16 > ancho ? x - largo - 14 : x + 14;
      ctx.beginPath(); ctx.roundRect(lado, y - 15, largo, 30, 8); ctx.fill();
      ctx.fillStyle = '#101c30'; ctx.textBaseline = 'middle'; ctx.fillText(nombre, lado + 10, y + 1);
    }
    return sigue;
  });
  const apuntar = evento => { const caja = canvas.getBoundingClientRect(); puntero = { x: evento.clientX - caja.left, y: evento.clientY - caja.top }; lienzo.mover(); };
  canvas.addEventListener('pointermove', apuntar);
  canvas.addEventListener('pointerdown', apuntar);
  canvas.addEventListener('pointerleave', () => { puntero = null; lienzo.mover(); });
  return { ir(nuevo) {
    if (nuevo === paso) return;
    const radio = Math.min(lienzo.ancho / 2, lienzo.alto / 1.06) || 1;
    for (let i = 0; i < NODOS * 2; i++) desde[i] = (ahora[i] - (i % 2 ? lienzo.alto : lienzo.ancho) / 2) / radio;
    paso = nuevo; avance = 0; puntero = null; lienzo.mover();
  } };
}
