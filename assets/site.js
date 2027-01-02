/*
 * EcuApp: comportamiento del sitio.
 * El español vive en index.html, que es lo que leen los buscadores. Aquí solo está la traducción al inglés.
 * scripts/validate-site.mjs falla si una clave data-i18n no tiene su texto en EN, o si sobra una.
 */
(() => {
  'use strict';

  const WHATSAPP = '593981100645';
  const CORREO = 'ecuappmail@gmail.com';

  const EN = {
    'meta.title': 'EcuApp | Software built with AI and for AI in Ecuador',
    'skip': 'Skip to content',
    'nav.label': 'Main', 'nav.medida': 'Custom software', 'nav.productos': 'Coming products', 'nav.nosotros': 'About us', 'nav.idioma': 'Language', 'nav.contacto': 'Contact',
    'hero.title': 'We build software with AI and for AI.',
    'hero.sub': 'Systems with artificial intelligence, ready for AI agents too. Choose one for your business or have us build yours.',
    'door1.text': 'Sales, inventory, cash register and online store for your business, in one place.',
    'door1.price': 'From', 'door1.note': 'tax included. 15-day trial, no card.', 'door1.cta': 'Try El Veci free',
    'door1.alt': 'Illustration of the El Veci shop: a neighborhood business serving a customer',
    'door2.title': 'Custom software', 'door2.text': 'Systems, AI agents, APIs and MCP servers for your company.',
    'door2.price': 'Quoted per project', 'door2.note': 'We design it in Mnemosine, our own technology, before writing the code.', 'door2.cta': 'Get a quote on WhatsApp',
    'door2.alt': 'A blueprint drawn with lines turns into a system with a dashboard, a chart and an AI agent',

    'veci.title': 'El Veci runs your business before, during and after every sale.',
    'veci.lead': 'For small, medium and large businesses. Open it on a phone, a tablet or a computer: every sale updates your inventory and your cash register.',
    'veci.m1': 'Before you sell', 'veci.m1d': 'Products, prices, purchases and suppliers. It tells you what is running out in each store and warehouse.',
    'veci.m2': 'When you sell', 'veci.m2d': 'A point of sale and cash register that keep working without internet. Your online store takes orders and pays no commission per sale.',
    'veci.m3': 'After you sell', 'veci.m3d': 'Returns, credit and instalments. Reports that tell you how much you sold and how much you earned.',
    'ven.title': 'Make a test sale', 'ven.lead': 'Tap the products and charge. You will see your inventory and your day change.', 'ven.p1': 'Sunflower oil 1L', 'ven.p2': 'White rice 2kg', 'ven.p3': 'Detergent 1kg', 'ven.quedan': 'In stock', 'ven.ticket': 'Products in the sale', 'ven.cobrar': 'Charge',
    'ven.t1': 'Sale recorded · Hefesto', 'ven.t2': 'Invoice prepared · Mercurio', 'ven.t3': 'Invoice signed · Tyr', 'ven.t4': 'Invoice authorized · SRI',
    'ven.hoy': 'Sold today', 'ven.gana': 'Estimated profit', 'ven.semana': 'Sales of the week', 'ven.lun': 'Mon', 'ven.mar': 'Tue', 'ven.mie': 'Wed', 'ven.jue': 'Thu', 'ven.hoyc': 'Today', 'ven.nota': 'Demonstration with sample data. No invoice is issued. Electronic invoicing comes with the Pro and El Vecinazo plans.',
    'plan.title': 'El Veci plans and prices', 'plan.lead': 'Monthly prices in US dollars, tax included. You start with a 15-day trial and the tax ID (RUC) of your business.',
    'plan.mes': 'a month', 'plan.cta': 'Try 15 days', 'plan.tag': 'Recommended',
    'plan.1d': 'One store and one cash register. Inventory, purchases and online store.', 'plan.1aria': 'Try 15 days of the Emprendedor plan',
    'plan.2d': 'One store and up to three cash registers. Profit reports and direct support.', 'plan.2aria': 'Try 15 days of the Pro plan',
    'plan.3d': 'Unlimited stores, warehouses, cash registers and users.', 'plan.3aria': 'Try 15 days of the El Vecinazo plan',
    'plan.1s': 'No electronic invoicing.', 'plan.2s': 'Up to 2,000 electronic documents a month.', 'plan.3s': 'Unlimited electronic documents.',
    'plan.nota': 'In preparation: sales through WhatsApp and Telegram with AI agents, appointments for professional services, and automatic campaigns based on your sales.',
    'sis.title': 'El Veci brings together six connected products',
    'sis.lead': 'Each one is created with screens for people, an API for companies and MCP for AI agents. Mercurio, Tyr, Peitho and Afrodita can also be requested separately, for your own system. The El Veci API is in preparation.',
    'sis.r1': 'To sell and invoice', 'sis.r2': 'To sell more', 'sis.ver': 'Visit site',
    'sis.hefesto1': 'Records the sale and updates the inventory.', 'sis.hefesto2': 'Keeps every sale and every customer in real time.',
    'sis.mercurio': 'Prepares invoices and shipping documents, and files them with the SRI.', 'sis.tyr': 'Keeps your electronic signature safe and signs each document.',
    'sis.sri': 'The tax authority of Ecuador receives each invoice and authorizes it.', 'sis.peitho': 'Analyzes that data and projects the future of the business.',
    'sis.afrodita': 'Launches campaigns and gathers the chats of your networks, with AI agents and operators.', 'sis.hermes': 'Sends and receives the email of those campaigns.',
    'st.listo': 'Available', 'st.pedido': 'Access on request', 'st.externo': 'Public body, not part of EcuApp', 'st.interno': 'Internal use',

    'med.title': 'If your company needs its own software, we build it.',
    'med.con': 'With AI', 'med.conD': 'Our AI agents plan, program and test your system. A person reviews and approves every delivery.',
    'med.para': 'For AI', 'med.paraD': 'We get your systems ready for an AI agent to query and operate them, only with the permissions you define.',
    'med.que': 'What you can ask us for',
    'srv.1': 'Internal apps and systems', 'srv.1d': 'Made around the processes and rules of your company.',
    'srv.2': 'AI agents', 'srv.2d': 'That answer, classify or complete repeated tasks.',
    'srv.3': 'MCP servers', 'srv.3d': 'So that assistants such as Claude can use your systems.',
    'srv.4': 'APIs between companies', 'srv.4d': 'To exchange data with customers and suppliers.',
    'srv.5': 'Integrations', 'srv.5d': 'With your ERP, your CRM or the platform you already pay for.',
    'srv.6': 'Modernization', 'srv.6d': 'Step-by-step improvements to a system you already have.',
    'paso.title': 'How to hire us', 'paso.1': 'Tell us your idea', 'paso.1d': 'By WhatsApp, phone or email.', 'paso.2': 'You get a quote', 'paso.2d': 'With the scope, the price and the deliveries.',
    'paso.3': 'You see the whole design', 'paso.3d': 'You approve it before any code is written.', 'paso.4': 'You receive it in deliveries', 'paso.4d': 'You try them, ask for changes, and we stay with you.', 'paso.cta': 'Share my idea',

    'mne.title': 'First you see your software. Then the code is written.',
    'mne.lead': 'Mnemosine is our technology: a memory operating system for AI agents. It remembers every idea, rule and decision of your project, and anticipates the result before it is programmed.',
    'mne.dentro': 'Inside, it combines embeddings, an agent orchestrator, classification and prediction. It also analyzes the software constantly to improve it.',
    'mne.tabs': 'From the idea to the code', 'mne.t1': 'Idea', 'mne.t2': 'Plan', 'mne.t3': 'Prediction', 'mne.t4': 'Model', 'mne.t5': 'Design', 'mne.t6': 'Code',
    'mne.1': 'Your idea enters a shared memory', 'mne.1d': 'What you tell us becomes requirements, rules and decisions connected to each other. Every agent works with that same memory.', 'mne.1alt': 'Mnemosine graph connecting the ideas, rules and tasks of a project',
    'mne.2': 'The work orders itself', 'mne.2d': 'Mnemosine divides the project into tasks and puts first the ones that unblock the rest.',
    'mne.3': 'Problems are seen before they happen', 'mne.3d': 'It calculates progress, blockers and what is left to publish. Things are corrected in the plan, not in production.',
    'mne.4': 'The data is drawn', 'mne.4d': 'You review in a diagram what information your system will keep and how it relates.',
    'mne.5': 'You choose each screen before it is programmed', 'mne.5d': 'You see several versions of each screen in an interactive view. You approve the one you prefer and leave your comments.', 'mne.5q': 'Which one do you prefer?', 'mne.va': 'The plan, with your figure beside it', 'mne.vb': 'Your figure first', 'mne.vc': 'The week first',
    'mne.real': 'Data from a real project in Mnemosine.', 'mne.cadena': 'Tasks in the longest chain of a real project.', 'mne.orden': 'Order of work', 'mne.dest': 'Tasks it unblocks', 'mne.p1': 'System health and environments', 'mne.p2': 'Database and sample data', 'mne.p3': 'Information separated by company', 'mne.p4': 'Roles and protected passwords',
    'mne.p5': 'Profiles and users', 'mne.ent': 'Tasks delivered', 'mne.blo': 'Blocked', 'mne.sal': 'Project health', 'mne.e1': 'Preparation', 'mne.e2': 'Plan', 'mne.e3': 'Development',
    'mne.e4': 'Verification', 'mne.e5': 'Environments', 'mne.e6': 'Release', 'mne.b1': 'Companies', 'mne.b2': 'Channels', 'mne.b3': 'Customers', 'mne.b4': 'Conversations',
    'mne.c1': 'Reads the task, its context and the repository', 'mne.c2': 'Writes the code on a separate branch', 'mne.c3': 'Opens a pull request', 'mne.c4': 'Waits for the tests and fixes the failures', 'mne.c5': 'A person reviews and approves', 'mne.creg': 'Without tests that ran, Mnemosine does not mark any task as done.',
    'mne.6': 'Only then is it programmed', 'mne.6d': 'AI agents receive each task with its context, program it and deliver it with tests for a person to approve.',

    'ski.title': 'Skills that make your AI agent work to our standard.',
    'ski.lead': 'A skill is a guide that the agent reads before working. Ours teach it good practices, spend fewer tokens and reduce errors.',
    'ski.hosts': 'They work with Claude Code, Codex, Gemini CLI, GitHub Copilot and other agents.',
    'ski.1': 'Planning', 'ski.1d': 'Takes the agent from the idea to the release: requirements, viability, tasks, security and tests.', 'ski.1copy': 'Copy the command of the planning skill',
    'ski.2': 'Design', 'ski.2d': 'Makes every screen a decision based on evidence from psychology, sales and the market, reviewed before it is accepted.', 'ski.2copy': 'Copy the command of the design skill',
    'ski.next': 'We are developing at least five more skills.',

    'pro.title': 'What you will be able to use next.',
    'pro.lead': 'These products are in development and are not on sale yet. If one interests you, write to us and we will tell you when it is out.',
    'pro.helios': 'Recognizes people and objects in images and video', 'pro.heliosD': 'Biometric and iris verification, liveness check, search by person and object counting, in recorded or live video. It also compares an identity document with the face of the person. It is the most advanced and the next to be released.', 'pro.avisar': 'Tell me when it is out', 'pro.socio': 'I want to invest or partner', 'pro.socioD': 'It will be free and carry ads. We are looking for investors and partners.',
    'pro.sonido': 'Three products to work with voice', 'pro.forcis': 'turns audio and video into text.', 'pro.poseido': 'turns text into audio.', 'pro.loki': 'clones a voice, with permission of its owner.',
    'pro.heliosAlt': '3D face made of points that looks towards the cursor while a line scans it', 'pro.heliosPie': 'Values that Helios estimated in a real test with a camera. The face is a 3D model.',
    'hel.edad': 'Apparent age', 'hel.edadV': '30 to 39 years', 'hel.emocion': 'Dominant emotion', 'hel.neutral': 'Neutral', 'hel.enojo': 'Anger', 'hel.tristeza': 'Sadness', 'hel.miedo': 'Fear', 'hel.barras': 'Expression, from 0 to 100',
    'pro.fitnessAlt': '3D figure of a person in sportswear that changes as you move the time', 'fit.figura': 'Figure', 'fit.h': 'Man', 'fit.m': 'Woman', 'fit.mueve': 'Move the time', 'fit.meta': 'With your routine', 'fit.girar': 'Turn the figure', 'fit.nota': 'Sample figure. Yours is created from your photos.', 'voz.frase': 'Good afternoon, how can I help you?', 'pro.heroes': 'Choose your hero',
    'pro.gratis': 'Will be free', 'pro.fitness': 'Shows how your body could change with your current routine', 'pro.fitnessD': 'It creates your 3D figure from four photos and calculates how you could look over time. It is a projection: not a diet or medical advice.',
    'pro.juego': 'An action and survival game set in Latin America', 'pro.juegoD': 'You choose your hero and complete missions in places such as Guayaquil and Salinas. It starts with six missions in Ecuador; Peru, Colombia and Venezuela will follow.', 'pro.juegoAlt1': 'Fierro Slug stages in Guayaquil and Salinas',

    'nos.title': 'We are a startup from Ecuador that makes its own software and that of other companies.', 'nos.lead': 'We start in Ecuador and plan to reach Peru, Colombia, Venezuela and more countries.',
    'nos.mision': 'Our mission', 'nos.misionD': 'To create useful and safe software with artificial intelligence that saves companies time and connects with what they already use.',
    'nos.vision': 'Our vision', 'nos.visionD': 'To be the trusted technology company in Ecuador and the region for working with artificial intelligence: people, companies and agents in one system.',
    'nos.fundador': 'Who answers for your project', 'nos.fundadorD': 'founder and developer. Systems engineer with a master’s degree in Artificial Intelligence and more than 8 years building software.', 'nos.perfil': 'See the profile',

    'faq.title': 'Frequently asked questions',
    'faq.1': 'What does EcuApp do?', 'faq.1d': 'EcuApp builds software with artificial intelligence and for artificial intelligence. It sells El Veci, a system that is ready to run a business, and creates custom software for other companies. It is a startup from Ecuador.',
    'faq.2': 'What do software with AI and software for AI mean?', 'faq.2d': 'With AI means that we use artificial intelligence agents to plan, program and test the software, and that a person approves every delivery. For AI means that the software is ready for other agents to use, through APIs and MCP servers with defined permissions.',
    'faq.3': 'How much does El Veci cost?', 'faq.3a': 'The Emprendedor plan costs', 'faq.3b': 'a month, Pro', 'faq.3c': 'and El Vecinazo', 'faq.3d': ', tax included. All have a 15-day trial with the tax ID (RUC) of your business, without a credit card.',
    'faq.4': 'Does El Veci issue electronic invoices for the SRI?', 'faq.4d': 'Yes. Mercurio prepares each document, Tyr signs it and the SRI authorizes it. The Pro plan includes up to 2,000 electronic documents a month and El Vecinazo has no limit. The Emprendedor plan does not include electronic invoicing.',
    'faq.5': 'How much does custom software cost?', 'faq.5d': 'It depends on what you need. You tell us your idea, we review the scope and send you a quote before starting. The first conversation does not commit you to anything.',
    'faq.6': 'What is Mnemosine?', 'faq.6d': 'Mnemosine is EcuApp’s own technology: a memory operating system for AI agents. It keeps the idea, the rules and the decisions of each project, and with them it plans, predicts, models and designs the software before the code is written.',
    'faq.7': 'What is an MCP server and what is it for in my company?', 'faq.7d': 'MCP (Model Context Protocol) is a standard for an AI agent to use a system in an orderly way. With an MCP server, assistants such as Claude can check your inventory or create an order in your system, only with the permissions you define.',
    'faq.8': 'How do I hire EcuApp?', 'faq.8d': 'For El Veci, create your trial at ecuapp.net/veci with the tax ID (RUC) of your business. For custom software, Mercurio, Tyr, Peitho or Afrodita, write to us on WhatsApp at +593 98 110 0645 or at ecuappmail@gmail.com.',

    'con.title': 'Tell us what you need.', 'con.lead': 'A person at EcuApp will answer and tell you whether a ready product or a custom one suits you better.', 'con.tel': 'Phone', 'con.mail': 'Email',
    'form.nombre': 'Your name', 'form.interes': 'What you are interested in', 'form.mensaje': 'What you want to solve',
    'form.o0': 'Choose an option', 'form.o1': 'El Veci for my business', 'form.o2': 'Custom software', 'form.o3': 'AI agents or MCP servers', 'form.o4': 'Mercurio, Tyr, Peitho or Afrodita', 'form.o5': 'A product in development', 'form.o6': 'Another question',
    'form.nota': 'Your WhatsApp or your email opens with the message written. Do not include passwords or keys.', 'form.vista': 'This is how your message will arrive', 'form.wa': 'Send by WhatsApp', 'form.correo': 'Send by email',

    'redes.label': 'EcuApp on social media',
    'pie.inicio': 'EcuApp, back to top', 'pie.frase': 'Software with AI and for AI, made in Ecuador.', 'pie.productos': 'Products', 'pie.desarrollo': 'Development', 'pie.skill1': 'Planning skill', 'pie.skill2': 'Design skill', 'pie.empresa': 'Company', 'pie.derechos': 'All rights reserved.',
    'barra.1': 'Try El Veci'
  };

  /* Textos que no están en el HTML porque aparecen después de una acción. */
  const AVISOS = {
    es: { oscuro: 'Usar tema oscuro', claro: 'Usar tema claro', abrir: 'Abrir menú', cerrar: 'Cerrar menú', copiado: 'Comando copiado', noCopiado: 'No se pudo copiar. Selecciona el comando y cópialo.', whatsapp: 'Abrimos WhatsApp con tu mensaje. Solo falta que lo envíes.', correo: 'Abrimos tu correo con el mensaje. Solo falta que lo envíes.', saludo: 'Hola EcuApp, soy', interes: 'Me interesa', asunto: 'Consulta' },
    en: { oscuro: 'Use dark theme', claro: 'Use light theme', abrir: 'Open menu', cerrar: 'Close menu', copiado: 'Command copied', noCopiado: 'It could not be copied. Select the command and copy it.', whatsapp: 'We opened WhatsApp with your message. You only need to send it.', correo: 'We opened your email with the message. You only need to send it.', saludo: 'Hello EcuApp, I am', interes: 'I am interested in', asunto: 'Inquiry' }
  };

  const root = document.documentElement;
  root.classList.add('js');
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
  const guardar = (clave, valor) => { try { localStorage.setItem(clave, valor); } catch { /* El navegador puede bloquearlo. */ } };
  const leer = clave => { try { return localStorage.getItem(clave); } catch { return null; } };
  let idioma = 'es';
  const aviso = clave => AVISOS[idioma][clave];

  /* Idioma: se guarda el español que trae la página y se alterna con EN. */
  const textos = $$('[data-i18n]').map(nodo => ({ nodo, clave: nodo.dataset.i18n, es: nodo.textContent }));
  const atributos = $$('[data-i18n-attr]').flatMap(nodo => nodo.dataset.i18nAttr.split(';').map(par => {
    const [atributo, clave] = par.split(':');
    return { nodo, atributo, clave, es: nodo.getAttribute(atributo) };
  }));
  const tituloEs = document.title;
  /* Solo escribe lo que cambia: al abrir en español la página no se calcula dos veces. */
  const escribir = (nodo, texto) => { if (nodo.textContent !== texto) nodo.textContent = texto; };
  function usarIdioma(nuevo) {
    idioma = nuevo === 'en' ? 'en' : 'es';
    const en = idioma === 'en';
    textos.forEach(({ nodo, clave, es }) => { escribir(nodo, en ? EN[clave] ?? es : es); });
    if (en || root.lang !== 'es') atributos.forEach(({ nodo, atributo, clave, es }) => nodo.setAttribute(atributo, en ? EN[clave] ?? es : es));
    pintarPrecios();
    document.title = en ? EN['meta.title'] : tituloEs;
    root.lang = idioma;
    $('#language-select').value = idioma;
    rotularControles();
    verMensaje();
    document.dispatchEvent(new Event('ecuapp:idioma'));
  }

  /* Precios de El Veci: salen de Hefesto, igual que en /veci/. Si no responde, quedan los del HTML. */
  const PLANES = '/microservices-hefesto-ec/api/v1/public/plans';
  const precios = Object.fromEntries($$('.plan [data-precio]').map(nodo => [nodo.dataset.precio, Number(nodo.textContent.slice(1).replace(',', '.'))]));
  function pintarPrecios() {
    $$('[data-precio]').forEach(nodo => {
      const valor = precios[nodo.dataset.precio], texto = Number.isInteger(valor) ? String(valor) : valor.toFixed(2);
      escribir(nodo, `$${idioma === 'en' ? texto : texto.replace('.', ',')}`);
    });
  }
  async function leerPrecios() {
    try {
      const respuesta = await fetch(PLANES, { signal: AbortSignal.timeout(8000) });
      if (!respuesta.ok) return;
      for (const plan of await respuesta.json()) {
        const valor = Number(plan.monthlyPriceWithIvaUsd);
        if (plan.code in precios && valor > 0) precios[plan.code] = valor;
      }
      pintarPrecios();
    } catch { /* Sin conexión con Hefesto se ven los precios de la última publicación. */ }
  }

  /* Tema */
  const botonTema = $('#theme-toggle');
  const botonMenu = $('#menu-toggle');
  const menu = $('#menu');
  function rotularControles() {
    const oscuro = root.dataset.theme === 'dark';
    botonTema.setAttribute('aria-label', aviso(oscuro ? 'claro' : 'oscuro'));
    $('use', botonTema).setAttribute('href', oscuro ? '#i-sol' : '#i-luna');
    botonMenu.setAttribute('aria-label', aviso(botonMenu.getAttribute('aria-expanded') === 'true' ? 'cerrar' : 'abrir'));
  }
  function usarTema(tema) {
    root.dataset.theme = tema;
    $('meta[name="theme-color"]').content = tema === 'dark' ? '#0b1526' : '#f7f4ea';
    rotularControles();
  }
  /* El tema nuevo se abre como un círculo desde el botón. Sin soporte o con movimiento reducido, cambia al instante. */
  botonTema.addEventListener('click', () => {
    const nuevo = root.dataset.theme === 'dark' ? 'light' : 'dark';
    guardar('ecuapp-theme', nuevo);
    if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return usarTema(nuevo);
    const caja = botonTema.getBoundingClientRect(), x = caja.left + caja.width / 2, y = caja.top + caja.height / 2;
    root.style.setProperty('--tema-x', `${x}px`);
    root.style.setProperty('--tema-y', `${y}px`);
    root.style.setProperty('--tema-r', `${Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))}px`);
    document.startViewTransition(() => usarTema(nuevo));
  });

  /* Menú del teléfono */
  function abrirMenu(abierto) {
    menu.classList.toggle('is-open', abierto);
    botonMenu.setAttribute('aria-expanded', String(abierto));
    rotularControles();
  }
  botonMenu.addEventListener('click', () => abrirMenu(!menu.classList.contains('is-open')));
  menu.addEventListener('click', evento => { if (evento.target.closest('a')) abrirMenu(false); });
  document.addEventListener('click', evento => { if (!evento.target.closest('.site-header')) abrirMenu(false); });
  document.addEventListener('keydown', evento => {
    if (evento.key !== 'Escape' || !menu.classList.contains('is-open')) return;
    abrirMenu(false);
    botonMenu.focus();
  });

  /* Ruta de Mnemosine: pestañas con el teclado de WAI-ARIA */
  const ruta = $('#ruta');
  const pestanas = $$('[role="tab"]', ruta);
  function mostrarPaso(indice, enfocar) {
    pestanas.forEach((pestana, i) => {
      const activa = i === indice;
      pestana.setAttribute('aria-selected', String(activa));
      pestana.tabIndex = activa ? 0 : -1;
      pestana.classList.toggle('is-done', i < indice);
      document.getElementById(pestana.getAttribute('aria-controls')).classList.toggle('is-active', activa);
    });
    ruta.style.setProperty('--paso', indice);
    ruta.dataset.paso = indice;
    ruta.dispatchEvent(new CustomEvent('paso', { detail: indice }));
    if (enfocar) pestanas[indice].focus();
  }
  pestanas.forEach((pestana, i) => {
    pestana.addEventListener('click', () => mostrarPaso(i));
    pestana.addEventListener('keydown', evento => {
      const ultimo = pestanas.length - 1;
      const destino = { ArrowRight: i === ultimo ? 0 : i + 1, ArrowLeft: i === 0 ? ultimo : i - 1, Home: 0, End: ultimo }[evento.key];
      if (destino === undefined) return;
      evento.preventDefault();
      mostrarPaso(destino, true);
    });
  });

  /* Copiar los comandos de las skills */
  $$('[data-copy]').forEach(boton => boton.addEventListener('click', async () => {
    let copiado = true;
    try { await navigator.clipboard.writeText(boton.dataset.copy); } catch { copiado = false; }
    const icono = $('use', boton);
    icono.setAttribute('href', copiado ? '#i-check' : '#i-copiar');
    boton.classList.toggle('is-copied', copiado);
    anunciar(aviso(copiado ? 'copiado' : 'noCopiado'));
    setTimeout(() => { icono.setAttribute('href', '#i-copiar'); boton.classList.remove('is-copied'); }, 2200);
  }));
  const anuncio = document.body.appendChild(Object.assign(document.createElement('p'), { className: 'sr-only' }));
  anuncio.setAttribute('role', 'status');
  function anunciar(texto) { anuncio.textContent = texto; }

  /* Formulario: arma el mensaje y lo abre en WhatsApp o en el correo. El sitio no guarda nada. */
  const formulario = $('#contact-form');
  const armarMensaje = (nombre, interes, texto) => `${aviso('saludo')} ${nombre}.\n${aviso('interes')}: ${interes}.\n\n${texto}`;
  function verMensaje() {
    const opcion = $('#f-interes').selectedOptions[0];
    $('#vista-mensaje').textContent = armarMensaje($('#f-nombre').value.trim() || '…', opcion.value ? opcion.textContent : '…', $('#f-mensaje').value.trim() || '…');
  }
  formulario.addEventListener('input', verMensaje);
  formulario.addEventListener('submit', evento => {
    evento.preventDefault();
    const datos = new FormData(formulario);
    const canal = evento.submitter?.value === 'correo' ? 'correo' : 'whatsapp';
    const interes = $('#f-interes').selectedOptions[0].textContent;
    const mensaje = armarMensaje(datos.get('nombre').trim(), interes, datos.get('mensaje').trim());
    $('#form-estado').textContent = aviso(canal);
    if (canal === 'correo') location.href = `mailto:${CORREO}?subject=${encodeURIComponent(`${aviso('asunto')}: ${interes}`)}&body=${encodeURIComponent(mensaje)}`;
    else window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensaje)}`, '_blank', 'noopener');
  });

  /* Lo que depende del desplazamiento */
  const cabecera = $('.site-header');
  const barra = $('#barra-compra');
  const visibles = { hero: true, venta: false, contacto: false };
  const mostrarBarra = () => barra.classList.toggle('is-visible', !Object.values(visibles).some(Boolean));
  new IntersectionObserver(([entrada]) => { visibles.hero = entrada.isIntersecting; mostrarBarra(); }).observe($('.hero'));
  /* En la venta de prueba la barra taparía el resultado. */
  new IntersectionObserver(([entrada]) => { visibles.venta = entrada.isIntersecting; mostrarBarra(); }, { rootMargin: '-40% 0px' }).observe($('#venta'));
  new IntersectionObserver(([entrada]) => {
    visibles.contacto = entrada.isIntersecting || entrada.boundingClientRect.top < 0;
    mostrarBarra();
  }).observe($('#contacto'));
  const alDesplazar = () => cabecera.classList.toggle('is-scrolled', scrollY > 8);
  addEventListener('scroll', alDesplazar, { passive: true });
  requestAnimationFrame(alDesplazar);

  const encender = new IntersectionObserver(entradas => entradas.forEach(({ target, isIntersecting }) => {
    if (!isIntersecting) return;
    target.classList.add('is-live');
    encender.unobserve(target);
  }), { threshold: .35 });
  $$('[data-rail], .proximo').forEach(bloque => encender.observe(bloque));

  const enlaces = new Map($$('a[href^="#"]', menu).map(enlace => [enlace.hash.slice(1), enlace]));
  const seccionActual = new IntersectionObserver(entradas => entradas.forEach(({ target, isIntersecting }) => {
    const enlace = enlaces.get(target.id);
    if (isIntersecting) enlace.setAttribute('aria-current', 'location');
    else enlace.removeAttribute('aria-current');
  }), { rootMargin: '-45% 0px -54% 0px' });
  enlaces.forEach((_, id) => seccionActual.observe(document.getElementById(id)));

  /* Inicio */
  $('#language-select').addEventListener('change', evento => { usarIdioma(evento.target.value); guardar('ecuapp-language', idioma); });
  $('#year').textContent = new Date().getFullYear();
  usarTema(leer('ecuapp-theme') ?? (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
  usarIdioma(leer('ecuapp-language') ?? 'es');
  if (location.hostname !== 'ecuapp.github.io') leerPrecios();
})();
