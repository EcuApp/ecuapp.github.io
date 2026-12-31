(() => {
  'use strict';

  /*
   * Single source of truth for the EcuApp portfolio.
   * The catalog, hero diagram, mega menu, footer, status table, form selects and counters
   * are all rendered from this list, so a product only needs to be updated here.
   *
   * Stage rule: a product is 'release' only when its V1 is closed. Everything else is 'dev'.
   * slot: position (1-7) in the hero diagram; 0 keeps it out of the diagram.
   * menu / footer: whether it appears in the products mega menu and the footer.
   */
  const PRODUCTS = [
    {id:'mnemosine',name:'Mnemosine',icon:'spark',group:'platform',stage:'release',slot:0,menu:true,footer:true,section:'#mnemosine',
      categoryEs:'Plataforma central · IA',categoryEn:'Core platform · AI',
      summaryEs:'Plataforma de ingeniería con agentes de IA: analiza, prevé y previsualiza cada proyecto antes de construirlo.',
      summaryEn:'Engineering platform with AI agents: it analyzes, anticipates and previews every project before it is built.',
      detailEs:'Mnemosine es la tecnología central de EcuApp. Conserva la memoria de cada proyecto —conocimiento, reglas, requerimientos, tareas y skills reutilizables— y la sirve por API a los agentes de IA, que solo consumen el contexto que necesitan. Ordena el trabajo por dependencias, previsualiza la base de datos, los contratos de backend y el frontend, y entrega cada tarea como un pull request verificable.',
      detailEn:'Mnemosine is EcuApp’s core technology. It keeps each project’s memory —knowledge, rules, requirements, tasks and reusable skills— and serves it through an API to AI agents, which consume only the context they need. It orders work by dependencies, previews the database, backend contracts and frontend, and delivers every task as a verifiable pull request.',
      noteEs:'Memoria de proyecto, ruta de trabajo, diagramas de datos y agentes por MCP o API.',
      noteEn:'Project memory, work route, data diagrams and agents via MCP or API.',
      tags:['AI agents','MCP','Project memory']},
    {id:'hefesto',name:'Hefesto',icon:'grid',group:'business',stage:'release',slot:1,menu:true,footer:true,section:'#hefesto',appUrl:'https://ecuapp.net/el-veci/',
      categoryEs:'Gestión empresarial · tienda en línea',categoryEn:'Business operations · online store',
      summaryEs:'Ventas, inventario, compras, reparto y tienda en línea de cada negocio, en la web y como aplicación instalable.',
      summaryEn:'Sales, inventory, purchasing, delivery and an online store for every business, on the web and as an installable app.',
      detailEs:'ERP modular con frontend React/Vite y API Java Spring Boot sobre PostgreSQL. Reúne catálogo, inventario, compras, punto de venta que sigue vendiendo sin internet, reparto, devoluciones, suscripciones, cuentas por cobrar y por pagar, reportes, roles y auditoría. Cada negocio publica su tienda en línea y mira qué hacen sus compradores en ella. Es la tecnología de El Veci, factura por la API de Mercurio y trae 15 días de prueba.',
      detailEn:'Modular ERP with a React/Vite frontend and a Java Spring Boot API on PostgreSQL. It brings together catalog, inventory, purchasing, a point of sale that keeps selling without internet, delivery, returns, subscriptions, receivables and payables, reporting, roles and audit. Every business publishes its online store and sees what its buyers do there. It is the technology behind El Veci, invoices through the Mercurio API and comes with a 15-day trial.',
      noteEs:'Ventas, inventario, tienda en línea, roles y auditoría.',
      noteEn:'Sales, inventory, online store, roles and audit.',
      tags:['ERP','PWA','Spring Boot','React']},
    {id:'mercurio',name:'Mercurio',icon:'receipt',group:'business',stage:'dev',slot:2,menu:true,footer:true,appUrl:'https://ecuapp.net/app-mercurio-ec',
      categoryEs:'Facturación electrónica',categoryEn:'Electronic invoicing',
      summaryEs:'Facturación electrónica para el SRI por API: genera, envía y conserva los comprobantes.',
      summaryEn:'Electronic invoicing for Ecuador’s SRI through an API: it creates, sends and keeps every document.',
      detailEs:'Plataforma de facturación electrónica en Java Spring Boot con consola Next.js. Recibe los datos de una venta en JSON, arma el XML del comprobante, lo hace firmar en TYR, lo envía al SRI y conserva el XML y el RIDE. Factura las ventas de Hefesto y queda abierta a otros sistemas por su API y por MCP.',
      detailEn:'Electronic invoicing platform built with Java Spring Boot and a Next.js console. It takes the data of a sale as JSON, builds the XML document, has it signed by TYR, sends it to the SRI and keeps the XML and its printable version. It invoices the sales of Hefesto and is open to other systems through its API and MCP.',
      noteEs:'Comprobantes del SRI por API, con firma en TYR.',
      noteEn:'SRI documents through an API, signed by TYR.',
      tags:['SRI','API','Spring Boot','MCP']},
    {id:'peitho',name:'Peitho',icon:'chart',group:'business',stage:'dev',slot:0,menu:false,footer:false,
      categoryEs:'CRM · ventas · analítica',categoryEn:'CRM · sales · analytics',
      summaryEs:'Gestión y análisis de flujos y datos comerciales.',
      summaryEn:'Management and analysis of sales workflows and commercial data.',
      detailEs:'ERP + CRM orientado a ventas, análisis y predicción de datos comerciales, planificado y construido con Mnemosine.',
      detailEn:'ERP + CRM focused on sales, analysis and commercial data forecasting, planned and built with Mnemosine.',
      noteEs:'CRM, análisis y predicción comercial.',
      noteEn:'CRM, analysis and sales forecasting.',
      tags:['CRM','Analytics','Sales']},
    {id:'atenea',name:'Atenea',icon:'cap',group:'business',stage:'dev',slot:6,menu:true,footer:true,
      categoryEs:'Gestión educativa',categoryEn:'Education management',
      summaryEs:'Gestión educativa con formularios, reportes y portal institucional.',
      summaryEn:'Education management with forms, reports and an institutional portal.',
      detailEs:'Sistema de gestión educativa en PHP y Laravel: formularios, reportes y portal para instituciones. Laravel acelera los módulos administrativos y mantiene bajo el costo de hosting.',
      detailEn:'Education management system built with PHP and Laravel: forms, reports and a portal for institutions. Laravel speeds up administrative modules and keeps hosting costs low.',
      noteEs:'Módulos administrativos, reportes y portal.',
      noteEn:'Administrative modules, reports and portal.',
      tags:['EdTech','Laravel','PHP']},
    {id:'panacea',name:'Panacea',icon:'heart',group:'business',stage:'dev',slot:3,menu:true,footer:true,
      categoryEs:'Gestión médica',categoryEn:'Healthcare management',
      summaryEs:'Gestión médica con datos clínicos protegidos e interoperabilidad HL7 FHIR.',
      summaryEn:'Healthcare management with protected clinical data and HL7 FHIR interoperability.',
      detailEs:'Sistema de gestión médica en Java Spring Boot, diseñado para datos clínicos sensibles: auditoría de accesos e interoperabilidad con el estándar HL7 FHIR mediante HAPI FHIR.',
      detailEn:'Healthcare management system built with Java Spring Boot for sensitive clinical data: access auditing and interoperability with the HL7 FHIR standard through HAPI FHIR.',
      noteEs:'Datos clínicos, auditoría e interoperabilidad HL7 FHIR.',
      noteEn:'Clinical data, auditing and HL7 FHIR interoperability.',
      tags:['HealthTech','HL7 FHIR','Spring Boot']},
    {id:'tyr',name:'TYR',icon:'shield',group:'platform',stage:'dev',slot:4,menu:true,footer:false,appUrl:'https://ecuapp.net/app-tyr-ec',
      categoryEs:'Firma electrónica · confianza digital',categoryEn:'E-signature · digital trust',
      summaryEs:'Custodia certificados y firma documentos XML por API, con librerías ecuatorianas de firma.',
      summaryEn:'It keeps certificates and signs XML documents through an API, on Ecuadorian signature libraries.',
      detailEs:'Plataforma de firma electrónica en Java Spring Boot, construida sobre las librerías ecuatorianas de firma. Guarda cifrado el certificado de cada emisor, firma los XML que otros sistemas le piden por API y deja registro de cada firma. Mercurio firma en ella todos sus comprobantes, sin conocer nunca el certificado.',
      detailEn:'Electronic signing platform built with Java Spring Boot on Ecuadorian signature libraries. It keeps each issuer’s certificate encrypted, signs the XML that other systems send through its API and records every signature. Mercurio signs all its documents there without ever seeing the certificate.',
      noteEs:'Custodia de certificados y firma de XML por API.',
      noteEn:'Certificate custody and XML signing through an API.',
      tags:['E-signature','API','Spring Boot','MCP']},
    {id:'heimdall',name:'Heimdall',icon:'key',group:'platform',stage:'dev',slot:5,menu:true,footer:true,
      categoryEs:'Autenticación · acceso',categoryEn:'Authentication · access',
      summaryEs:'Control de autenticación con OAuth 2.0 y OpenID Connect.',
      summaryEn:'Authentication control with OAuth 2.0 and OpenID Connect.',
      detailEs:'Servicio de autenticación y autorización con Spring Security y Spring Authorization Server, que implementa OAuth 2.0 y OpenID Connect para gestionar el acceso de usuarios y aplicaciones.',
      detailEn:'Authentication and authorization service built with Spring Security and Spring Authorization Server, implementing OAuth 2.0 and OpenID Connect to manage user and application access.',
      noteEs:'OAuth 2.0 y OpenID Connect.',
      noteEn:'OAuth 2.0 and OpenID Connect.',
      tags:['OAuth 2.0','OpenID Connect','Spring Security']},
    {id:'afrodita',name:'Afrodita',icon:'link',group:'platform',stage:'dev',slot:0,menu:false,footer:false,
      categoryEs:'Mensajería · canales de Meta',categoryEn:'Messaging · Meta channels',
      summaryEs:'WhatsApp, Messenger, Instagram y Telegram de cada negocio, por API y con bandeja propia.',
      summaryEn:'WhatsApp, Messenger, Instagram and Telegram for every business, through an API and with its own inbox.',
      detailEs:'Plataforma de mensajería en Java Spring Boot con consola Next.js sobre las APIs oficiales de Meta y Telegram: conexiones, contactos con su consentimiento, plantillas, avisos, bandeja de conversaciones y costo de cada negocio al mes, con los datos de cada negocio separados. Hefesto y otros sistemas la usan por API.',
      detailEn:'Messaging platform built with Java Spring Boot and a Next.js console on the official Meta and Telegram APIs: connections, contacts with their consent, templates, notices, a conversation inbox and the monthly cost of each business, with the data of every business kept apart. Hefesto and other systems use it through its API.',
      noteEs:'WhatsApp, Messenger, Instagram y Telegram por API.',
      noteEn:'WhatsApp, Messenger, Instagram and Telegram through an API.',
      tags:['Meta APIs','WhatsApp','Spring Boot']},
    {id:'citizens',name:'Citizens',icon:'user',group:'platform',stage:'dev',slot:0,menu:false,footer:false,
      categoryEs:'API de datos · personas',categoryEn:'Data API · people',
      summaryEs:'Consulta de datos de una persona por su cédula ecuatoriana, para empresas con contrato.',
      summaryEn:'Lookup of a person’s data by Ecuadorian ID number, for companies under contract.',
      detailEs:'API en Python (FastAPI) y PostgreSQL con página, documentación y consola en Next.js. Cada empresa consulta con sus credenciales, recibe solo los datos de la API contratada y paga por consulta correcta. Hefesto la usa para llenar los datos de una persona al escribir su cédula. Está publicada en ecuapp.net/app-citizens-ec y tiene servidor MCP.',
      detailEn:'Python (FastAPI) and PostgreSQL API with a Next.js website, documentation and console. Each company queries with its own credentials, receives only the data of the API it contracted and pays per successful query. Hefesto uses it to fill in a person’s data from the ID number. It is published at ecuapp.net/app-citizens-ec and has an MCP server.',
      noteEs:'Datos de personas por cédula, con pago por consulta.',
      noteEn:'People data by ID number, paid per query.',
      tags:['API','FastAPI','MCP']},
    {id:'pymes',name:'Pymes',icon:'file',group:'platform',stage:'dev',slot:0,menu:false,footer:false,
      categoryEs:'API de datos · RUC',categoryEn:'Data API · companies',
      summaryEs:'Datos de un negocio ecuatoriano por su RUC: validez, estado, actividad y establecimientos.',
      summaryEn:'Data of an Ecuadorian business by its RUC: validity, status, activity and branches.',
      detailEs:'API en Python (FastAPI) y PostgreSQL con página, documentación y consola en Next.js. Valida un RUC y entrega los datos públicos del negocio, con pago por consulta correcta. Hefesto la usa para llenar los datos de clientes, proveedores y negocios al escribir su RUC. Está publicada en ecuapp.net/app-pymes-ec y tiene servidor MCP.',
      detailEn:'Python (FastAPI) and PostgreSQL API with a Next.js website, documentation and console. It validates a RUC and returns the public data of the business, paid per successful query. Hefesto uses it to fill in customers, suppliers and businesses from their RUC. It is published at ecuapp.net/app-pymes-ec and has an MCP server.',
      noteEs:'Datos de negocios por RUC, con pago por consulta.',
      noteEn:'Business data by RUC, paid per query.',
      tags:['API','FastAPI','MCP']},
    {id:'helios',name:'Helios',icon:'eye',group:'innovation',stage:'dev',slot:7,menu:true,footer:false,
      categoryEs:'Biometría · visión por computador',categoryEn:'Biometrics · computer vision',
      summaryEs:'Validación biométrica, prueba de vida y análisis de imágenes y vídeo.',
      summaryEn:'Biometric verification, liveness checks and image/video analysis.',
      detailEs:'Servicio FastAPI y consola Angular para extracción facial, validación de identidad, prueba de vida, detección de objetos y análisis de imágenes y vídeo. Se valida con datos sintéticos en entornos controlados antes de cualquier uso con personas reales.',
      detailEn:'FastAPI service and Angular console for face extraction, identity verification, liveness checks, object detection and image/video analysis. It is validated with synthetic data in controlled environments before any use with real people.',
      noteEs:'Validación con datos sintéticos en entornos controlados.',
      noteEn:'Validated with synthetic data in controlled environments.',
      tags:['Biometrics','FastAPI','Computer vision']},
    {id:'forcis',name:'Forcis',icon:'mic',group:'innovation',stage:'dev',slot:0,menu:false,footer:false,
      categoryEs:'IA · voz a texto',categoryEn:'AI · speech to text',
      summaryEs:'Conversión de audio a texto con reconocimiento de voz.',
      summaryEn:'Audio-to-text conversion with speech recognition.',
      detailEs:'Servicio en Python que convierte audio en texto con modelos de reconocimiento de voz como Whisper.',
      detailEn:'Python service that turns audio into text with speech-recognition models such as Whisper.',
      noteEs:'Transcripción con modelos como Whisper.',
      noteEn:'Transcription with models such as Whisper.',
      tags:['Speech to text','Whisper','Python']},
    {id:'poseidon',name:'Poseidon',icon:'speaker',group:'innovation',stage:'dev',slot:0,menu:false,footer:false,
      categoryEs:'IA · texto a voz',categoryEn:'AI · text to speech',
      summaryEs:'Conversión de texto a voz con síntesis neuronal.',
      summaryEn:'Text-to-speech conversion with neural synthesis.',
      detailEs:'Servicio en Python que convierte texto en audio con modelos TTS abiertos como Piper.',
      detailEn:'Python service that turns text into audio with open TTS models such as Piper.',
      noteEs:'Síntesis con modelos TTS abiertos como Piper.',
      noteEn:'Synthesis with open TTS models such as Piper.',
      tags:['Text to speech','Piper','Python']},
    {id:'loki',name:'Loki',icon:'wave',group:'innovation',stage:'dev',slot:0,menu:false,footer:false,
      categoryEs:'IA · clonación de voz',categoryEn:'AI · voice cloning',
      summaryEs:'Clonación de voz a partir de audios de ejemplo.',
      summaryEn:'Voice cloning from sample recordings.',
      detailEs:'Servicio en Python que clona una voz a partir de audios de ejemplo con modelos como XTTS u OpenVoice sobre PyTorch. Su uso requiere el consentimiento de la persona cuya voz se clona.',
      detailEn:'Python service that clones a voice from sample recordings with models such as XTTS or OpenVoice on PyTorch. It requires the consent of the person whose voice is cloned.',
      noteEs:'Modelos XTTS u OpenVoice sobre PyTorch.',
      noteEn:'XTTS or OpenVoice models on PyTorch.',
      tags:['Voice cloning','PyTorch','Python']},
    {id:'thot',name:'Thot',icon:'scan',group:'innovation',stage:'dev',slot:0,menu:false,footer:false,
      categoryEs:'IA · OCR de documentos',categoryEn:'AI · document OCR',
      summaryEs:'Reconocimiento de texto en imágenes y archivos PDF.',
      summaryEn:'Text recognition for images and PDF files.',
      detailEs:'Servicio en Python de OCR para imágenes y PDF con Tesseract o PaddleOCR, y extracción de contenido de PDF con PyMuPDF.',
      detailEn:'Python OCR service for images and PDFs using Tesseract or PaddleOCR, with PDF content extraction through PyMuPDF.',
      noteEs:'OCR con Tesseract o PaddleOCR y PyMuPDF.',
      noteEn:'OCR with Tesseract or PaddleOCR and PyMuPDF.',
      tags:['OCR','PDF','Python']},
    {id:'fitness',name:'Fitness',icon:'pulse',group:'innovation',stage:'dev',slot:0,menu:false,footer:false,
      categoryEs:'Wellness · visualización 3D',categoryEn:'Wellness · 3D visualization',
      summaryEs:'Experiencia mobile-first para mediciones, evolución corporal y avatar 3D.',
      summaryEn:'Mobile-first experience for measurements, body progress and a 3D avatar.',
      detailEs:'Frontend React/TypeScript y API FastAPI para registrar mediciones, visualizar la evolución corporal con un avatar 3D y explorar escenarios de hábitos y actividad. Las proyecciones son orientativas y no sustituyen un diagnóstico médico.',
      detailEn:'React/TypeScript frontend and FastAPI API to record measurements, visualize body progress with a 3D avatar and explore habit and activity scenarios. Projections are indicative and do not replace a medical diagnosis.',
      noteEs:'Mediciones, avatar 3D y escenarios de hábitos.',
      noteEn:'Measurements, 3D avatar and habit scenarios.',
      tags:['3D','Wellness','FastAPI']}
  ];

  const STAGES = {
    release: {es:'V1 cerrada', en:'V1 complete'},
    dev: {es:'En desarrollo', en:'In development'}
  };

  const SERVICES = [
    ['ai-build', 'Desarrollo con Mnemosine y agentes de IA', 'Development with Mnemosine and AI agents'],
    ['custom-software', 'Software a medida', 'Custom software'],
    ['b2b-api', 'API B2B', 'B2B API'],
    ['mcp-ai', 'MCP e IA aplicada', 'MCP and applied AI'],
    ['system-integration', 'Integración de sistemas', 'System integration'],
    ['custom-interface', 'Interfaz propia', 'Purpose-built interface'],
    ['modernization', 'Modernización', 'Modernization']
  ];

  const COPY = {
    es: {
      'skip':'Saltar al contenido','backTop':'Volver arriba','close':'Cerrar','menu.open':'Abrir menú','menu.close':'Cerrar menú',
      'theme.change':'Cambiar tema','theme.light':'Cambiar a tema claro','theme.dark':'Cambiar a tema oscuro',
      'toast.copied':'Copiado al portapapeles','toast.copyError':'No se pudo copiar automáticamente. Selecciona el texto manualmente.',

      'nav.products':'Productos','nav.platforms':'Servicios','nav.company':'Empresa','nav.developers':'Desarrolladores','nav.pricing':'Precios',
      'nav.contact':'Contacto','nav.status':'Estado','nav.cases':'Casos','nav.process':'Cómo construimos',

      'mega.eyebrow':'ECOSISTEMA ECUAPP','mega.title':'Una solución para cada reto.','mega.text':'Productos propios construidos con Mnemosine, cada uno con su versión publicada.','mega.link':'Ver todo el portafolio ↗',
      'mega.featureEyebrow':'PLATAFORMA CENTRAL','mega.featureText':'Analiza, prevé y previsualiza cada proyecto antes de construirlo.','mega.featureLink':'Ver cómo funciona ↗',
      'mega.platformEyebrow':'CAPACIDADES','mega.platformTitle':'Ingeniería para conectar procesos.','mega.platformText':'Servicios modulares para crear, integrar y evolucionar tecnología.',
      'mega.ai':'Desarrollo con agentes de IA','mega.aiDesc':'Proyectos a medida con Mnemosine','mega.custom':'Software a medida','mega.customDesc':'Aplicaciones y sistemas',
      'mega.apis':'APIs B2B y MCP','mega.apisDesc':'Conexión sistema a sistema','mega.modern':'Integración con lo existente','mega.modernDesc':'ERP, CRM y plataformas externas',
      'mega.statusEyebrow':'PORTAFOLIO','mega.status':'Estado de cada producto','mega.statusDesc':'Qué tiene V1 cerrada y qué está en desarrollo.','mega.statusLink':'Consultar estado ↗',

      'hero.kicker':'STARTUP ECUATORIANA · SOFTWARE A MEDIDA · AGENTES DE IA',
      'hero.titlePrefix':'Software a medida para tu operación.','hero.titleHighlight':'Diseñado antes de escribirse.',
      'hero.subtitle':'Somos una startup ecuatoriana que crea productos propios y desarrolla software para otras empresas. Con Mnemosine, nuestra plataforma de agentes de IA, analizamos y previsualizamos cada sistema —base de datos, backend y frontend— antes de construirlo.',
      'hero.primary':'Hablemos de tu proyecto','hero.secondary':'Conoce Mnemosine',
      'hero.meta1':'Software a medida','hero.meta2':'Agentes de IA · Mnemosine','hero.meta3':'APIs B2B · MCP',
      'hero.visual':'Diagrama interactivo del ecosistema EcuApp','hero.coreSub':'Impulsado por Mnemosine','hero.copy':'Copiar ejemplo',
      'hero.caption':'Productos propios y soluciones a medida, construidos sobre Mnemosine.',

      'trust.title':'PRINCIPIOS','trust.1':'Arquitectura con criterio','trust.2':'Seguridad desde el diseño','trust.3':'Evolución medible','trust.4':'Transparencia de alcance',

      'mnemo.eyebrow':'MNEMOSINE · LA TECNOLOGÍA CENTRAL DE ECUAPP',
      'mnemo.title':'Vemos tu software completo antes de escribir una línea de código.',
      'mnemo.text':'Mnemosine es la plataforma con la que EcuApp crea cada proyecto a medida. Sus agentes de IA trabajan sobre una memoria compartida del proyecto: analizan requisitos, prevén dependencias y riesgos, y previsualizan la base de datos, el backend y el frontend antes del desarrollo.',
      'mnemo.claim':'Los errores se detectan en el diseño, no en producción.',
      'mnemo.cta':'Construir mi proyecto con Mnemosine',
      'mnemo.p1':'Analiza','mnemo.p1d':'Requisitos, reglas, arquitectura y decisiones conectados en una sola memoria.',
      'mnemo.p2':'Prevé','mnemo.p2d':'Dependencias, bloqueos y riesgos visibles antes de asignar la primera tarea.',
      'mnemo.p3':'Previsualiza','mnemo.p3d':'Base de datos, backend y frontend revisados antes de construirlos.',
      'mnemo.tabs':'Vistas de Mnemosine',
      'mnemo.tab1':'Memoria','mnemo.tab2':'Ruta de trabajo','mnemo.tab3':'Base de datos','mnemo.tab4':'Contratos','mnemo.tab5':'Agentes de IA','mnemo.tab6':'Producción',
      'mnemo.step1':'Todo el proyecto, conectado.','mnemo.step1d':'Requisitos, arquitectura, tablas, reglas, pruebas y tareas forman un grafo que los agentes consultan antes de actuar.',
      'mnemo.step2':'Cada tarea, en el orden correcto.','mnemo.step2d':'Mnemosine ordena el trabajo por dependencias: primero lo que otras tareas necesitan y, entre lo disponible, lo que más trabajo desbloquea.',
      'mnemo.step3':'La base de datos, antes de la primera migración.','mnemo.step3d':'Tablas, campos y relaciones se revisan en un diagrama interactivo antes de escribir código.',
      'mnemo.step4':'Backend y frontend definidos por contrato.','mnemo.step4d':'Análisis, arquitectura, contratos de API, eventos y esquemas quedan documentados como parte del proyecto.',
      'mnemo.step5':'Agentes de IA que entregan cambios revisables.','mnemo.step5d':'Los agentes trabajan por MCP, API directa o de forma autónoma, y entregan cada tarea como un pull request con pruebas automáticas.',
      'mnemo.step6':'Un camino a producción medible.','mnemo.step6d':'Cada versión avanza por preparación, plan, desarrollo, verificación, ambientes y publicación, con criterios comprobables.',
      'mnemo.screen1':'Grafo de conocimiento','mnemo.screen2':'Ruta de trabajo por dependencias','mnemo.screen3':'Diagrama de base de datos','mnemo.screen4':'Arquitectura y contratos','mnemo.screen5':'Conexión de agentes','mnemo.screen6':'Camino a producción',
      'mnemo.connectLabel':'SE CONECTA CON','mnemo.connect2':'API directa','mnemo.connect3':'Agentes autónomos',

      'catalog.eyebrow':'PORTAFOLIO DE PRODUCTOS','catalog.title':'Productos propios, construidos con Mnemosine.',
      'catalog.text':'Cada producto avanza por versiones. Los que ya cerraron su V1 lo indican; el resto está en desarrollo.',
      'filter.label':'Filtrar productos','filter.all':'Todos','filter.business':'Gestión','filter.platform':'Plataformas','filter.innovation':'IA e innovación',
      'count':'productos','details':'Ver detalles','code':'Ver código','app.open':'Abrir en producción',

      'solutions.eyebrow':'SERVICIOS','solutions.title':'Construimos la pieza que tu operación necesita.',
      'solutions.text':'Partimos de tus flujos, sistemas y restricciones. Con Mnemosine previsualizamos cada pieza —interfaz, API, MCP o automatización— antes de construirla.',
      'service.1':'Software a medida','service.1d':'Aplicaciones y sistemas internos creados para tus procesos y reglas de negocio.',
      'service.2':'Desarrollo con agentes de IA','service.2d':'Proyectos planificados, previsualizados y construidos con Mnemosine y agentes de IA supervisados.',
      'service.3':'APIs B2B','service.3d':'Contratos y servicios para intercambiar datos entre tus sistemas y los de tus socios.',
      'service.4':'MCP e IA aplicada','service.4d':'Capacidades para herramientas y agentes autorizados, con permisos y alcance definidos.',
      'service.5':'Integración de sistemas','service.5d':'Adaptadores para ERP, CRM, servicios internos y plataformas de terceros.',
      'service.6':'Modernización y evolución','service.6d':'Mejoras graduales para mantener, ampliar y conectar la tecnología que ya utilizas.',
      'service.action':'Consultar este servicio ↗',

      'process.eyebrow':'CÓMO CONSTRUIMOS','process.title':'Cinco etapas, una sola memoria.',
      'process.text':'Cada proyecto recorre el mismo camino. Mnemosine conserva el contexto de una etapa a la siguiente, para que nada se pierda entre el diseño y el código.',
      'process.1':'Descubrir','process.1d':'Entendemos el negocio, los usuarios, los procesos y el problema real.','process.1m':'Requisitos y reglas entran a la memoria del proyecto.',
      'process.2':'Diseñar','process.2d':'Definimos producto, experiencia, arquitectura, datos y seguridad.','process.2m':'Base de datos, backend y frontend se previsualizan.',
      'process.3':'Construir','process.3d':'Desarrollamos frontend, backend, APIs e integraciones por módulos.','process.3m':'Agentes de IA siguen la ruta de trabajo por dependencias.',
      'process.4':'Validar','process.4d':'Probamos funcionalidad, rendimiento, accesibilidad y seguridad.','process.4m':'Cada entrega pasa por pruebas automáticas y criterios verificables.',
      'process.5':'Evolucionar','process.5d':'Medimos, aprendemos, mantenemos y añadimos nuevas capacidades.','process.5m':'La memoria conserva el contexto para cada nueva versión.',

      'story.eyebrow':'HEFESTO · V1 CERRADA','story.title':'Así toma forma un sistema hecho para operar.',
      'story.text':'Hefesto es nuestro ERP de gestión empresarial e inventario, construido con Mnemosine. Explora tres de sus vistas: operaciones, inventario e integraciones.',
      'story.tabs':'Vistas de Hefesto','story.tab1':'Vista general','story.tab2':'Inventario','story.tab3':'Integraciones',
      'story.detailKicker':'HEFESTO / OPERACIÓN COMERCIAL',
      'story.step1':'Una vista clara para cada tarea.','story.step1d':'Paneles y flujos que traducen el trabajo diario en una experiencia propia.',
      'story.step2':'Inventario conectado a la operación.','story.step2d':'Productos, existencias y movimientos dentro del contexto de cada sucursal.',
      'story.step3':'Conexiones pensadas para tu ecosistema.','story.step3d':'APIs B2B y webhooks para adaptar el intercambio de datos a cada sistema.',
      'story.screen1':'Mapa de operaciones','story.screen2':'Control de inventario','story.screen3':'Conexiones y webhooks',

      'brand.eyebrow':'QUIÉNES SOMOS · STARTUP ECUATORIANA','brand.title':'Pensamos como startup. Construimos con disciplina de ingeniería.',
      'brand.text':'EcuApp es una startup tecnológica de Ecuador. Creamos productos propios y desarrollamos software a medida para otras organizaciones, con Mnemosine como base de cada proyecto: velocidad para convertir ideas en producto y criterio para que ese producto pueda crecer.',
      'brand.factProducts':'productos propios','brand.factReleased':'con V1 cerrada','brand.factCountry':'startup de Ecuador','brand.factAiValue':'IA','brand.factAi':'en cada proyecto',
      'brand.missionLabel':'01 / MISIÓN','brand.mission':'Hacer que la tecnología responda a la operación real.',
      'brand.missionText':'Diseñamos soluciones digitales útiles, seguras e interoperables para resolver procesos, conectar sistemas y evolucionar con claridad.',
      'brand.visionLabel':'02 / VISIÓN','brand.vision':'Ser el socio de ingeniería que crece junto a cada empresa.',
      'brand.visionText':'Queremos que las organizaciones de Ecuador y la región nos elijan para adaptar, conectar y hacer evolucionar su ecosistema digital.',
      'brand.principlesLabel':'MENTALIDAD STARTUP','brand.principles':'Curiosidad · Velocidad · Criterio · Responsabilidad · Constancia',
      'founder.eyebrow':'FUNDADOR Y DESARROLLADOR',
      'founder.text':'Ingeniero de sistemas y máster en Inteligencia Artificial, con más de 8 años desarrollando software. Diseña y desarrolla cada producto de EcuApp, desde la arquitectura hasta la operación.',
      'founder.profile':'Ver perfil profesional',

      'dev.eyebrow':'INGENIERÍA PARA SISTEMAS Y EQUIPOS','dev.title':'Conecta personas, sistemas y agentes.',
      'dev.text':'Diseñamos APIs B2B, MCP e integraciones alrededor de tu arquitectura, tus permisos y tu operación.',
      'dev.b1':'Contratos y versiones explícitas','dev.b2':'Permisos definidos por caso de uso','dev.b3':'Interfaces que conviven con tus sistemas',
      'dev.docs':'Diseñar una integración','dev.tabs':'Ejemplos conceptuales de integración','dev.tabApi':'API B2B','dev.tabMcp':'MCP','dev.tabInterface':'Interfaz',
      'dev.sample':'Ejemplo conceptual','dev.copy':'Copiar ejemplo',
      'stack.eyebrow':'STACK TECNOLÓGICO','stack.title':'Elegimos la herramienta según el problema.',
      'stack.languages':'Lenguajes','stack.backend':'Backend y datos','stack.ai':'IA y agentes','stack.agents':'Agentes de IA',

      'status.eyebrow':'ESTADO DEL PORTAFOLIO','status.title':'Cada producto, en su versión real.',
      'status.text':'Un producto se marca con V1 cerrada cuando termina su primera versión. Hasta entonces, está en desarrollo.',
      'status.product':'Producto','status.stage':'Versión','status.note':'Enfoque actual',
      'status.summaryEyebrow':'RESUMEN','status.summaryTitle':'Productos con V1 cerrada','status.summaryText':'El resto del portafolio está en desarrollo y avanza con Mnemosine.',
      'status.reviewEyebrow':'ACTUALIZACIÓN','status.review':'Revisión: 23 dic 2026','status.reviewText':'La versión de cada producto se actualiza a medida que avanza su desarrollo.',
      'status.link':'Solicitar ficha técnica ↗',
      'status.footnote':'Las versiones describen el avance de ingeniería de cada producto, no su disponibilidad comercial. Los ejemplos de código son conceptuales, y no publicamos datos de clientes, uptime ni SLA sin un acuerdo y evidencia verificable.',

      'cases.eyebrow':'DISEÑO · INGENIERÍA · APRENDIZAJE','cases.title':'Decisiones de ingeniería detrás de cada producto.',
      'cases.text':'Retos reales y las decisiones técnicas con las que los resolvimos.',
      'case.0':'Mnemosine · Ingeniería con agentes de IA','case.0d':'Dar a los agentes de IA memoria, contexto y una ruta de trabajo verificable para construir software sin perder el hilo del proyecto.',
      'case.0a':'Grafo de memoria con requisitos, arquitectura, tablas, reglas y pruebas.','case.0b':'Tareas ordenadas por dependencias y entregadas como pull requests con CI.','case.0c':'Agentes conectados por MCP, API directa o modo autónomo; V1 cerrada.',
      'case.1':'Hefesto · Operación comercial','case.1d':'Unificar inventario, compras, ventas y controles operativos sin perder trazabilidad ni permisos por contexto de negocio.',
      'case.1a':'Frontend React/Vite y API Spring Boot sobre PostgreSQL.','case.1b':'Permisos por operación, negocio y sucursal.','case.1c':'V1 cerrada: catálogo, inventario, compras, ventas, roles y auditoría.',
      'case.2':'Helios · Visión por computador','case.2d':'Organizar servicios biométricos versionados con límites de uso, protección de datos y validaciones especializadas.',
      'case.2a':'FastAPI, worker de análisis y consola Angular.','case.2b':'Pruebas con material sintético y voluntarios internos con consentimiento.','case.2c':'En desarrollo, validado en entornos controlados.',
      'case.3':'Afrodita · Canales empresariales','case.3d':'Reunir WhatsApp, Messenger, Instagram y Telegram detrás de una sola API, con las reglas de cada canal en un solo lugar.',
      'case.3a':'Contratos y adaptadores intercambiables.','case.3b':'Aislamiento multi-tenant y resiliencia como criterios de diseño.','case.3c':'En desarrollo; Hefesto será su primer cliente.',
      'case.4':'Fitness · Experiencia y privacidad','case.4d':'Separar mediciones, cálculos y proyecciones, con privacidad por defecto y procesamiento local como principios de diseño.',
      'case.4a':'Frontend React/TypeScript y API FastAPI separados.','case.4b':'Contratos versionados y consentimiento.','case.4c':'En desarrollo: cuentas, avatar 3D y proyecciones.',

      'pricing.eyebrow':'MODALIDADES DE TRABAJO','pricing.title':'La inversión correcta empieza por entender el reto.',
      'pricing.text':'Cada proyecto tiene requisitos distintos. Definimos una modalidad y una propuesta después de comprender alcance, entorno, riesgos y responsabilidades operativas.',
      'pricing.1tag':'PRIMER PASO','pricing.1':'Exploración','pricing.1price':'A conversar','pricing.1d':'Para evaluar una idea, un producto o una integración antes de comprometer una implementación.',
      'pricing.1a':'Entendimiento del caso de uso','pricing.1b':'Revisión inicial de viabilidad','pricing.1c':'Recomendación de siguientes pasos','pricing.1cta':'Consultar modalidad ↗',
      'pricing.2tag':'PRODUCTO E INTEGRACIÓN','pricing.2':'Implementación','pricing.2price':'A cotizar','pricing.2d':'Para organizaciones que requieren software a medida, APIs, automatización o integración entre sistemas.',
      'pricing.2a':'Plan y previsualización con Mnemosine','pricing.2b':'Hitos, validación y documentación','pricing.2c':'Plan de soporte según contrato','pricing.2cta':'Solicitar propuesta ↗',
      'pricing.3tag':'EVOLUCIÓN CONTINUA','pricing.3':'Acompañamiento','pricing.3price':'Por acuerdo','pricing.3d':'Para productos que requieren mantenimiento, mejoras, observabilidad o evolución técnica.',
      'pricing.3a':'Backlog y prioridades compartidas','pricing.3b':'Mantenimiento y mejoras iterativas','pricing.3c':'Métricas acordadas según alcance','pricing.3cta':'Hablar con el equipo ↗',

      'contact.eyebrow':'HABLEMOS DE TU PROYECTO','contact.title':'Convirtamos un reto real en una solución útil.',
      'contact.text':'Cuéntanos qué quieres resolver. Revisaremos el contexto, el producto adecuado y los siguientes pasos posibles.',
      'contact.email':'Correo directo','contact.founder':'Fundador','contact.location':'Ecuador · Startup tecnológica',
      'form.title':'Iniciar una conversación','form.name':'Nombre','form.email':'Correo corporativo','form.company':'Organización','form.product':'Producto o servicio',
      'form.environment':'Entorno de interés','form.usecase':'Cuéntanos el caso de uso',
      'form.consent':'Acepto que EcuApp utilice estos datos para responder a mi solicitud. No incluyas contraseñas, tokens ni claves privadas.',
      'form.submit':'Preparar solicitud ↗','form.note':'Se abrirá tu aplicación de correo con un borrador listo para enviar.','form.feedback':'Se preparará un correo para que lo revises y envíes.',
      'form.namePlaceholder':'Nombre y apellido','form.emailPlaceholder':'nombre@empresa.com','form.companyPlaceholder':'Empresa (opcional)','form.usecasePlaceholder':'¿Qué proceso quieres resolver? ¿Qué sistemas participan?',
      'form.envDiscovery':'Exploración / asesoría','form.envSandbox':'Evaluación / sandbox','form.envImplementation':'Implementación','form.envSupport':'Soporte / evolución',
      'form.general':'Consulta general','form.services':'Servicios','form.products':'Productos EcuApp',

      'footer.tagline':'Startup ecuatoriana de software a medida, impulsada por Mnemosine.','footer.founder':'Fundada y desarrollada por',
      'footer.country':'Diseñado y desarrollado en Ecuador.','footer.company':'Empresa','footer.products':'Productos','footer.resources':'Recursos',
      'footer.about':'Quiénes somos','footer.allProducts':'Ver todos ↗','footer.founderLink':'Fundador','footer.startup':'Startup tecnológica ecuatoriana.','footer.rights':'Todos los derechos reservados.',

      'modal.stage':'Versión','modal.access':'Solicitar acceso de evaluación','modal.contact':'Consultar sobre este producto','modal.section':'Verlo en acción',

      'credentials.eyebrow':'ACCESO CONTROLADO','credentials.title':'Solicita acceso a un producto EcuApp.',
      'credentials.description':'La solicitud se revisa según el producto, la organización y el caso de uso. EcuApp confirmará las opciones disponibles. Nunca compartas contraseñas ni tokens por correo.',
      'credentials.email':'Correo corporativo','credentials.organization':'Organización','credentials.product':'Producto',
      'credentials.role':'Perfil de acceso solicitado','credentials.roleEvaluation':'Evaluación técnica','credentials.roleDeveloper':'Desarrollador / integración',
      'credentials.roleBusiness':'Usuario empresarial','credentials.rolePartner':'Socio / proveedor','credentials.purpose':'Propósito y alcance',
      'credentials.purposePlaceholder':'Describe qué necesitas evaluar o integrar. No incluyas secretos.',
      'credentials.consent':'Autorizo que EcuApp use estos datos para revisar y responder mi solicitud.',
      'credentials.submit':'Preparar solicitud de acceso','credentials.note':'Se abrirá un borrador de correo que podrás revisar antes de enviarlo.',
      'credentials.feedback':'Se preparará un correo para que lo revises y envíes.'
    },
    en: {
      'skip':'Skip to content','backTop':'Back to top','close':'Close','menu.open':'Open menu','menu.close':'Close menu',
      'theme.change':'Toggle theme','theme.light':'Switch to light theme','theme.dark':'Switch to dark theme',
      'toast.copied':'Copied to clipboard','toast.copyError':'Automatic copy failed. Select the text manually.',

      'nav.products':'Products','nav.platforms':'Services','nav.company':'Company','nav.developers':'Developers','nav.pricing':'Pricing',
      'nav.contact':'Contact','nav.status':'Status','nav.cases':'Cases','nav.process':'How we build',

      'mega.eyebrow':'ECUAPP ECOSYSTEM','mega.title':'A solution for every challenge.','mega.text':'Our own products, built with Mnemosine, each with its published version.','mega.link':'See the full portfolio ↗',
      'mega.featureEyebrow':'CORE PLATFORM','mega.featureText':'It analyzes, anticipates and previews every project before it is built.','mega.featureLink':'See how it works ↗',
      'mega.platformEyebrow':'CAPABILITIES','mega.platformTitle':'Engineering to connect operations.','mega.platformText':'Modular services to build, integrate and evolve technology.',
      'mega.ai':'Development with AI agents','mega.aiDesc':'Custom projects with Mnemosine','mega.custom':'Custom software','mega.customDesc':'Applications and systems',
      'mega.apis':'B2B APIs and MCP','mega.apisDesc':'System-to-system connections','mega.modern':'Integration with existing systems','mega.modernDesc':'ERP, CRM and third-party platforms',
      'mega.statusEyebrow':'PORTFOLIO','mega.status':'Status of every product','mega.statusDesc':'What has a complete V1 and what is in development.','mega.statusLink':'Check status ↗',

      'hero.kicker':'ECUADORIAN STARTUP · CUSTOM SOFTWARE · AI AGENTS',
      'hero.titlePrefix':'Custom software for your operations.','hero.titleHighlight':'Designed before it is written.',
      'hero.subtitle':'We are an Ecuadorian startup that builds its own products and develops software for other businesses. With Mnemosine, our AI-agent platform, we analyze and preview every system —database, backend and frontend— before building it.',
      'hero.primary':'Discuss your project','hero.secondary':'Meet Mnemosine',
      'hero.meta1':'Custom software','hero.meta2':'AI agents · Mnemosine','hero.meta3':'B2B APIs · MCP',
      'hero.visual':'Interactive diagram of the EcuApp ecosystem','hero.coreSub':'Powered by Mnemosine','hero.copy':'Copy example',
      'hero.caption':'Our own products and custom solutions, built on Mnemosine.',

      'trust.title':'PRINCIPLES','trust.1':'Thoughtful architecture','trust.2':'Security by design','trust.3':'Measurable evolution','trust.4':'Transparent scope',

      'mnemo.eyebrow':'MNEMOSINE · ECUAPP’S CORE TECHNOLOGY',
      'mnemo.title':'We see your whole software before writing a single line of code.',
      'mnemo.text':'Mnemosine is the platform EcuApp uses to build every custom project. Its AI agents work on a shared project memory: they analyze requirements, anticipate dependencies and risks, and preview the database, backend and frontend before development.',
      'mnemo.claim':'Errors are caught in design, not in production.',
      'mnemo.cta':'Build my project with Mnemosine',
      'mnemo.p1':'Analyzes','mnemo.p1d':'Requirements, rules, architecture and decisions connected in a single memory.',
      'mnemo.p2':'Anticipates','mnemo.p2d':'Dependencies, blockers and risks visible before the first task is assigned.',
      'mnemo.p3':'Previews','mnemo.p3d':'Database, backend and frontend reviewed before they are built.',
      'mnemo.tabs':'Mnemosine views',
      'mnemo.tab1':'Memory','mnemo.tab2':'Work route','mnemo.tab3':'Database','mnemo.tab4':'Contracts','mnemo.tab5':'AI agents','mnemo.tab6':'Production',
      'mnemo.step1':'The whole project, connected.','mnemo.step1d':'Requirements, architecture, tables, rules, tests and tasks form a graph that agents query before acting.',
      'mnemo.step2':'Every task, in the right order.','mnemo.step2d':'Mnemosine orders work by dependencies: first what other tasks need and, among what is available, what unblocks the most work.',
      'mnemo.step3':'The database, before the first migration.','mnemo.step3d':'Tables, fields and relations are reviewed in an interactive diagram before any code is written.',
      'mnemo.step4':'Backend and frontend defined by contract.','mnemo.step4d':'Analysis, architecture, API contracts, events and schemas are documented as part of the project.',
      'mnemo.step5':'AI agents that deliver reviewable changes.','mnemo.step5d':'Agents work through MCP, a direct API or autonomously, and deliver every task as a pull request with automated tests.',
      'mnemo.step6':'A measurable path to production.','mnemo.step6d':'Each version moves through preparation, plan, development, verification, environments and release, with verifiable criteria.',
      'mnemo.screen1':'Knowledge graph','mnemo.screen2':'Dependency-ordered work route','mnemo.screen3':'Database diagram','mnemo.screen4':'Architecture and contracts','mnemo.screen5':'Agent connection','mnemo.screen6':'Path to production',
      'mnemo.connectLabel':'CONNECTS WITH','mnemo.connect2':'Direct API','mnemo.connect3':'Autonomous agents',

      'catalog.eyebrow':'PRODUCT PORTFOLIO','catalog.title':'Our own products, built with Mnemosine.',
      'catalog.text':'Every product moves forward in versions. Those with a complete V1 say so; the rest are in development.',
      'filter.label':'Filter products','filter.all':'All','filter.business':'Management','filter.platform':'Platforms','filter.innovation':'AI & innovation',
      'count':'products','details':'View details','code':'View code','app.open':'Open production app',

      'solutions.eyebrow':'SERVICES','solutions.title':'We build the piece your operations need.',
      'solutions.text':'We start with your workflows, systems and constraints. With Mnemosine we preview every piece —interface, API, MCP or automation— before building it.',
      'service.1':'Custom software','service.1d':'Applications and internal systems built around your processes and business rules.',
      'service.2':'Development with AI agents','service.2d':'Projects planned, previewed and built with Mnemosine and supervised AI agents.',
      'service.3':'B2B APIs','service.3d':'Contracts and services for exchanging data across your systems and partners.',
      'service.4':'MCP and applied AI','service.4d':'Capabilities for authorized tools and agents, with defined scope and permissions.',
      'service.5':'System integration','service.5d':'Adapters for ERP, CRM, internal services and third-party platforms.',
      'service.6':'Modernization and evolution','service.6d':'Incremental improvements that maintain, extend and connect the technology you already use.',
      'service.action':'Ask about this service ↗',

      'process.eyebrow':'HOW WE BUILD','process.title':'Five stages, one memory.',
      'process.text':'Every project follows the same path. Mnemosine carries the context from one stage to the next, so nothing gets lost between design and code.',
      'process.1':'Discover','process.1d':'We understand the business, users, processes and the real problem.','process.1m':'Requirements and rules enter the project memory.',
      'process.2':'Design','process.2d':'We define product, experience, architecture, data and security.','process.2m':'Database, backend and frontend are previewed.',
      'process.3':'Build','process.3d':'We develop frontend, backend, APIs and integrations in modules.','process.3m':'AI agents follow the dependency-ordered work route.',
      'process.4':'Validate','process.4d':'We test functionality, performance, accessibility and security.','process.4m':'Every delivery passes automated tests and verifiable criteria.',
      'process.5':'Evolve','process.5d':'We measure, learn, maintain and add new capabilities.','process.5m':'The memory keeps the context for every new version.',

      'story.eyebrow':'HEFESTO · V1 COMPLETE','story.title':'A system takes shape around the work.',
      'story.text':'Hefesto is our business operations and inventory ERP, built with Mnemosine. Explore three of its views: operations, inventory and integrations.',
      'story.tabs':'Hefesto views','story.tab1':'Overview','story.tab2':'Inventory','story.tab3':'Integrations',
      'story.detailKicker':'HEFESTO / BUSINESS OPERATIONS',
      'story.step1':'A clear view for every task.','story.step1d':'Dashboards and flows turn day-to-day work into a purpose-built experience.',
      'story.step2':'Inventory connected to operations.','story.step2d':'Products, stock and movements in the context of each branch.',
      'story.step3':'Connections designed for your ecosystem.','story.step3d':'B2B APIs and webhooks adapt data exchange to each system.',
      'story.screen1':'Operations map','story.screen2':'Inventory controls','story.screen3':'Connections and webhooks',

      'brand.eyebrow':'WHO WE ARE · ECUADORIAN STARTUP','brand.title':'We think like a startup. We build with engineering discipline.',
      'brand.text':'EcuApp is a technology startup from Ecuador. We build our own products and develop custom software for other organizations, with Mnemosine at the core of every project: speed to turn ideas into products, and judgment so those products can grow.',
      'brand.factProducts':'own products','brand.factReleased':'with a complete V1','brand.factCountry':'startup from Ecuador','brand.factAiValue':'AI','brand.factAi':'in every project',
      'brand.missionLabel':'01 / MISSION','brand.mission':'Make technology respond to real operations.',
      'brand.missionText':'We design useful, secure and interoperable digital solutions to improve processes, connect systems and evolve with clarity.',
      'brand.visionLabel':'02 / VISION','brand.vision':'Be the engineering partner that grows with every business.',
      'brand.visionText':'We want organizations across Ecuador and the region to choose us to adapt, connect and evolve their digital ecosystem.',
      'brand.principlesLabel':'STARTUP MINDSET','brand.principles':'Curiosity · Speed · Judgment · Responsibility · Persistence',
      'founder.eyebrow':'FOUNDER AND DEVELOPER',
      'founder.text':'Systems engineer with a master’s degree in Artificial Intelligence and more than 8 years building software. Designs and develops every EcuApp product, from architecture to operations.',
      'founder.profile':'View professional profile',

      'dev.eyebrow':'ENGINEERING FOR SYSTEMS AND TEAMS','dev.title':'Connect people, systems and agents.',
      'dev.text':'We design B2B APIs, MCP and integrations around your architecture, permissions and operations.',
      'dev.b1':'Explicit contracts and versions','dev.b2':'Permissions scoped to each use case','dev.b3':'Interfaces that work alongside your systems',
      'dev.docs':'Design an integration','dev.tabs':'Conceptual integration examples','dev.tabApi':'B2B API','dev.tabMcp':'MCP','dev.tabInterface':'Interface',
      'dev.sample':'Conceptual example','dev.copy':'Copy example',
      'stack.eyebrow':'TECH STACK','stack.title':'We choose the tool for the problem.',
      'stack.languages':'Languages','stack.backend':'Backend and data','stack.ai':'AI and agents','stack.agents':'AI agents',

      'status.eyebrow':'PORTFOLIO STATUS','status.title':'Every product, at its real version.',
      'status.text':'A product is marked V1 complete when its first version is finished. Until then, it is in development.',
      'status.product':'Product','status.stage':'Version','status.note':'Current focus',
      'status.summaryEyebrow':'SUMMARY','status.summaryTitle':'Products with a complete V1','status.summaryText':'The rest of the portfolio is in development and moving forward with Mnemosine.',
      'status.reviewEyebrow':'UPDATE','status.review':'Reviewed: Dec 23, 2026','status.reviewText':'Each product’s version is updated as its development progresses.',
      'status.link':'Request a technical brief ↗',
      'status.footnote':'Versions describe each product’s engineering progress, not its commercial availability. Code samples are conceptual, and we do not publish client data, uptime or SLAs without an agreement and verifiable evidence.',

      'cases.eyebrow':'DESIGN · ENGINEERING · LEARNING','cases.title':'Engineering decisions behind every product.',
      'cases.text':'Real challenges and the technical decisions we used to solve them.',
      'case.0':'Mnemosine · Engineering with AI agents','case.0d':'Give AI agents memory, context and a verifiable work route so they can build software without losing track of the project.',
      'case.0a':'Memory graph with requirements, architecture, tables, rules and tests.','case.0b':'Tasks ordered by dependencies and delivered as pull requests with CI.','case.0c':'Agents connected through MCP, a direct API or autonomous mode; V1 complete.',
      'case.1':'Hefesto · Business operations','case.1d':'Bring inventory, purchasing, sales and operational controls together without losing traceability or contextual permissions.',
      'case.1a':'React/Vite frontend and Spring Boot API on PostgreSQL.','case.1b':'Permissions by operation, business and branch.','case.1c':'V1 complete: catalog, inventory, purchasing, sales, roles and audit.',
      'case.2':'Helios · Computer vision','case.2d':'Organize versioned biometric services with usage boundaries, data protection and specialist validations.',
      'case.2a':'FastAPI, analysis worker and Angular console.','case.2b':'Tests with synthetic material and consented internal volunteers.','case.2c':'In development, validated in controlled environments.',
      'case.3':'Afrodita · Business channels','case.3d':'Bring WhatsApp, Messenger, Instagram and Telegram behind a single API, with the rules of each channel in one place.',
      'case.3a':'Interchangeable contracts and adapters.','case.3b':'Multi-tenant isolation and resilience as design criteria.','case.3c':'In development; Hefesto will be its first client.',
      'case.4':'Fitness · Experience and privacy','case.4d':'Separate measurements, calculations and projections, with privacy by default and local processing as design principles.',
      'case.4a':'Separate React/TypeScript frontend and FastAPI API.','case.4b':'Versioned contracts and consent.','case.4c':'In development: accounts, 3D avatar and projections.',

      'pricing.eyebrow':'ENGAGEMENT MODELS','pricing.title':'The right investment starts with understanding the challenge.',
      'pricing.text':'Every project has different requirements. We define an engagement model and proposal after understanding scope, environment, risks and operational responsibilities.',
      'pricing.1tag':'FIRST STEP','pricing.1':'Discovery','pricing.1price':'Let’s discuss','pricing.1d':'For evaluating an idea, product or integration before committing to implementation.',
      'pricing.1a':'Use-case discovery','pricing.1b':'Initial feasibility review','pricing.1c':'Recommended next steps','pricing.1cta':'Ask about this model ↗',
      'pricing.2tag':'PRODUCT & INTEGRATION','pricing.2':'Implementation','pricing.2price':'Custom quote','pricing.2d':'For organizations requiring custom software, APIs, automation or systems integration.',
      'pricing.2a':'Planning and preview with Mnemosine','pricing.2b':'Milestones, validation and documentation','pricing.2c':'Support plan defined by contract','pricing.2cta':'Request a proposal ↗',
      'pricing.3tag':'CONTINUOUS EVOLUTION','pricing.3':'Ongoing partnership','pricing.3price':'By agreement','pricing.3d':'For products requiring maintenance, improvements, observability or technical evolution.',
      'pricing.3a':'Shared backlog and priorities','pricing.3b':'Maintenance and iterative improvements','pricing.3c':'Metrics agreed for each scope','pricing.3cta':'Talk to the team ↗',

      'contact.eyebrow':'LET’S DISCUSS YOUR PROJECT','contact.title':'Turn a real challenge into a useful solution.',
      'contact.text':'Tell us what you want to solve. We will review the context, the right product and possible next steps.',
      'contact.email':'Direct email','contact.founder':'Founder','contact.location':'Ecuador · Technology startup',
      'form.title':'Start a conversation','form.name':'Name','form.email':'Business email','form.company':'Organization','form.product':'Product or service',
      'form.environment':'Environment of interest','form.usecase':'Tell us about your use case',
      'form.consent':'I agree that EcuApp may use this information to respond to my request. Do not include passwords, tokens or private keys.',
      'form.submit':'Prepare request ↗','form.note':'Your email application will open with a draft ready to send.','form.feedback':'An email draft will be prepared for you to review and send.',
      'form.namePlaceholder':'First and last name','form.emailPlaceholder':'name@company.com','form.companyPlaceholder':'Company (optional)','form.usecasePlaceholder':'What process do you want to solve? Which systems are involved?',
      'form.envDiscovery':'Discovery / consulting','form.envSandbox':'Evaluation / sandbox','form.envImplementation':'Implementation','form.envSupport':'Support / evolution',
      'form.general':'General inquiry','form.services':'Services','form.products':'EcuApp products',

      'footer.tagline':'Ecuadorian custom-software startup, powered by Mnemosine.','footer.founder':'Founded and developed by',
      'footer.country':'Designed and developed in Ecuador.','footer.company':'Company','footer.products':'Products','footer.resources':'Resources',
      'footer.about':'Who we are','footer.allProducts':'View all ↗','footer.founderLink':'Founder','footer.startup':'Ecuadorian technology startup.','footer.rights':'All rights reserved.',

      'modal.stage':'Version','modal.access':'Request evaluation access','modal.contact':'Ask about this product','modal.section':'See it in action',

      'credentials.eyebrow':'CONTROLLED ACCESS','credentials.title':'Request access to an EcuApp product.',
      'credentials.description':'Requests are reviewed based on the product, organization and use case. EcuApp will confirm the available options. Never share passwords or tokens by email.',
      'credentials.email':'Business email','credentials.organization':'Organization','credentials.product':'Product',
      'credentials.role':'Requested access profile','credentials.roleEvaluation':'Technical evaluation','credentials.roleDeveloper':'Developer / integration',
      'credentials.roleBusiness':'Business user','credentials.rolePartner':'Partner / provider','credentials.purpose':'Purpose and scope',
      'credentials.purposePlaceholder':'Describe what you need to evaluate or integrate. Do not include secrets.',
      'credentials.consent':'I authorize EcuApp to use this information to review and respond to my request.',
      'credentials.submit':'Prepare access request','credentials.note':'An email draft will open for you to review before sending.',
      'credentials.feedback':'An email draft will be prepared for you to review and send.'
    }
  };

  let language = 'es';
  let activeFilter = 'all';
  let activeCredentialProduct = '';
  const storyState = {};
  const $ = (selector, root=document) => root.querySelector(selector);
  const $$ = (selector, root=document) => Array.from(root.querySelectorAll(selector));
  const t = key => (COPY[language] && COPY[language][key]) || COPY.es[key] || key;
  const localized = (product, field) => language === 'en' ? product[field + 'En'] : product[field + 'Es'];
  const stageLabel = product => STAGES[product.stage][language] || STAGES[product.stage].es;
  const escapeHtml = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));

  function productIcon(product) {
    return '<svg class="icon-svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><use href="#icon-' + (product.icon || 'grid') + '"></use></svg>';
  }
  function stagePill(product) {
    return '<span class="stage-pill stage-' + product.stage + '">' + stageLabel(product) + '</span>';
  }

  function safeStorageGet(key) {
    try { return window.localStorage.getItem(key); } catch (_) { return null; }
  }
  function safeStorageSet(key, value) {
    try { window.localStorage.setItem(key, value); } catch (_) { /* Storage can be blocked. */ }
  }
  function updateResponsiveTableLabels() {
    $$('.status-table').forEach(table => {
      const labels = $$('thead th', table).map(header => header.textContent.trim());
      $$('tbody tr', table).forEach(row => {
        $$('td', row).forEach((cell, index) => { cell.dataset.label = labels[index] || ''; });
      });
    });
  }

  function renderTranslations() {
    $$('[data-i18n]').forEach(node => {
      const key = node.dataset.i18n;
      if (COPY[language][key]) node.textContent = COPY[language][key];
    });
    $$('[data-i18n-placeholder]').forEach(node => {
      const key = node.dataset.i18nPlaceholder;
      if (COPY[language][key]) node.setAttribute('placeholder', COPY[language][key]);
    });
    $$('[data-i18n-aria]').forEach(node => {
      const key = node.dataset.i18nAria;
      if (COPY[language][key]) node.setAttribute('aria-label', COPY[language][key]);
    });
    document.documentElement.lang = language;
    const select = $('#language-select');
    if (select) select.value = language;
    const themeButton = $('.theme-toggle');
    if (themeButton) themeButton.setAttribute('aria-label', t(document.documentElement.dataset.theme === 'dark' ? 'theme.light' : 'theme.dark'));
    const menuButton = $('.mobile-menu-toggle');
    if (menuButton) menuButton.setAttribute('aria-label', t(menuButton.getAttribute('aria-expanded') === 'true' ? 'menu.close' : 'menu.open'));
    renderDiagram();
    renderProducts();
    renderMegaMenu();
    renderFooterProducts();
    renderStatusTable();
    renderStats();
    fillProductSelect();
    updateResponsiveTableLabels();
    syncInterfaceStory();
    syncCredentialHeading();
    if ($('#product-dialog')?.open && $('#product-dialog').dataset.product) openProduct($('#product-dialog').dataset.product, false);
  }
  function setLanguage(next) {
    if (!COPY[next]) return;
    language = next;
    safeStorageSet('ecuapp-language', next);
    renderTranslations();
  }

  function syncCredentialHeading() {
    const heading = $('#credentials-title');
    const product = PRODUCTS.find(item => item.id === activeCredentialProduct);
    if (!heading || !product) return;
    heading.textContent = language === 'en'
      ? 'Request evaluation access for ' + product.name + '.'
      : 'Solicita acceso de evaluación para ' + product.name + '.';
  }

  function codeLink(product, className) {
    if (!product.code) return '';
    return '<a class="' + className + '" href="' + escapeHtml(product.code) + '" target="_blank" rel="noopener">' + t('code') + ' ↗</a>';
  }

  function appLink(product, className) {
    if (!product.appUrl) return '';
    return '<a class="' + className + '" href="' + escapeHtml(product.appUrl) + '" target="_blank" rel="noopener noreferrer">' + t('app.open') + ' ↗</a>';
  }

  function productCard(product) {
    const productionLink = product.appUrl
      ? '<div class="product-repo-row">' + appLink(product, 'product-live-link') + '</div>'
      : '';
    return '<article class="product-card reveal" data-category="' + product.group + '">' +
      '<div class="product-card-top"><span class="product-logo" aria-hidden="true">' + productIcon(product) + '</span>' + stagePill(product) + '</div>' +
      '<span class="product-category">' + localized(product, 'category') + '</span><h3>' + product.name + '</h3><p>' + localized(product, 'summary') + '</p>' +
      '<div class="product-card-bottom"><small>' + product.tags.slice(0,3).join(' · ') + '</small>' + codeLink(product, 'product-code-link') +
      '<button class="product-detail-button" type="button" data-open-product="' + product.id + '">' + t('details') + ' ↗</button></div>' +
      productionLink + '</article>';
  }

  function renderDiagram() {
    const target = $('#network-nodes');
    if (!target) return;
    target.innerHTML = PRODUCTS.filter(product => product.slot > 0).sort((a, b) => a.slot - b.slot).map(product =>
      '<button class="network-node node-slot-' + product.slot + '" type="button" data-open-product="' + product.id + '" aria-label="' + product.name + ': ' + escapeHtml(localized(product, 'summary')) + '">' +
      '<span class="node-icon" aria-hidden="true">' + productIcon(product) + '</span><span><b>' + product.name + '</b><small>' + localized(product, 'category') + '</small></span></button>'
    ).join('');
  }

  function renderProducts() {
    const target = $('#product-grid');
    if (!target) return;
    const filtered = PRODUCTS.filter(product => activeFilter === 'all' || product.group === activeFilter);
    target.innerHTML = filtered.map(productCard).join('');
    $$('.filter-chip').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === activeFilter)));
    const count = $('#catalog-count');
    if (count) count.textContent = filtered.length + ' ' + t('count');
    observeReveals();
  }

  function renderMegaMenu() {
    const target = $('#mega-product-links');
    if (!target) return;
    target.innerHTML = PRODUCTS.filter(product => product.menu).map(product =>
      '<a href="#ecosistema" data-open-product="' + product.id + '"><span class="mega-icon">' + productIcon(product) + '</span>' +
      '<span><b>' + product.name + '</b><small>' + localized(product, 'category') + '</small></span></a>'
    ).join('');
    bindMegaMenuLinks();
  }

  function renderFooterProducts() {
    const target = $('#footer-products');
    if (!target) return;
    target.innerHTML = '<strong>' + t('footer.products') + '</strong>' +
      PRODUCTS.filter(product => product.footer).map(product => '<a href="#ecosistema" data-open-product="' + product.id + '">' + product.name + '</a>').join('') +
      '<a class="footer-all" href="#ecosistema">' + t('footer.allProducts') + '</a>';
  }

  function renderStatusTable() {
    const target = $('#status-rows');
    if (!target) return;
    const ordered = PRODUCTS.filter(product => product.stage === 'release').concat(PRODUCTS.filter(product => product.stage !== 'release'));
    target.innerHTML = ordered.map(product =>
      '<tr><td><button class="status-product" type="button" data-open-product="' + product.id + '">' + product.name + '</button></td>' +
      '<td>' + stagePill(product) + '</td><td>' + localized(product, 'note') + '</td></tr>'
    ).join('');
  }

  function renderStats() {
    const stats = {
      products: PRODUCTS.length,
      released: PRODUCTS.filter(product => product.stage === 'release').length
    };
    $$('[data-stat]').forEach(node => {
      if (stats[node.dataset.stat] !== undefined) node.textContent = String(stats[node.dataset.stat]);
    });
  }

  function fillProductSelect() {
    ['#request-product', '#credentials-product'].forEach(selector => {
      const select = $(selector);
      if (!select) return;
      const current = select.value;
      const serviceHtml = selector === '#request-product'
        ? '<optgroup label="' + t('form.services') + '">' + SERVICES.map(item => '<option value="' + item[0] + '">' + (language === 'en' ? item[2] : item[1]) + '</option>').join('') + '</optgroup>'
        : '';
      select.innerHTML = '<option value="General">' + t('form.general') + '</option>' + serviceHtml +
        '<optgroup label="' + t('form.products') + '">' + PRODUCTS.map(product => '<option value="' + product.name + '">' + product.name + '</option>').join('') + '</optgroup>';
      if ([...select.options].some(option => option.value === current)) select.value = current;
    });
  }

  function openProduct(id, show=true) {
    const product = PRODUCTS.find(item => item.id === id);
    const dialog = $('#product-dialog');
    if (!product || !dialog) return;
    dialog.dataset.product = id;
    const sectionLink = product.section ? '<a class="button button-outline" href="' + product.section + '" data-dialog-jump>' + t('modal.section') + ' ↗</a>' : '';
    const launchLink = appLink(product, 'button button-primary');
    const accessButtonClass = product.appUrl ? 'button button-outline' : 'button button-primary';
    $('#product-dialog-content').innerHTML =
      '<span class="eyebrow">' + localized(product, 'category') + '</span><h2 id="product-dialog-title"><span class="product-dialog-icon">' + productIcon(product) + '</span>' + product.name + '</h2>' +
      '<p>' + localized(product, 'detail') + '</p><div class="dialog-meta"><span>' + t('modal.stage') + ': ' + stageLabel(product) + '</span>' +
      product.tags.map(tag => '<span>' + tag + '</span>').join('') + '</div><div class="dialog-actions">' +
      launchLink + '<button class="' + accessButtonClass + '" type="button" data-open-credentials data-credential-product="' + product.id + '">' + t('modal.access') + ' ↗</button>' +
      '<a class="button button-outline" href="#contacto" data-dialog-jump>' + t('modal.contact') + ' ↗</a>' + sectionLink +
      codeLink(product, 'button button-outline') + '</div>';
    $$('[data-dialog-jump]', $('#product-dialog-content')).forEach(link => link.addEventListener('click', event => {
      event.preventDefault();
      dialog.close();
      document.querySelector(link.getAttribute('href'))?.scrollIntoView({behavior: motionOK ? 'smooth' : 'auto'});
    }));
    if (show && !dialog.open) dialog.showModal();
  }

  function closeMegaMenus() {
    $$('.nav-item.is-open').forEach(item => {
      item.classList.remove('is-open');
      $('.nav-trigger', item)?.setAttribute('aria-expanded', 'false');
    });
  }
  function bindMegaMenuLinks() {
    $$('.mega-menu a').forEach(link => {
      if (link.dataset.menuBound) return;
      link.dataset.menuBound = 'true';
      link.addEventListener('click', closeMegaMenus);
    });
  }
  function setupNavigation() {
    $$('.nav-trigger').forEach(trigger => trigger.addEventListener('click', event => {
      event.stopPropagation();
      const item = trigger.closest('.nav-item');
      const shouldOpen = !item.classList.contains('is-open');
      closeMegaMenus();
      if (shouldOpen) {
        item.classList.add('is-open');
        trigger.setAttribute('aria-expanded', 'true');
      }
    }));
    document.addEventListener('click', event => {
      if (!event.target.closest('.nav-item')) closeMegaMenus();
    });
    bindMegaMenuLinks();
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape') closeMegaMenus();
    });
    const menuButton = $('.mobile-menu-toggle');
    const mobile = $('#mobile-nav');
    menuButton?.addEventListener('click', () => {
      const open = mobile.classList.toggle('is-open');
      menuButton.setAttribute('aria-expanded', String(open));
      menuButton.setAttribute('aria-label', t(open ? 'menu.close' : 'menu.open'));
    });
    const closeMobileMenu = () => {
      mobile?.classList.remove('is-open');
      menuButton?.setAttribute('aria-expanded', 'false');
      menuButton?.setAttribute('aria-label', t('menu.open'));
    };
    $$('#mobile-nav a').forEach(link => link.addEventListener('click', closeMobileMenu));
    window.addEventListener('resize', () => {
      if (window.innerWidth > 1150) closeMobileMenu();
    });
  }

  function setupTheme() {
    const stored = safeStorageGet('ecuapp-theme');
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    const initial = stored || (prefersDark ? 'dark' : 'light');
    document.documentElement.dataset.theme = initial;
    const button = $('.theme-toggle');
    const glyph = $('.theme-glyph');
    function sync() {
      const dark = document.documentElement.dataset.theme === 'dark';
      if (glyph) glyph.textContent = dark ? '☾' : '☼';
      button?.setAttribute('aria-label', t(dark ? 'theme.light' : 'theme.dark'));
      $('meta[name="theme-color"]')?.setAttribute('content', dark ? '#07172e' : '#f7f4ea');
    }
    sync();
    button?.addEventListener('click', () => {
      document.documentElement.dataset.theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      safeStorageSet('ecuapp-theme', document.documentElement.dataset.theme);
      sync();
    });
  }

  function setupFilters() {
    $$('.filter-chip').forEach(button => button.addEventListener('click', () => {
      activeFilter = button.dataset.filter || 'all';
      renderProducts();
    }));
  }

  function setupDialogs() {
    const productDialog = $('#product-dialog');
    $('.dialog-close')?.addEventListener('click', () => productDialog?.close());
    productDialog?.addEventListener('click', event => {
      if (event.target === productDialog) productDialog.close();
    });
    const credentialsDialog = $('#credentials-dialog');
    $('.credentials-close')?.addEventListener('click', () => credentialsDialog?.close());
    credentialsDialog?.addEventListener('click', event => {
      if (event.target === credentialsDialog) credentialsDialog.close();
    });
    document.addEventListener('click', event => {
      const button = event.target.closest('[data-open-credentials]');
      if (!button || !credentialsDialog) return;
      const product = PRODUCTS.find(item => item.id === button.dataset.credentialProduct);
      const productSelect = $('#credentials-product');
      activeCredentialProduct = product ? product.id : '';
      if (product && productSelect) productSelect.value = product.name;
      syncCredentialHeading();
      closeMegaMenus();
      productDialog?.close();
      if (!credentialsDialog.open) credentialsDialog.showModal();
    });
  }

  const EXAMPLES = {
    request: 'POST https://api.example.invalid/v1/operations\nAuthorization: Bearer <access-token>\nContent-Type: application/json\n\n{\n  "operation": "inventory.sync",\n  "version": "v1"\n}',
    response: '{\n  "jsonrpc": "2.0",\n  "method": "tools/call",\n  "params": {\n    "name": "inventory_lookup",\n    "arguments": { "branch_id": "..." }\n  }\n}',
    policy: '{\n  "surface": "operations-console",\n  "roles": ["manager", "inventory"],\n  "modules": ["catalog", "branches", "orders"],\n  "system_of_record": "existing-erp"\n}'
  };
  const HERO_EXAMPLE = '{\n  "plan": "mnemosine",\n  "previsualizar": ["bd", "api", "ui"],\n  "canales": ["interfaz", "api_b2b", "mcp"]\n}';
  let activeExample = 'request';
  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(t('toast.copied'));
    } catch (_) {
      showToast(t('toast.copyError'));
    }
  }
  function setupCodeExamples() {
    const output = $('#code-sample');
    $$('.code-tab').forEach(button => button.addEventListener('click', () => {
      activeExample = button.dataset.example || 'request';
      $$('.code-tab').forEach(tab => tab.setAttribute('aria-selected', String(tab === button)));
      if (output) output.textContent = EXAMPLES[activeExample] || EXAMPLES.request;
    }));
    $('#copy-code')?.addEventListener('click', () => copyText(EXAMPLES[activeExample] || EXAMPLES.request));
    $('[data-copy-hero]')?.addEventListener('click', () => copyText(HERO_EXAMPLE));
  }

  let toastTimer = 0;
  function showToast(message) {
    const toast = $('#toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 2600);
  }

  function setupRequestForm() {
    const form = $('#request-form');
    if (!form) return;
    form.addEventListener('submit', event => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const data = new FormData(form);
      const subject = (language === 'en' ? 'EcuApp inquiry' : 'Consulta EcuApp') + ' — ' + data.get('product');
      const lines = [
        'Nombre / Name: ' + data.get('name'),
        'Email: ' + data.get('email'),
        'Organización / Organization: ' + (data.get('company') || '-'),
        'Producto / Product: ' + data.get('product'),
        'Entorno / Environment: ' + data.get('environment'),
        'Caso de uso / Use case:',
        data.get('usecase'),
        '',
        'Consentimiento registrado en el borrador / Consent indicated in draft: yes',
        'No incluir credenciales, contraseñas, tokens ni claves privadas / Do not include secrets.'
      ];
      $('#form-feedback').textContent = t('form.feedback');
      window.location.href = 'mailto:ecuappmail@gmail.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(lines.join('\n'));
    });
  }

  const motionOK = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let revealObserver = null;
  const pointerEnhancedElements = new WeakSet();
  function setupPointerEnhancements(root = document) {
    if (!motionOK || !window.matchMedia('(pointer:fine)').matches) return;
    const cards = root.querySelectorAll('.product-card, .service-card, .case-card, .pricing-card, .status-card, .process-step, .mnemosine-pillar');
    cards.forEach(card => {
      if (pointerEnhancedElements.has(card)) return;
      pointerEnhancedElements.add(card);
      card.addEventListener('pointermove', event => {
        if (event.pointerType === 'touch') return;
        const rect = card.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const x = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
        const y = Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height));
        card.style.setProperty('--spot-x', (x * 100).toFixed(1) + '%');
        card.style.setProperty('--spot-y', (y * 100).toFixed(1) + '%');
        card.style.setProperty('--tilt-x', ((x - .5) * 3.2).toFixed(2) + 'deg');
        card.style.setProperty('--tilt-y', ((.5 - y) * 2.4).toFixed(2) + 'deg');
        card.classList.add('is-pointer-active');
      });
      card.addEventListener('pointerleave', () => {
        card.style.setProperty('--tilt-x', '0deg');
        card.style.setProperty('--tilt-y', '0deg');
        card.classList.remove('is-pointer-active');
      });
      card.addEventListener('blur', () => {
        card.style.setProperty('--tilt-x', '0deg');
        card.style.setProperty('--tilt-y', '0deg');
      }, true);
    });
  }

  function observeReveals() {
    setupPointerEnhancements(document);
    const elements = $$('.reveal:not([data-reveal-ready])');
    if (!elements.length) return;
    elements.forEach(element => element.dataset.revealReady = 'true');
    if (!('IntersectionObserver' in window) || !motionOK) {
      elements.forEach(element => element.classList.add('is-visible'));
      return;
    }
    if (!revealObserver) {
      revealObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      }, {threshold: 0.12, rootMargin: '0px 0px -35px 0px'});
    }
    elements.forEach(element => revealObserver.observe(element));
  }

  /* Tabbed screenshot stories (Mnemosine and Hefesto). Each [data-interface-story] keeps its own state. */
  function syncInterfaceStory() {
    $$('[data-interface-story]').forEach(story => {
      const name = story.dataset.interfaceStory;
      const steps = $$('[data-story-step]', story);
      const active = steps.find(step => step.dataset.storyStep === storyState[name]) || steps[0];
      if (!active) return;
      storyState[name] = active.dataset.storyStep;
      steps.forEach(step => {
        const selected = step === active;
        step.classList.toggle('is-active', selected);
        step.setAttribute('aria-selected', String(selected));
      });
      const title = $('[data-story-title]', story);
      const text = $('[data-story-text]', story);
      const caption = $('[data-story-caption]', story);
      const number = $('[data-story-number]', story);
      const image = $('[data-story-image]', story);
      if (title) title.textContent = t(active.dataset.titleKey);
      if (text) text.textContent = t(active.dataset.textKey);
      if (caption) caption.textContent = t(active.dataset.caption);
      if (number) number.textContent = String(steps.indexOf(active) + 1).padStart(2, '0');
      if (image) image.alt = language === 'en' ? active.dataset.altEn : active.dataset.altEs;
      $('[role="tabpanel"]', story)?.setAttribute('aria-labelledby', active.id);
    });
  }

  function setupInterfaceStory() {
    $$('[data-interface-story]').forEach(story => {
      const name = story.dataset.interfaceStory;
      const steps = $$('[data-story-step]', story);
      const image = $('[data-story-image]', story);
      if (!steps.length || !image) return;
      steps.forEach((step, index) => {
        step.addEventListener('click', () => {
          if (step.dataset.storyStep === storyState[name]) return;
          image.classList.remove('screen-transition');
          void image.offsetWidth;
          image.src = step.dataset.screen;
          image.classList.add('screen-transition');
          storyState[name] = step.dataset.storyStep;
          syncInterfaceStory();
        });
        step.addEventListener('keydown', event => {
          let nextIndex = index;
          if (event.key === 'ArrowRight' || event.key === 'ArrowDown') nextIndex = (index + 1) % steps.length;
          else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') nextIndex = (index + steps.length - 1) % steps.length;
          else if (event.key === 'Home') nextIndex = 0;
          else if (event.key === 'End') nextIndex = steps.length - 1;
          else return;
          event.preventDefault();
          steps[nextIndex].focus();
          steps[nextIndex].click();
        });
      });
    });
    syncInterfaceStory();
  }

  function setupServiceRequests() {
    document.addEventListener('click', event => {
      const link = event.target.closest('[data-request-service]');
      if (!link) return;
      const select = $('#request-product');
      if (select && [...select.options].some(option => option.value === link.dataset.requestService)) {
        select.value = link.dataset.requestService;
      }
    });
  }

  function setupScrollEffects() {
    const header = $('.site-header');
    const progress = $('.scroll-progress');
    const backTop = $('.back-to-top');
    let scheduled = false;
    function update() {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (progress) progress.style.width = (max > 0 ? Math.min(100, scrollTop / max * 100) : 0) + '%';
      header?.classList.toggle('is-scrolled', scrollTop > 12);
      backTop?.classList.toggle('is-visible', scrollTop > 650);
      const heroVisual = $('.hero-visual');
      if (heroVisual && motionOK && scrollTop < 1000) heroVisual.style.setProperty('--hero-scroll', (-scrollTop * .035).toFixed(2) + 'px');
      scheduled = false;
    }
    window.addEventListener('scroll', () => {
      if (!scheduled) {
        scheduled = true;
        window.requestAnimationFrame(update);
      }
    }, {passive:true});
    update();
    backTop?.addEventListener('click', () => window.scrollTo({top:0, behavior:motionOK ? 'smooth' : 'auto'}));

    const navLinks = $$('.desktop-nav a[href^="#"], .mobile-nav a[href^="#"]');
    const sections = ['mnemosine','ecosistema','soluciones','proceso','hefesto','nosotros','desarrolladores','estado','casos','precios','contacto'].map(id => document.getElementById(id)).filter(Boolean);
    if ('IntersectionObserver' in window && sections.length) {
      const activeObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          navLinks.forEach(link => {
            const active = link.getAttribute('href') === '#' + entry.target.id;
            if (active) link.setAttribute('aria-current','location');
            else if (link.hasAttribute('aria-current')) link.removeAttribute('aria-current');
          });
        });
      }, {rootMargin:'-25% 0px -65% 0px',threshold:0});
      sections.forEach(section => activeObserver.observe(section));
    }
    if (motionOK && window.matchMedia('(pointer:fine)').matches) {
      const visual = $('.hero-visual');
      visual?.addEventListener('pointermove', event => {
        const rect = visual.getBoundingClientRect();
        const x = ((event.clientX - rect.left) / rect.width - .5) * 2;
        const y = ((event.clientY - rect.top) / rect.height - .5) * 2;
        visual.style.setProperty('--pointer-x', (x * 4).toFixed(2) + 'px');
        visual.style.setProperty('--pointer-y', (y * 3).toFixed(2) + 'px');
      });
      visual?.addEventListener('pointerleave', () => {
        visual.style.setProperty('--pointer-x','0px');
        visual.style.setProperty('--pointer-y','0px');
      });
    }
  }

  function setupCredentialRequests() {
    const form = $('#credentials-form');
    if (!form) return;
    form.addEventListener('submit', event => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const data = new FormData(form);
      const subject = (language === 'en' ? 'Access request' : 'Solicitud de acceso') + ' — ' + data.get('product');
      const body = [
        'Email: ' + data.get('email'),
        'Organization: ' + data.get('organization'),
        'Product: ' + data.get('product'),
        'Requested profile: ' + data.get('role'),
        'Purpose and scope:',
        data.get('purpose'),
        '',
        'Consent: yes',
        'No passwords, API keys, private keys or access tokens are included.'
      ].join('\n');
      $('#credentials-feedback').textContent = t('credentials.feedback');
      window.location.href = 'mailto:ecuappmail@gmail.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    });
  }

  function setupProductEvents() {
    document.addEventListener('click', event => {
      const button = event.target.closest('[data-open-product]');
      if (!button) return;
      if (button.tagName === 'A') event.preventDefault();
      closeMegaMenus();
      openProduct(button.dataset.openProduct);
    });
  }

  function init() {
    language = safeStorageGet('ecuapp-language') || 'es';
    if (!COPY[language]) language = 'es';
    setupTheme();
    setupNavigation();
    setupFilters();
    setupDialogs();
    setupCodeExamples();
    setupRequestForm();
    setupCredentialRequests();
    setupServiceRequests();
    setupProductEvents();
    setupInterfaceStory();
    setupScrollEffects();
    $('#language-select')?.addEventListener('change', event => setLanguage(event.target.value));
    const year = $('#year');
    if (year) year.textContent = String(new Date().getFullYear());
    renderTranslations();
    observeReveals();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, {once:true});
  else init();
})();
