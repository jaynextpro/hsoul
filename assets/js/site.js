/* Heissel · sitio web. Navegación entre páginas, proyectos, visor de imágenes y contacto. */
(function () {
  'use strict';

  var IMG = 'assets/img/portafolio/';
  var CATS = { branding: 'Identidad visual', social: 'Redes sociales', wide: 'Publicidad y campañas', invites: 'Invitaciones digitales' };

  /* ---------- Proyectos ----------
     Textos: info.docx (rol, periodo y descripción). Imágenes: carpeta “sitio web h”.
     cover / banner: [archivo, ancho, alto]  ·  bpos: encuadre del banner cuando la franja se recorta (celular)
     pieces: [archivo, disposición, ancho, alto, descripción]  ·  disposición: 'f' ancho completo, 'm2' / 'm3' columnas */
  var PROJECTS = [
    { id: 'crepabell', name: 'Crêpabell', cat: 'branding', tint: '#fdeef3', sub: 'Rebranding e identidad visual', period: '2025', role: 'Diseñadora gráfica y de identidad visual',
      cover: ["portada.jpg", 1400, 1050], banner: ["banner.jpg", 2400, 1000],
      desc: 'Desarrollé desde cero la nueva identidad visual de Crêpabell, dando paso a una renovación completa de la marca que incluyó la creación de un nuevo logotipo, el cambio de nombre y la definición de una dirección estética más actual. A partir de las ideas iniciales de la clienta, exploramos distintas propuestas cromáticas hasta encontrar una paleta que conectara mejor con el concepto del negocio y su producto principal: las crepas. El resultado fue una identidad renovada, con personalidad propia y una imagen mucho más alineada con la esencia que se buscaba transmitir.',
      pieces: [
        ['logo-principal.jpg', 'f', 2000, 1502, 'Logotipo principal de Crêpabell'],
        ['logo-secundario.jpg', 'm2', 1600, 1201, 'Logotipo secundario'],
        ['mascota-1.webp', 'm3', 1063, 1300, 'Mascota de Crêpabell'],
        ['mascota-2.jpg', 'm3', 1300, 1300, 'Mascota sobre fondo rosa claro'],
        ['mascota-3.jpg', 'm3', 1300, 1300, 'Mascota sobre fondo rosa'],
        ['sticker-crepa.webp', 'm3', 1173, 1300, 'Sticker: crepa con corazón'],
        ['sticker-mano.webp', 'm3', 539, 1300, 'Sticker: mano'],
        ['sticker-gorro.webp', 'm3', 1300, 1275, 'Sticker: gorro'],
        ['delantal-1.jpg', 'm2', 1068, 1600, 'Delantal con el logotipo'],
        ['delantal-2.jpg', 'm2', 1281, 1600, 'Delantal con la mascota'],
        ['empaque.jpg', 'm2', 1600, 1067, 'Empaque para crepas'],
        ['rotulo.jpg', 'm2', 1600, 1200, 'Rótulo del local'],
        ['paleta-aplicada.jpg', 'f', 2000, 1502, 'Paleta de color y significado de cada tono']
      ] },
    { id: 'key', name: 'Key Landscaping', cat: 'branding', tint: '#eef5e3', sub: 'Rediseño de logotipo y tarjeta de presentación', period: '2026', role: 'Diseñadora gráfica',
      cover: ["portada.jpg", 1400, 1050], banner: ["banner.jpg", 2400, 1000],
      desc: 'Realicé el rediseño del logotipo de Key Landscaping, renovando su propuesta visual mediante una selección de colores más acorde con el sector de la empresa y los servicios que ofrece. La intención fue conseguir una imagen más actual, coherente y representativa de su actividad comercial. Como parte de esta renovación, también diseñé una tarjeta de presentación que trasladara la nueva identidad a un formato corporativo, manteniendo unidad visual y profesionalismo en cada detalle.',
      pieces: [
        ['logo.jpg', 'f', 2000, 2000, 'Logotipo de Key Landscaping'],
        ['icono.jpg', 'm2', 1600, 1600, 'Ícono del trébol'],
        ['icono-fondo-verde.jpg', 'm2', 1600, 1600, 'Ícono sobre verde oscuro'],
        ['tipografia.jpg', 'm2', 1600, 1600, 'Tipografías de la marca'],
        ['paleta-de-color.jpg', 'm2', 957, 1600, 'Paleta de color'],
        ['tarjeta-diseno.jpg', 'm2', 1103, 689, 'Diseño de la tarjeta de presentación'],
        ['tarjeta-mockup.jpg', 'm2', 1600, 1200, 'Tarjetas de presentación impresas'],
        ['gorra.jpg', 'm2', 1600, 1200, 'Gorra con el logotipo'],
        ['camiseta.jpg', 'm2', 1600, 1200, 'Camiseta de uniforme'],
        ['polo.jpg', 'm2', 1600, 1417, 'Camisa polo con el logotipo'],
        ['van.jpg', 'm2', 1600, 1600, 'Rotulación de vehículo']
      ] },
    { id: 'devcore', name: 'DevCore Solutions', cat: 'branding', tint: '#e7eee8', sub: 'Identidad visual', period: '2026', role: 'Diseñadora gráfica',
      cover: ["portada.jpg", 1400, 1050], banner: ["banner.jpg", 2400, 1000],
      desc: 'Desarrollé desde cero la identidad visual de DevCore Solutions, un proyecto académico vinculado al área de ingeniería en sistemas y desarrollo de software. Con libertad creativa para explorar el concepto, diseñé un logotipo que representara el enfoque tecnológico del proyecto, buscando construir una imagen moderna y profesional. Además, desarrollé mockups para presentar visualmente la propuesta y mostrar cómo podía aplicarse la identidad en diferentes soportes, dando mayor coherencia y presencia a la marca.',
      pieces: [
        ['logo.jpg', 'f', 2000, 1503, 'Logotipo de DevCore Solutions'],
        ['icono.jpg', 'm2', 1600, 1203, 'Ícono de la marca'],
        ['paleta-y-tipografia.jpg', 'm2', 1600, 1208, 'Colores y tipografía'],
        ['sitio-web.jpg', 'f', 2000, 1500, 'Sitio web en laptop'],
        ['camiseta.jpg', 'm3', 1300, 1300, 'Camiseta con el logotipo'],
        ['sudadera.jpg', 'm3', 1300, 867, 'Sudadera con el logotipo'],
        ['gafete.jpg', 'm3', 975, 1300, 'Gafete de identificación']
      ] },
    { id: 'chuchos', name: 'Chucho’s', cat: 'social', tint: '#e8ecfb', sub: 'Redes sociales y fotografía', period: 'Abril 2025 – febrero 2026', role: 'Diseñadora gráfica y community manager',
      cover: ["portada.jpg", 1400, 1050], banner: ["banner.jpg", 2400, 1000],
      desc: 'Me encargué de dar vida a la comunicación visual y digital de Chucho’s, combinando el diseño gráfico con la gestión de sus redes sociales y la creación de contenido. Mi participación también se extendió a la dirección de sesiones fotográficas, donde coordiné la parte creativa para conseguir imágenes que reflejaran la esencia de la marca y ayudaran a presentar sus productos de una manera atractiva. Una experiencia en la que pude involucrarme en distintas etapas de la construcción de contenido, desde la idea creativa hasta su presentación en plataformas digitales.',
      pieces: [
        ['logo.jpg', 'm2', 1600, 1200, 'Logotipo de Chucho’s'],
        ['logo-secundario.jpg', 'm2', 1600, 1200, 'Logotipo secundario: la mascota'],
        ['post-combo.jpg', 'm3', 900, 1300, 'Post: ¡Combo! Hot-dog + papas + bebida'],
        ['post-producto.jpg', 'm3', 948, 1300, 'Post: fotografía de producto'],
        ['post-aguacatero.jpg', 'm3', 952, 1300, 'Post: El Aguacatero'],
        ['historia-mama-come-gratis.jpg', 'm3', 731, 1300, 'Historia: Mamá come gratis'],
        ['historia-encuesta.jpg', 'm3', 731, 1300, 'Historia: responde nuestra encuesta'],
        ['historia-miercoles-jueves.jpg', 'm3', 731, 1300, 'Historia: miércoles y jueves'],
        ['historia-menu.jpg', 'm3', 731, 1300, 'Historia: menú de hot-dogs'],
        ['historia-seis-chuchos.jpg', 'm3', 731, 1300, 'Historia: “Yo con seis chuchos”'],
        ['historia-segundo-hot-dog.jpg', 'm3', 731, 1300, 'Historia: el segundo hot-dog a mitad de precio'],
        ['telefono-1.webp', 'm2', 1206, 1600, 'Publicación vista en teléfono'],
        ['telefono-2.webp', 'm2', 1341, 1600, 'Publicación vista en teléfono'],
        ['foto-1.jpg', 'm3', 867, 1300, 'Sesión fotográfica: clienta en el local'],
        ['foto-2.jpg', 'm3', 867, 1300, 'Sesión fotográfica: producto'],
        ['foto-3.jpg', 'm3', 867, 1300, 'Sesión fotográfica: producto'],
        ['foto-4.jpg', 'm3', 867, 1300, 'Sesión fotográfica: producto'],
        ['foto-5.jpg', 'm3', 867, 1300, 'Sesión fotográfica: producto'],
        ['foto-6.jpg', 'm3', 867, 1300, 'Sesión fotográfica: combo']
      ] },
    { id: 'hospital', name: 'Hospital San Francisco', cat: 'social', tint: '#e7edf8', sub: 'Comunicación visual institucional', period: 'Septiembre 2026', role: 'Diseñadora gráfica',
      cover: ["portada.jpg", 1400, 1050], banner: ["banner.jpg", 2400, 1000],
      desc: 'Colaboré en la comunicación visual del Hospital San Francisco mediante el diseño de una pieza gráfica para anunciar oportunidades laborales. Una experiencia enfocada en crear soluciones gráficas funcionales para mejorar la comunicación entre la institución y su comunidad.',
      pieces: [
        ['vacantes-1.jpg', 'f', 2000, 1500, 'Carrusel de vacantes en Instagram'],
        ['vacantes-2.jpg', 'f', 2000, 1500, 'Carrusel de vacantes en Instagram'],
        ['vacante-medico-residente.webp', 'm2', 1205, 1600, 'Publicación en Instagram: vacante de médico residente'],
        ['logo.jpg', 'm2', 1600, 1200, 'Logotipo del Hospital San Francisco']
      ] },
    { id: 'jaguar', name: 'Jaguar Power', cat: 'social', tint: '#e6ecfa', sub: 'Lubricentro / Carwash', period: 'Mayo – junio 2026', role: 'Community manager y diseñadora gráfica',
      cover: ["portada.jpg", 1400, 1050], banner: ["banner.jpg", 1774, 739],
      desc: 'Gestión de redes sociales y creación de contenido digital para fortalecer la presencia de Jaguar Power y conectar con su comunidad. Desarrollo de propuestas visuales y publicaciones creativas enfocadas en comunicar la esencia de la marca, destacar sus diferentes servicios y mantener una presencia digital atractiva y coherente.',
      pieces: [
        ['post-horarios.jpg', 'm2', 1280, 1600, 'Post: horarios de atención'],
        ['post-llantas.jpg', 'm2', 1280, 1600, 'Post: promoción de llantas'],
        ['historia-servicio-rapido.jpg', 'm3', 731, 1300, 'Historia: servicio rápido'],
        ['historia-ya-conoces.jpg', 'm3', 731, 1300, 'Historia: ¿ya conoces todo lo que hay en Jaguar Power?'],
        ['historia-horarios.jpg', 'm3', 731, 1300, 'Historia: horarios de atención'],
        ['historia-taller.jpg', 'm3', 732, 1300, 'Historia: el taller ya está activo'],
        ['historia-carwash.jpg', 'm3', 732, 1300, 'Historia: carwash'],
        ['historia-carwash-2.jpg', 'm3', 731, 1300, 'Historia: dale el cuidado que tu carro merece'],
        ['telefono-post.webp', 'm2', 1404, 1600, 'Publicación vista en teléfono'],
        ['reels.webp', 'm2', 1341, 1600, 'Reels en el perfil'],
        ['tiktok.webp', 'm2', 1341, 1600, 'Perfil de TikTok'],
        ['tiktok-2.webp', 'm2', 1341, 1600, 'Perfil de TikTok']
      ] },
    { id: 'lorena', name: 'Distribuidora Lorena Millos', cat: 'social', tint: '#fdf0e2', sub: 'Gestión de redes sociales', period: 'Mayo – junio 2026', role: 'Community manager y diseñadora gráfica',
      cover: ["portada.jpg", 1400, 1050], banner: ["banner.jpg", 2400, 1000],
      desc: 'Me encargué de la gestión de redes sociales de Distribuidora Lorena Millos, trabajando en la adaptación del contenido proporcionado por la franquicia para convertirlo en publicaciones atractivas y alineadas con la identidad de la marca. Desarrollé diseños gráficos, piezas promocionales y reels para sus plataformas digitales, buscando presentar sus productos de una manera dinámica, mantener activa la comunicación con su comunidad y darle coherencia visual a su presencia en redes.',
      pieces: [
        ['post-donas.jpg', 'm3', 1093, 1300, 'Post: donas para llevar'],
        ['post-pasteles.jpg', 'm3', 1088, 1300, 'Post: pasteles de línea'],
        ['post-dia-del-padre.jpg', 'm3', 1094, 1300, 'Post: el mejor es papá'],
        ['post-torreja.jpg', 'm2', 1207, 1600, 'Post: torreja rellena'],
        ['post-remojo.jpg', 'm2', 1080, 1080, 'Post: pastel remojo tradicional'],
        ['historia-dia-del-padre.jpg', 'm3', 732, 1300, 'Historia: ya casi es el Día del Padre'],
        ['historia-pan-para-llevar.webp', 'm3', 977, 1300, 'Historia vista en teléfono'],
        ['historia-pan.webp', 'm3', 1027, 1300, 'Historia vista en teléfono'],
        ['historia-calle.webp', 'm2', 1264, 1600, 'Historia vista en teléfono'],
        ['historia-el-mejor-es-papa.webp', 'm2', 1264, 1600, 'Historia vista en teléfono']
      ] },
    { id: 'valle', name: 'Valle Santa Fe', cat: 'wide', tint: '#e9f0e4', sub: 'Publicidad inmobiliaria', period: '2026', role: 'Diseñadora gráfica',
      cover: ["portada.jpg", 1400, 1050], banner: null,
      desc: 'Desarrollé piezas gráficas para Valle Santa Fe a partir de imágenes de renders proporcionadas por el cliente, encargándome de transformar ese material visual en propuestas publicitarias para comunicar el proyecto residencial. Trabajé en la composición y adaptación de los elementos gráficos para crear materiales promocionales que destacaran la propuesta inmobiliaria y permitieran presentar el desarrollo de manera atractiva en distintos formatos publicitarios.',
      pieces: [
        ['mupi-lotes-en-venta.jpg', 'f', 2000, 966, 'Banner vertical: lotes en venta'],
        ['valla-ubicacion.jpg', 'f', 2000, 1307, 'Valla publicitaria con la ubicación del proyecto']
      ] },
    { id: 'rivera', name: 'Rivera Import', cat: 'wide', tint: '#eef1f6', sub: 'Valla publicitaria', period: '2026', role: 'Diseñadora gráfica',
      cover: ["portada.jpg", 1400, 1050], banner: null,
      desc: 'Desarrollé desde cero una propuesta gráfica para Rivera Import, trabajando en la construcción visual de su comunicación de marca. El proyecto implicó desarrollar una composición propia y organizar los elementos gráficos para presentar sus servicios de importación de vehículos de una manera clara, atractiva y profesional.',
      pieces: [
        ['diseno-valla.jpg', 'm2', 1600, 1513, 'Diseño de la valla: ¿Necesitas un vehículo?'],
        ['valla-edificio.jpg', 'm2', 1600, 1200, 'Valla instalada en un edificio']
      ] },
    { id: 'radiodent', name: 'Radiodent 3D', cat: 'wide', tint: '#eef1f6', sub: 'Reconstrucción de pieza gráfica', period: '2026', role: 'Diseñadora gráfica',
      cover: ["portada.jpg", 1400, 1050], banner: null,
      desc: 'Me encargué de reconstruir y desarrollar una pieza gráfica para Radiodent 3D a partir de un diseño de referencia que se encontraba en baja resolución. El trabajo consistió en rehacer la composición desde cero, cuidando la calidad visual, la distribución de los elementos y la legibilidad para obtener un resultado limpio y adecuado para su reproducción impresa.',
      pieces: [
        ['mupi-parada.jpg', 'f', 2000, 1333, 'Afiche en una parada de bus'],
        ['cuadro.jpg', 'm2', 1067, 1600, 'Afiche enmarcado'],
        ['mupi-pared.jpg', 'm2', 1600, 1104, 'Afiche en mupi']
      ] },
    { id: 'invitaciones', name: 'Invitaciones digitales', cat: 'invites', tint: '#fbeef3', sub: 'Bodas, graduaciones, baby showers y cumpleaños', period: '2026', role: 'Diseñadora gráfica',
      cover: ["portada.jpg", 1400, 1050], banner: ["banner.jpg", 2400, 1000], bpos: '88% 50%',
      desc: 'Diseño de invitaciones digitales personalizadas para bodas, graduaciones, baby showers, cumpleaños y otras celebraciones especiales. Cada diseño se desarrolla tomando en cuenta la temática, los gustos y la esencia de cada evento, combinando tipografías, colores, ilustraciones y elementos gráficos para crear una propuesta única.\nLas invitaciones pueden incorporar información del evento, fotografías, frases especiales, enlaces de ubicación, confirmación de asistencia y otros detalles interactivos. Cada pieza está pensada para compartirse fácilmente por medios digitales, ofreciendo una manera creativa, práctica y especial de anunciar momentos importantes.',
      pieces: [
        ['boda-civil.jpg', 'm2', 1184, 1600, 'Invitación digital de boda civil'],
        ['revelacion-de-genero.jpg', 'm2', 1184, 1600, 'Invitación digital de revelación de género'],
        ['baby-shower.jpg', 'm2', 1184, 1600, 'Invitación digital de baby shower']
      ] }
  ];

  var ICONS = {
    pencil: '<path d="M4 20h4L19 9l-4-4L4 16zM13.5 6.5l4 4"/>',
    phone: '<rect x="7" y="3" width="10" height="18" rx="2.5"/><path d="M11 17.5h2"/>',
    megaphone: '<path d="M3 10.5v3h3l7 4.5v-12L6 10.5zM16.5 9a3.5 3.5 0 0 1 0 6M6 13.5l1.2 5h2.3"/>',
    diamond: '<path d="M6.5 4h11l3.5 5-9 11L3 9zM3 9h18M9.5 4L8 9l4 11 4-11-1.5-5"/>',
    envelope: '<path d="M4 6h16v12H4zM4 7l8 6 8-6"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    billboard: '<rect x="3" y="4" width="18" height="11" rx="1.5"/><path d="M8 15v5M16 15v5M6 20h12M7 8h6M7 11h10"/>',
    doc: '<path d="M6 3h9l4 4v14H6zM14 3v5h5M9 12h7M9 15.5h7M9 9h3"/>'
  };

  /* Servicios: textos de info.docx; la frase corta es la de cada tarjeta del inicio */
  var SERVICES = [
    { title: 'Branding e identidad visual', short: 'Construye una marca única y memorable.', icon: 'diamond',
      desc: 'Creación y desarrollo de identidades visuales para marcas.', rel: ['crepabell', 'key', 'devcore'] },
    { title: 'Diseño para redes sociales', short: 'Contenido creativo y estratégico.', icon: 'phone',
      desc: 'Piezas gráficas y contenido visual para plataformas digitales.', rel: ['chuchos', 'jaguar', 'lorena', 'hospital'] },
    { title: 'Diseño de gran formato', short: 'Para distintos formatos y espacios.', icon: 'billboard',
      desc: 'Diseño de materiales publicitarios para distintos formatos y espacios.', rel: ['valle', 'rivera', 'radiodent'] },
    { title: 'Invitaciones digitales', short: 'Diseños especiales para tus momentos.', icon: 'envelope',
      desc: 'Diseño de invitaciones personalizadas para bodas, graduaciones, baby showers y cumpleaños. Cada propuesta se adapta a la temática y estilo de la celebración, cuidando la composición, los colores, la tipografía y los detalles para comunicar la esencia del evento. Son piezas pensadas para compartirse fácilmente por medios digitales y hacer que cada ocasión especial comience desde la invitación.', rel: ['invitaciones'], cta: 'Pide tu invitación' },
    { title: 'Diseño editorial y corporativo', short: 'Tarjetas, brochures, menús y papelería.', icon: 'doc',
      desc: 'Diseño de tarjetas de presentación, brochures, menús y papelería corporativa.', rel: ['key'], cta: 'Cotiza tu diseño' },
    { title: 'Otros', short: '¡Cuéntame tu idea!', icon: 'plus',
      desc: '¿Tienes un proyecto? Cuéntame tu idea y encontremos juntos la mejor manera de llevarla a cabo.', rel: [], cta: 'Cuéntame tu idea' }
  ];

  /* Experiencia profesional (info.docx). Último campo: proyecto relacionado o, si no hay, la descripción */
  var XP = [
    ['Septiembre 2026', 'Diseñadora gráfica', 'Hospital San Francisco', 'hospital'],
    ['Mayo – junio 2026', 'Community manager y diseñadora gráfica', 'Distribuidora Lorena Millos', 'lorena'],
    ['Mayo – junio 2026', 'Community manager y diseñadora gráfica', 'Jaguar Power', 'jaguar'],
    ['Marzo – junio 2026', 'Diseñadora gráfica y atención al cliente', 'Subligráficos', null,
      'Me desenvolví en distintas áreas del trabajo de imprenta, participando en el desarrollo de diseños, adaptación de piezas gráficas, preparación de materiales para impresión y atención directa a los clientes. Mi trabajo implicó involucrarme en diferentes etapas del proceso, desde recibir e interpretar las ideas de los clientes hasta convertirlas en propuestas visuales listas para producción. Esta experiencia me permitió ampliar mis habilidades en diseño aplicado, conocer de cerca los procesos de impresión y desarrollar una visión más integral del trabajo gráfico.'],
    ['2026', 'Diseñadora gráfica', 'Key Landscaping', 'key'],
    ['2026', 'Diseñadora gráfica', 'DevCore Solutions', 'devcore'],
    ['Abril 2025 – febrero 2026', 'Diseñadora gráfica y community manager', 'Chucho’s', 'chuchos'],
    ['2025', 'Diseñadora gráfica y de identidad visual', 'Crêpabell', 'crepabell']
  ];

  /* Redes: deja la URL vacía para ocultar el ícono */
  var SOCIAL = [
    { label: 'Instagram', url: 'https://www.instagram.com/heissortiz/', icon: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.2 6.8h.01"/></svg>' },
    { label: 'Behance', url: 'https://www.behance.net/gallery/257448185/Portafolio-2026', icon: '<span aria-hidden="true">Bē</span>' },
    { label: 'WhatsApp', url: 'https://wa.me/50360066872', icon: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20l1.3-3.9A8.5 8.5 0 1 1 8.2 19z"/><path d="M9.2 8.6c-.4 2.9 2.4 6 5.6 6.2l1.1-1.3-1.9-1.1-.9.7a4 4 0 0 1-1.9-1.9l.7-.9-1-1.9z"/></svg>' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/heissel-rebeca-medina-98b3b3434/', icon: '<span aria-hidden="true">in</span>' },
    { label: 'Pinterest', url: '', icon: '<span aria-hidden="true">P</span>' },
    { label: 'TikTok', url: '', icon: '<span aria-hidden="true">♪</span>' }
  ];

  var BENTO = [['chuchos', 'bento-chuchos.jpg'], ['crepabell', 'bento-crepabell.jpg'], ['jaguar', 'bento-jaguar.jpg'], ['key', 'bento-key.jpg'], ['radiodent', 'bento-radiodent.jpg']];
  var MARQUEE = ['Branding', 'Identidad visual', 'Redes sociales', 'Gran formato', 'Invitaciones digitales', 'Diseño editorial', 'Portafolio 2026'];
  var PAGES = ['inicio', 'proyectos', 'proyecto', 'sobre-mi', 'servicios', 'contacto'];
  var LABELS = { inicio: 'Inicio', proyectos: 'Portafolio', 'sobre-mi': 'Sobre mí', servicios: 'Servicios', contacto: 'Contacto', proceso: 'Proceso' };

  /* ---------- helpers ---------- */
  var byId = {};
  PROJECTS.forEach(function (p, i) {
    p.num = pad(i + 1);
    p.tag = CATS[p.cat];
    p.items = p.pieces.map(function (x) { return { src: IMG + p.id + '/' + x[0], lay: x[1], w: x[2], h: x[3], alt: x[4], pname: p.name }; });
    p.coverItem = { src: IMG + p.id + '/' + p.cover[0], w: p.cover[1], h: p.cover[2] };
    byId[p.id] = p;
  });

  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  var reduced = false;
  try { reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}

  /* ---------- idioma (ESP / ENG) ----------
     Los textos en inglés están en en.js. tx('texto en español') devuelve la traducción
     cuando el sitio está en inglés; si una frase no tiene traducción, se queda en español. */
  var EN = window.HS_EN || { t: {}, p: {}, xp: {} };
  var LANG = 'es';
  try { if (localStorage.getItem('hs-lang') === 'en') LANG = 'en'; } catch (e) {}
  function tx(s) { if (LANG !== 'en' || s == null) return s; var v = EN.t[s]; return v === undefined ? s : v; }
  function pdesc(p) { return LANG === 'en' && EN.p[p.id] && EN.p[p.id].desc ? EN.p[p.id].desc : p.desc; }
  function nOf(n, one, many) { return n + ' ' + tx(n === 1 ? one : many); }
  function count(p) { return nOf(p.pieces.length, 'pieza', 'piezas'); }

  var SPARK = '<svg class="spark" viewBox="660 114 117 115" aria-hidden="true"><path d="M754.09,175.18l22.86-3.64-22.86-3.64c-16.31-2.6-29.1-15.07-31.77-30.99l-3.73-22.3-3.73,22.3c-2.66,15.91-15.45,28.39-31.77,30.99l-22.86,3.64,22.86,3.64c16.31,2.6,29.1,15.07,31.77,30.99l3.73,22.3,3.73-22.3c2.66-15.91,15.45-28.39,31.77-30.99Z"/></svg>';
  var ARROW = '<svg class="ico ico--go" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  var ARROW_PLAIN = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

  /* ---------- Publicidad & Campañas ----------
     En el portafolio son tres tarjetas, pero las tres abren una sola página que
     muestra los tres proyectos juntos. No hay páginas individuales para ellos. */
  var SHARED = { id: 'publicidad', name: 'Publicidad & Campañas', tag: 'Publicidad y campañas', ids: ['valle', 'rivera', 'radiodent'], banner: ['banner.jpg', 2400, 1000] };
  function inShared(id) { return SHARED.ids.indexOf(id) > -1; }
  function pageKey(id) { return inShared(id) ? SHARED.id : id; }
  function hrefFor(id) { return '#proyecto/' + pageKey(id); }
  var PAGE_ORDER = [];
  PROJECTS.forEach(function (p) { var k = pageKey(p.id); if (PAGE_ORDER.indexOf(k) === -1) PAGE_ORDER.push(k); });
  function nextPage(key) { return PAGE_ORDER[(PAGE_ORDER.indexOf(key) + 1) % PAGE_ORDER.length]; }
  function pageInfo(key) {
    if (key === SHARED.id) return { id: key, name: SHARED.name, tag: SHARED.tag, banner: SHARED.banner };
    var p = byId[key];
    return { id: key, name: p.name, tag: p.tag, banner: p.banner, bpos: p.bpos };
  }
  function sharedItems() {
    return SHARED.ids.reduce(function (all, id) { return all.concat(byId[id].items); }, []);
  }

  /* ---------- state ---------- */
  var state = { page: null, project: null, nav: null, filter: 'todos', view: 'grid', tick: 0, openSvc: 0, busy: false, pending: false, lb: -1, lbTick: 0, lbOpener: null, menu: false };

  /* ---------- templates ---------- */
  function cardHTML(p, extraCls, mediaLoading) {
    return '<a class="pcard ' + (extraCls || '') + '" href="' + hrefFor(p.id) + '">' +
      '<span class="pcard__frame"><span class="hs-tag">' + esc(tx(p.tag)) + '</span>' +
      '<span class="pcard__media"><img src="' + p.coverItem.src + '" alt="" width="' + p.coverItem.w + '" height="' + p.coverItem.h + '" loading="' + (mediaLoading || 'lazy') + '" decoding="async">' +
      '<span class="pcard__cta">' + tx('Ver proyecto') + ' ' + ARROW_PLAIN + '</span></span></span>' +
      '<span class="pcard__body"><span class="pcard__name">' + esc(tx(p.name)) + '</span><span class="pcard__meta">' + p.num + ' · ' + esc(tx(p.tag)) + ' · ' + esc(tx(p.period)) + '</span></span></a>';
  }

  function icon(name, cls) {
    return '<svg class="ico' + (cls ? ' ' + cls : '') + '" viewBox="0 0 24 24" aria-hidden="true">' + ICONS[name] + '</svg>';
  }

  function renderMarquee() {
    var words = MARQUEE.concat(MARQUEE);
    var html = words.map(function (w) { return '<span class="tick__item">' + esc(tx(w)) + SPARK + '</span>'; }).join('');
    $$('#marquee, [data-marquee]').forEach(function (el) { el.innerHTML = html; });
  }

  function renderSocial() {
    var html = SOCIAL.filter(function (s) { return s.url; }).map(function (s) {
      return '<a class="soc__a" href="' + s.url + '" target="_blank" rel="noopener" aria-label="' + s.label + '" title="' + s.label + '">' + s.icon + '</a>';
    }).join('');
    $$('[data-social]').forEach(function (el) { el.innerHTML = html; });
  }

  /* Inicio: tres servicios principales y, al final, el grupo «Y otros»
     (gran formato, editorial y la tarjeta para contar una idea distinta).
     Los enlaces apuntan a la posición de cada servicio en SERVICES. */
  var HOME_MAIN = [0, 1, 3], HOME_MORE = [2, 4, 5];
  function renderServiceCards() {
    var k = 0;
    function card(i, title, desc) {
      var s = SERVICES[i];
      return '<a class="scard" href="#servicios/' + (i + 1) + '" style="--i: ' + (k++) + ';">' +
        '<span class="scard__go">' + icon('plus').replace(ICONS.plus, '<path d="M7 17L17 7M8 7h9v9"/>') + '</span>' +
        '<span class="scard__ico">' + icon(s.icon) + '</span>' +
        '<span class="scard__title">' + esc(tx(title || s.title)) + '</span>' +
        (desc === false ? '' : '<span class="scard__desc">' + esc(tx(s.short)) + '</span>') + '</a>';
    }
    var main = HOME_MAIN.map(function (i) { return card(i); }).join('');
    var more = HOME_MORE.map(function (i) {
      return SERVICES[i].title === 'Otros' ? card(i, SERVICES[i].short, false) : card(i);
    }).join('');
    $('#scards').innerHTML = main +
      '<div class="scards__more" role="group" aria-labelledby="scards-more" style="--i: 3;">' +
      '<span class="scards__label" id="scards-more">' + tx('Y otros') + '</span>' + more + '</div>';
  }

  function renderBento() {
    $('#bento').innerHTML = BENTO.map(function (b, i) {
      var p = byId[b[0]];
      return '<a class="btile' + (i === 0 ? ' btile--lg' : '') + '" href="' + hrefFor(p.id) + '" style="--i: ' + i + ';">' +
        '<img src="assets/img/inicio/' + b[1] + '" alt="" loading="lazy" decoding="async">' +
        '<span class="btile__veil"></span><span class="btile__go"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9"/></svg></span>' +
        '<span class="btile__name">' + esc(tx(p.name)) + (i === 0 ? ' <small>' + esc(tx(p.tag)) + '</small>' : '') + '</span></a>';
    }).join('');
  }

  function renderServices() {
    $('#svcs').innerHTML = SERVICES.map(function (s, i) {
      var open = state.openSvc === i;
      var keys = [];
      s.rel.forEach(function (id) { var k = pageKey(id); if (keys.indexOf(k) === -1) keys.push(k); });
      var rel = keys.map(function (k) { return '<a class="btn btn--ghost btn--sm" href="#proyecto/' + k + '">' + esc(tx(pageInfo(k).name)) + ' ' + ARROW + '</a>'; }).join('');
      if (s.cta) rel += '<a class="btn btn--blue btn--sm" href="#contacto">' + esc(tx(s.cta)) + ' ' + ARROW + '</a><a class="btn btn--ghost btn--sm" href="https://wa.me/50360066872" target="_blank" rel="noopener">WhatsApp</a>';
      return '<div class="svc' + (open ? ' is-open' : '') + '">' +
        '<button type="button" class="svc__head" aria-expanded="' + open + '" aria-controls="svc-' + i + '" data-svc="' + i + '">' +
        '<span class="svc__num">' + pad(i + 1) + '</span><span class="svc__title">' + esc(tx(s.title)) + '</span>' +
        '<span class="svc__plus" aria-hidden="true"><svg class="ico" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg></span></button>' +
        '<div class="svc__body" id="svc-' + i + '"><div class="svc__inner"><div class="svc__content"><span class="svc__ico">' + icon(s.icon) + '</span>' +
        '<div><p class="svc__short">' + esc(tx(s.short)) + '</p><p class="lead" style="font-size: 18px; line-height: 27px;">' + esc(tx(s.desc)) + '</p></div><div class="svc__rel">' + rel + '</div></div></div></div></div>';
    }).join('');
  }

  function setOpenService(i) {
    state.openSvc = i;
    $$('#svcs .svc').forEach(function (el, k) {
      var open = k === i;
      el.classList.toggle('is-open', open);
      $('.svc__head', el).setAttribute('aria-expanded', String(open));
    });
  }

  function renderFilters() {
    var defs = [['todos', 'Todos'], ['branding', CATS.branding], ['social', CATS.social], ['wide', CATS.wide], ['invites', CATS.invites]];
    defs.forEach(function (f) { f[1] = esc(tx(f[1])); });
    $('#filters').innerHTML = defs.map(function (f) {
      var on = state.filter === f[0];
      return '<button type="button" class="fchip' + (on ? ' is-active' : '') + '" aria-pressed="' + on + '" data-filter="' + f[0] + '">' + f[1] + '</button>';
    }).join('');
  }

  var GROUPS = [['branding', 'Identidad Visual', 'lime'], ['social', 'Social Media', 'lav'], ['wide', 'Publicidad & Campañas', 'blue'], ['invites', 'Invitaciones Digitales', 'sky']];

  function renderGrid() {
    var anim = state.tick % 2 ? 'in-b' : 'in-a';
    var list = PROJECTS.filter(function (p) { return state.filter === 'todos' || p.cat === state.filter; });
    $('#pcount').textContent = pad(list.length) + ' ' + tx(list.length === 1 ? 'proyecto' : 'proyectos');
    var html;
    if (state.view === 'grid') {
      html = GROUPS.map(function (g) {
        var items = list.filter(function (p) { return p.cat === g[0]; });
        if (!items.length) return '';
        return '<section class="pgroup ' + anim + ' d0" aria-label="' + esc(tx(g[1])) + '">' +
          '<div class="ptab ptab--' + g[2] + '"><h2 class="ptab__tab">' + esc(tx(g[1])) + '</h2><span class="ptab__count">' + pad(items.length) + ' ' + tx(items.length === 1 ? 'proyecto' : 'proyectos') + '</span></div>' +
          '<div class="pgrid">' + items.map(function (p, i) {
            return cardHTML(p, anim + ' d' + Math.min(i + 1, 9) + (i % 2 ? ' is-off' : ''));
          }).join('') + '</div></section>';
      }).join('');
    } else {
      html = '<div class="plist">' + list.map(function (p, i) {
        return '<a class="prow ' + anim + ' d' + Math.min(i, 9) + '" href="' + hrefFor(p.id) + '">' +
          '<span class="prow__num">' + p.num + '</span><span class="prow__name">' + esc(tx(p.name)) + '</span>' +
          '<span class="prow__thumb" aria-hidden="true"><img src="' + p.coverItem.src + '" alt="" loading="lazy" decoding="async"></span>' +
          '<span class="prow__meta">' + esc(tx(p.tag)) + ' · ' + count(p) + '</span></a>';
      }).join('') + '</div>';
    }
    $('#pgrid').innerHTML = html;
    $$('[data-view]').forEach(function (b) {
      var on = b.getAttribute('data-view') === state.view;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', String(on));
    });
  }

  /* Cuántas piezas caben por fila depende del ancho real de la galería:
     'narrow' (< 600 px: celulares y la vista de dos columnas entre 961 y 1100 px),
     'mid' (600–780 px) y 'wide' (780 px o más). */
  function galWidth() {
    var el = $('#detalle .gallery');
    if (el && el.clientWidth) return el.clientWidth;
    var vw = window.innerWidth || 1440;
    return vw <= 960 ? vw * 0.93 : Math.min(1164, vw * 0.89 - 430);
  }
  function galMode() { var w = galWidth(); return w < 600 ? 'narrow' : w < 780 ? 'mid' : 'wide'; }

  /* Galería en mosaico por filas.
     - Dentro de cada fila todas las piezas tienen el mismo tamaño y quedan alineadas.
     - Entre filas cambia el tamaño: se agrupan piezas de proporción parecida
       (historias, posts verticales, cuadradas, horizontales) y cada grupo elige
       cuántas piezas por fila según su proporción, así hay filas de 2, 3 o 4.
     - Las piezas con fondo transparente (.webp: teléfonos, stickers, mascotas)
       se muestran completas sobre el color del proyecto y sirven para completar filas.
     - Una pieza de proporción muy distinta a todas (p. ej. una paleta vertical) va en
       una fila donde todas tienen la misma altura, para no recortarla. */
  function mosaicRows(list, mode) {
    var LN = Math.log;
    var E = list.map(function (x) {
      var r = x[0].w / x[0].h;
      return { x: x, r: r, lr: LN(r), cut: /\.webp$/i.test(x[0].src) };
    });
    function center(f) { var s = 0; f.forEach(function (e) { s += e.lr; }); return s / f.length; }
    function prefs(R) {
      if (mode === 'narrow') return R < 0.62 ? [3, 2] : R < 1.25 ? [2, 3] : R < 1.75 ? [2, 1] : [1];
      if (mode === 'mid') return R < 0.62 ? [3, 4, 2] : R < 0.95 ? [3, 4, 2] : R < 1.25 ? [2, 3] : R < 1.75 ? [2, 3, 1] : [2, 1];
      return R < 0.62 ? [3, 4, 5, 2] : R < 0.95 ? [3, 4, 2] : R < 1.25 ? [3, 2, 4] : R < 1.75 ? [2, 3, 1] : [2, 1];
    }
    function kmax(R) { var p = prefs(R); return Math.max.apply(null, p); }
    function partition(m, A) {
      var best = [{ c: 0, s: [] }];
      for (var i = 1; i <= m; i++) {
        var b = null;
        for (var k = 1; k <= Math.min(i, 5); k++) {
          var prev = best[i - k]; if (!prev) continue;
          var ix = A.indexOf(k), c = prev.c + (ix < 0 ? 5 : ix) + 0.35;
          var last = prev.s[prev.s.length - 1];
          if (last !== undefined && last !== k) c -= 0.05;          // un poco de variedad
          if (!b || c < b.c - 1e-9) b = { c: c, s: prev.s.concat([k]) };
        }
        best[i] = b;
      }
      return best[m].s;
    }
    // 1. familias de proporción parecida (solo piezas con fondo)
    var solid = E.filter(function (e) { return !e.cut; }).sort(function (a, b) { return a.lr - b.lr; });
    var fams = [];
    solid.forEach(function (e) {
      var f = fams[fams.length - 1];
      if (f && e.lr - f[f.length - 1].lr <= 0.12 && e.lr - f[0].lr <= 0.3) f.push(e); else fams.push([e]);
    });
    // 2. piezas sueltas: al grupo más cercano si la diferencia es pequeña
    var changed = true;
    while (changed) {
      changed = false;
      for (var i = 0; i < fams.length; i++) {
        if (fams[i].length !== 1 || fams.length < 2) continue;
        var bj = -1, bd = 9;
        for (var j = 0; j < fams.length; j++) if (j !== i) { var d = Math.abs(center(fams[j]) - fams[i][0].lr); if (d < bd) { bd = d; bj = j; } }
        if (bd <= 0.35) { fams[bj] = fams[bj].concat(fams[i]); fams.splice(i, 1); changed = true; break; }
      }
    }
    var outliers = [];
    fams = fams.filter(function (f) { if (f.length === 1 && fams.length > 1) { outliers.push(f[0]); return false; } return true; });
    // 3. piezas transparentes: se suman al grupo más cercano; si no, forman el suyo
    var cutFams = [];
    E.filter(function (e) { return e.cut; }).forEach(function (e) {
      var bj = -1, bd = 9;
      fams.forEach(function (f, j) { var d = Math.abs(center(f) - e.lr); if (d < bd) { bd = d; bj = j; } });
      if (bj > -1 && bd <= 0.45) fams[bj].push(e); else cutFams.push(e);
    });
    if (cutFams.length === 1 && fams.length) {
      var e1 = cutFams.pop(), bj1 = 0, bd1 = 9;
      fams.forEach(function (f, j) { var d = Math.abs(center(f) - e1.lr); if (d < bd1) { bd1 = d; bj1 = j; } });
      fams[bj1].push(e1);
    }
    if (cutFams.length) fams.push(cutFams);
    // 4. cada grupo se reparte en filas, en el orden original de las piezas
    var rows = [];
    fams.forEach(function (f) {
      f.sort(function (a, b) { return a.x[1] - b.x[1]; });
      var sol = f.filter(function (e) { return !e.cut; });
      var R = Math.exp(center(sol.length ? sol : f));
      var sizes = partition(f.length, prefs(R)), at = 0;
      sizes.forEach(function (k) { rows.push(f.slice(at, at + k)); at += k; });
    });
    function rowR(row) {
      var sol = row.filter(function (e) { return !e.cut; });
      if (sol.length) return Math.exp(center(sol));
      return Math.min(1.33, Math.max(0.75, Math.exp(center(row))));
    }
    // 5. piezas muy distintas: a una fila de transparentes (toman su proporción) o a la fila más parecida;
    //    si esa fila quedaría demasiado baja, una pieza horizontal de ella pasa a su propia fila
    var maxSum = mode === 'narrow' ? 2.6 : mode === 'mid' ? 3.7 : 4.3;
    function sumR(row) { var t = 0; row.forEach(function (q) { t += q.r; }); return t; }
    outliers.forEach(function (e) {
      var host = null, hd = 9, drop = null;
      rows.forEach(function (row) {
        var d = Math.abs(LN(rowR(row)) - e.lr) - (row.every(function (q) { return q.cut; }) ? 1 : 0);
        if (d >= hd) return;
        if (row.length < kmax(e.r) && sumR(row) + e.r <= maxSum) { hd = d; host = row; drop = null; return; }
        if (row.length >= 2) {
          var wide = row.reduce(function (a, q) { return q.r > a.r ? q : a; });
          if (wide.r >= 1.2 && sumR(row) - wide.r + e.r <= maxSum) { hd = d; host = row; drop = wide; }
        }
      });
      if (!host) { rows.push([e]); return; }
      if (drop) { host.splice(host.indexOf(drop), 1); rows.push([drop]); }
      host.push(e);
    });
    rows.forEach(function (row) { row.sort(function (a, b) { return a.x[1] - b.x[1]; }); });
    rows.sort(function (a, b) { return a[0].x[1] - b[0].x[1]; });
    // 6. medidas de cada fila
    return rows.map(function (row) {
      var sol = row.filter(function (e) { return !e.cut; });
      var R = sol.length === 1 && row.length > 1 ? sol[0].r : rowR(row);
      var crop = 0;
      sol.forEach(function (e) { crop = Math.max(crop, Math.abs(e.lr - LN(R))); });
      var single = row.length === 1;
      return { items: row, R: R, even: !single && crop <= 0.16 };
    });
  }

  /* Composición pensada para cada proyecto: primero el logotipo principal y después
     la paleta, las aplicaciones o los mockups. Cada fila es una lista de piezas (nombre
     del archivo sin extensión). { hero: 2.2, items: [...] } = pieza a todo el ancho en
     formato apaisado (se recorta solo el margen de arriba y abajo).
     { same: 'h', items: [...] } = misma altura, cada pieza en su proporción (para no recortar).
     Una fila de una sola pieza va a todo el ancho. En celular las filas largas se parten
     (m: cómo partirla, si importa el orden). */
  var LAYOUTS = {
    crepabell: [
      { hero: 2.2, items: ['logo-principal'] },
      ['paleta-aplicada', 'logo-secundario'],
      ['rotulo', 'empaque'],
      ['mascota-1', 'mascota-2', 'mascota-3', 'sticker-crepa'],
      ['delantal-1', 'sticker-mano', 'sticker-gorro', 'delantal-2']
    ],
    key: [
      { hero: 2.2, items: ['logo'] },
      ['paleta-de-color', 'tarjeta-diseno'],
      ['icono', 'icono-fondo-verde', 'tipografia'],
      ['tarjeta-mockup', 'gorra'],
      ['camiseta', 'polo', 'van']
    ],
    devcore: [
      ['logo', 'icono', 'paleta-y-tipografia'],
      ['sitio-web', 'sudadera'],
      ['camiseta', 'gafete']
    ],
    chuchos: [
      ['logo', 'logo-secundario'],
      ['post-combo', 'post-producto', 'post-aguacatero'],
      ['historia-mama-come-gratis', 'historia-encuesta', 'historia-miercoles-jueves'],
      ['historia-menu', 'historia-seis-chuchos', 'historia-segundo-hot-dog'],
      ['telefono-1', 'telefono-2'],
      ['foto-1', 'foto-2', 'foto-3'],
      ['foto-4', 'foto-5', 'foto-6']
    ],
    hospital: [
      ['vacantes-1'],
      ['vacantes-2'],
      { same: 'h', items: ['vacante-medico-residente', 'logo'] }
    ],
    jaguar: [
      ['post-horarios', 'post-llantas', 'telefono-post'],
      ['historia-servicio-rapido', 'historia-ya-conoces', 'historia-horarios'],
      ['historia-taller', 'historia-carwash', 'historia-carwash-2'],
      ['reels', 'tiktok', 'tiktok-2']
    ],
    lorena: [
      { items: ['post-donas', 'historia-pan', 'post-pasteles', 'historia-calle'],
        m: [['post-donas', 'historia-pan'], ['historia-calle', 'post-pasteles']] },
      ['post-torreja', 'historia-pan-para-llevar', 'post-remojo'],
      { same: 'h', items: ['post-dia-del-padre', 'historia-dia-del-padre', 'historia-el-mejor-es-papa'] }
    ],
    valle: [['mupi-lotes-en-venta'], ['valla-ubicacion']],
    rivera: [['diseno-valla'], ['valla-edificio']],
    radiodent: [['mupi-parada'], { same: 'h', items: ['cuadro', 'mupi-pared'] }],
    invitaciones: [['boda-civil', 'revelacion-de-genero', 'baby-shower']]
  };

  function layoutRows(p, spec, mode) {
    var LN = Math.log, narrow = mode === 'narrow';
    var byName = {}, used = {};
    p.items.forEach(function (it, k) {
      var r = it.w / it.h;
      byName[it.src.split('/').pop().replace(/\.[a-z0-9]+$/i, '')] = { x: [it, k], r: r, lr: LN(r), cut: /\.webp$/i.test(it.src) };
    });
    function gmean(list) { var t = 0; list.forEach(function (e) { t += e.lr; }); return Math.exp(t / list.length); }
    function rowR(row) {
      var sol = row.filter(function (e) { return !e.cut; });
      return sol.length ? gmean(sol) : Math.min(1.33, Math.max(0.75, gmean(row)));
    }
    var rows = [];
    var flat = [];
    spec.forEach(function (def) {
      if (narrow && def.m) def.m.forEach(function (names) { flat.push({ items: names }); });
      else flat.push(def);
    });
    flat.forEach(function (def) {
      var names = def.items || def;
      var items = names.map(function (n) { var e = byName[n]; if (e) used[n] = 1; return e; }).filter(Boolean);
      if (!items.length) return;
      if (def.hero) { rows.push({ items: items, R: def.hero, even: true }); return; }
      var same = def.same === 'h';
      var R = rowR(items);
      // en pantallas angostas las filas largas se parten (la primera pieza puede ir sola)
      var max = !narrow ? 9 : R < 1.25 ? 3 : R < 1.75 ? 2 : 1;
      if (same) {
        var sum = 0; items.forEach(function (e) { sum += e.r; });
        if (narrow && sum > 2.6) max = 2;
      }
      var chunks = [];
      if (items.length <= max) chunks = [items];
      else if (items.length === 4 && max >= 2) chunks = [items.slice(0, 2), items.slice(2)];
      else if (items.length === 3 && max === 2) chunks = [items.slice(0, 1), items.slice(1)];
      else for (var i = 0; i < items.length; i += max) chunks.push(items.slice(i, i + max));
      chunks.forEach(function (c) {
        var cr = rowR(c), crop = 0;
        c.forEach(function (e) { if (!e.cut) crop = Math.max(crop, Math.abs(e.lr - LN(cr))); });
        rows.push({ items: c, R: cr, even: c.length > 1 && !same && crop <= 0.16 });
      });
    });
    // piezas que no estén en la lista: al final, en mosaico automático
    var rest = p.items.map(function (it, k) { return [it, k]; }).filter(function (x) {
      return !used[x[0].src.split('/').pop().replace(/\.[a-z0-9]+$/i, '')];
    });
    return rest.length ? rows.concat(mosaicRows(rest, mode)) : rows;
  }

  function pieceHTML(it, k, ratio, fit) {
    return '<button type="button" class="piece io' + (fit ? ' piece--fit' : '') + '" data-piece="' + k + '" style="aspect-ratio: ' + ratio.toFixed(4) + ';" aria-label="' + tx('Ampliar:') + ' ' + esc(tx(it.alt)) + '">' +
      '<img src="' + it.src + '" alt="' + esc(tx(it.alt)) + '" width="' + it.w + '" height="' + it.h + '" loading="' + (k < 3 ? 'eager' : 'lazy') + '" decoding="async"></button>';
  }

  function galleryHTML(p, off) {
    off = off || 0;
    state.galMode = state.galMode || galMode();
    var rows = LAYOUTS[p.id] ? layoutRows(p, LAYOUTS[p.id], state.galMode)
      : mosaicRows(p.items.map(function (it, k) { return [it, k]; }), state.galMode);
    return rows.map(function (row) {
      var cols = row.even ? 'repeat(' + row.items.length + ', minmax(0, 1fr))'
        : row.items.map(function (e) { return 'minmax(0, ' + e.r.toFixed(4) + 'fr)'; }).join(' ');
      return '<div class="grow" style="grid-template-columns: ' + cols + ';">' + row.items.map(function (e) {
        return pieceHTML(e.x[0], e.x[1] + off, row.even ? row.R : e.r, e.cut);
      }).join('') + '</div>';
    }).join('');
  }

  function rerenderGallery() {
    if (state.page !== 'proyecto' || !state.project) return;
    if (state.project === SHARED.id) {
      var off = 0;
      SHARED.ids.forEach(function (id) {
        var box = $('#pub-' + id + ' .gallery');
        if (box) box.innerHTML = galleryHTML(byId[id], off);
        off += byId[id].items.length;
      });
    } else {
      var box = $('#detalle .gallery');
      if (!box) return;
      box.innerHTML = galleryHTML(byId[state.project]);
    }
    watch();
  }
  // se vuelve a armar solo si cambia la cantidad de piezas que caben por fila
  function checkGallery() {
    if (state.page !== 'proyecto' || !state.project) return;
    var m = galMode();
    if (m !== state.galMode) { state.galMode = m; rerenderGallery(); }
  }
  var galTimer = 0;
  window.addEventListener('resize', function () { clearTimeout(galTimer); galTimer = setTimeout(checkGallery, 150); });

  function nextBand(n) {
    return '<a class="next" href="#proyecto/' + n.id + '"><img class="next__img" src="' + IMG + n.id + '/' + n.banner[0] + '" alt="" width="' + n.banner[1] + '" height="' + n.banner[2] + '"' + (n.bpos ? ' style="object-position:' + n.bpos + '"' : '') + ' loading="lazy" decoding="async">' +
      '<span class="next__card"><span class="next__eyebrow">' + tx('Siguiente proyecto') + ' · ' + esc(tx(n.tag)) + '</span>' +
      '<span class="next__name">' + esc(tx(n.name)) + '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9"/></svg></span></span></a>';
  }

  function hintHTML() { return '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true" style="width: 16px; height: 16px;"><path d="M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-4-4M11 8v6M8 11h6"/></svg>' + tx('Toca una pieza para verla en grande'); }
  function backHTML() { return '<a class="tlink tlink--back" href="#proyectos"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5M11 18l-6-6 6-6"/></svg>' + tx('Todo el portafolio') + '</a>'; }

  function renderShared() {
    var ps = SHARED.ids.map(function (id) { return byId[id]; });
    var n = pageInfo(nextPage(SHARED.id));
    var off = 0;
    var blocks = ps.map(function (p) {
      var paras = pdesc(p).split('\n').map(function (x) { return '<p class="hs-project__body">' + esc(x) + '</p>'; }).join('');
      var html = '<article class="pdx__item" id="pub-' + p.id + '" style="--tint: ' + p.tint + ';">' +
        '<div class="pd__grid"><aside class="pd__intro">' +
        '<div class="hs-project io"><span class="pdx__num">' + p.num + '</span><h2 class="hs-project__title">' + esc(tx(p.name)) + '</h2>' +
        (p.sub ? '<p class="pd__sub">' + esc(tx(p.sub)) + '</p>' : '') + paras + '</div>' +
        '<dl class="pd__meta io"><div><dt>' + tx('Rol') + '</dt><dd>' + esc(tx(p.role)) + '</dd></div><div><dt>' + tx('Periodo') + '</dt><dd>' + esc(tx(p.period)) + '</dd></div>' +
        '<div><dt>' + tx('Piezas') + '</dt><dd>' + count(p) + '</dd></div></dl>' +
        '</aside><div class="pd__media"><div class="gallery">' + galleryHTML(p, off) + '</div></div></div></article>';
      off += p.items.length;
      return html;
    }).join('');
    $('#detalle').innerHTML =
      '<section class="pd pdx">' +
      '<div class="wrap pd__bar rv d0">' + backHTML() + '<span class="pcard__num">' + ps[0].num + '–' + ps[ps.length - 1].num + ' / ' + pad(PROJECTS.length) + '</span></div>' +
      '<header class="wrap pdx__head"><span class="hs-tag rv d0">' + esc(tx(SHARED.tag)) + '</span>' +
      '<h1 class="h-page page-title" tabindex="-1"><span class="mask"><span class="ln d1">' + esc(tx(SHARED.name)) + '</span></span></h1>' +
      '<div class="pdx__jump rv d3" role="group" aria-label="' + tx('Ir a un proyecto') + '">' + ps.map(function (p) {
        return '<button type="button" class="fchip" data-jump="pub-' + p.id + '">' + esc(p.name) + ' <svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M6 13l6 6 6-6"/></svg></button>';
      }).join('') + '</div>' +
      '<p class="pd__hint rv d4">' + hintHTML() + '</p></header>' +
      blocks + nextBand(n) + '</section>';
    checkGallery();
  }

  function renderDetail(id) {
    if (id === SHARED.id) { renderShared(); return; }
    var p = byId[id];
    var n = pageInfo(nextPage(id));
    var pieces = galleryHTML(p);
    var paras = pdesc(p).split('\n').map(function (x) { return '<p class="hs-project__body">' + esc(x) + '</p>'; }).join('');
    $('#detalle').innerHTML =
      '<section class="pd" style="--tint: ' + p.tint + ';">' +
      '<div class="wrap pd__bar rv d0">' + backHTML() + '<span class="pcard__num">' + p.num + ' / ' + pad(PROJECTS.length) + '</span></div>' +
      '<div class="pd__grid"><aside class="pd__intro">' +
      '<article class="hs-project rv d1"><span class="hs-tag">' + esc(tx(p.tag)) + '</span><h1 class="hs-project__title page-title" tabindex="-1">' + esc(tx(p.name)) + '</h1>' +
      (p.sub ? '<p class="pd__sub">' + esc(tx(p.sub)) + '</p>' : '') + paras + '</article>' +
      '<dl class="pd__meta rv d3"><div><dt>' + tx('Rol') + '</dt><dd>' + esc(tx(p.role)) + '</dd></div><div><dt>' + tx('Periodo') + '</dt><dd>' + esc(tx(p.period)) + '</dd></div>' +
      '<div><dt>' + tx('Categoría') + '</dt><dd>' + esc(tx(p.tag)) + '</dd></div><div><dt>' + tx('Piezas') + '</dt><dd>' + count(p) + '</dd></div></dl>' +
      '<div class="btns rv d4"><a class="btn btn--blue btn--sm" href="#proyecto/' + n.id + '">' + tx('Siguiente proyecto') + ' ' + ARROW + '</a><a class="btn btn--ghost btn--sm" href="#contacto">' + tx('Hablemos') + '</a></div>' +
      '</aside><div class="pd__media">' +
      '<p class="pd__hint rv d2">' + hintHTML() + '</p>' +
      '<div class="gallery">' + pieces + '</div></div></div>' +
      nextBand(n) +
      '</section>';
    checkGallery();
  }

  function renderXP() {
    // al cambiar de idioma se conservan las experiencias que estaban abiertas
    var prev = $$('#xp .xp__item'), open = prev.length ? prev.map(function (d) { return d.open; }) : null;
    $('#xp').innerHTML = XP.map(function (x, i) {
      var p = x[3] ? byId[x[3]] : null;
      var body = p ? pdesc(p).split('\n')[0] : (LANG === 'en' && EN.xp[x[2]]) || x[4];
      return '<details class="xp__item sr"' + ((open ? open[i] : i === 0) ? ' open' : '') + '><summary class="xp__head">' +
        '<span class="xp__date">' + esc(tx(x[0])) + '</span><span class="xp__role">' + esc(tx(x[1])) + '</span><span class="xp__org">' + esc(x[2]) + '</span>' +
        '<span class="xp__plus" aria-hidden="true"><svg class="ico" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg></span></summary>' +
        '<div class="xp__body"><p>' + esc(body) + '</p>' +
        (p ? '<a class="tlink tlink--u" href="' + hrefFor(p.id) + '">' + tx('Ver proyecto') + ' ' + ARROW_PLAIN + '</a>' : '') + '</div></details>';
    }).join('');
  }

  /* ---------- navigation bar ---------- */
  function setNav(key) {
    state.nav = key;
    var active = null;
    $$('[data-nav]').forEach(function (a) {
      var on = a.getAttribute('data-nav') === key;
      a.classList.toggle('is-active', on);
      if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
      if (on && a.classList.contains('nav__link')) active = a;
    });
    moveInd(active);
  }

  function moveInd(link) {
    var ind = $('#nav-ind');
    if (!link || !link.offsetWidth) { ind.style.opacity = '0'; return; }
    ind.style.width = link.offsetWidth + 'px';
    ind.style.transform = 'translateX(' + link.offsetLeft + 'px)';
    ind.style.opacity = '1';
  }

  function openMenu() {
    var menu = $('#menu');
    state.menu = true;
    clearTimeout(menu._t);
    menu.hidden = false;
    void menu.offsetWidth;
    menu.classList.add('is-open');
    var b = $('#burger');
    b.setAttribute('aria-expanded', 'true');
    b.setAttribute('aria-label', tx('Cerrar menú'));
    $('#nav').classList.remove('is-hidden');
    document.documentElement.classList.add('is-locked');
  }

  function closeMenu(focusBurger) {
    if (!state.menu) return;
    var menu = $('#menu');
    state.menu = false;
    menu.classList.remove('is-open');
    var b = $('#burger');
    b.setAttribute('aria-expanded', 'false');
    b.setAttribute('aria-label', tx('Abrir menú'));
    if (lbClosed()) document.documentElement.classList.remove('is-locked');
    menu._t = setTimeout(function () { if (!state.menu) menu.hidden = true; }, reduced ? 0 : 560);
    if (focusBurger) b.focus();
  }

  function lbClosed() { return $('#lb').hidden; }

  /* hide the bar while scrolling down, show it when scrolling up */
  var lastY = 0;
  var ticking = false;
  var navLock = 0;
  function onScroll() {
    var y = window.pageYOffset || document.documentElement.scrollTop;
    var nav = $('#nav');
    nav.classList.toggle('is-scrolled', y > 8);
    if (!state.menu && Date.now() > navLock) {
      if (y > 160 && y > lastY + 6) nav.classList.add('is-hidden');
      else if (y < lastY - 6 || y < 160) nav.classList.remove('is-hidden');
    }
    lastY = y;
    if (state.page === 'inicio') {
      var sec = $('#sec-proceso');
      var r = sec.getBoundingClientRect();
      var mid = window.innerHeight * 0.45;
      var key = r.top < mid && r.bottom > mid ? 'proceso' : 'inicio';
      if (key !== state.nav) setNav(key);
    }
    ticking = false;
  }

  /* ---------- reveal on scroll ---------- */
  var io = null;
  function watch() {
    var els = $$('.io:not(.is-in), .sr:not(.is-in), .scards:not(.is-in), .bento:not(.is-in)');
    if (!io) {
      els.forEach(function (el) { el.classList.add('is-in'); });
      return;
    }
    els.forEach(function (el) { io.observe(el); });
  }
  if ('IntersectionObserver' in window && !reduced) {
    io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  }

  /* ---------- routing ---------- */
  /* Rutas: #inicio, #proyectos, #proyecto/crepabell, #servicios/2, #sobre-mi, #contacto, #proceso.
     Los enlaces con el formato anterior (#/inicio, #/proyecto/key…) siguen funcionando:
     la dirección se corrige sola, sin agregar un paso más al botón «atrás». */
  function fixHash(h) { try { history.replaceState(null, '', h); } catch (e) {} }
  function parseHash() {
    var h = '';
    if (/^#\//.test(location.hash)) fixHash('#' + location.hash.slice(2));
    try { h = decodeURIComponent(location.hash.replace(/^#\/?/, '')); } catch (e) { h = ''; }
    var parts = h.split('/').filter(Boolean);
    var page = parts[0] || 'inicio';
    var r = { page: page };
    if (page === 'proceso') {
      r.page = 'inicio';
      r.anchor = 'proceso';
    } else if (page === 'proyecto') {
      if (parts[1] === SHARED.id || inShared(parts[1])) {
        r.project = SHARED.id;
        if (parts[1] !== SHARED.id) fixHash('#proyecto/' + SHARED.id);
      } else if (byId[parts[1]]) r.project = parts[1];
      else {
        r.page = 'proyectos';
        fixHash('#proyectos');
      }
    } else if (page === 'servicios' && parts[1]) {
      var k = parseInt(parts[1], 10);
      if (k >= 1 && k <= SERVICES.length) r.svc = k - 1;
    } else if (PAGES.indexOf(page) === -1) {
      r.page = 'inicio';
    }
    return r;
  }

  /* Cortina: siempre el nombre de la sección; si es un proyecto o un servicio,
     su nombre va debajo en letra pequeña (Portafolio / Crêpabell). */
  function labelFor(r) {
    if (r.anchor) return { main: tx(LABELS[r.anchor]) };
    if (r.page === 'proyecto') return { main: tx(LABELS.proyectos), sub: tx(pageInfo(r.project).name) };
    if (r.page === 'servicios' && r.svc !== undefined) return { main: tx(LABELS.servicios), sub: tx(SERVICES[r.svc].title) };
    return { main: tx(LABELS[r.page]) };
  }
  function titleFor(r) {
    if (r.page === 'inicio' && !r.anchor) return 'Heissel Medina · ' + tx('Diseñadora gráfica');
    var l = r.page === 'proyecto' ? tx(pageInfo(r.project).name) : labelFor(r).main;
    return l + ' · Heissel Medina';
  }

  function apply(r) {
    if (r.page === 'proyecto') renderDetail(r.project);
    if (r.page === 'servicios') setOpenService(r.svc !== undefined ? r.svc : state.openSvc);
    $$('.page').forEach(function (el) { el.hidden = el.getAttribute('data-page') !== r.page; });
    state.page = r.page;
    state.route = r;
    state.project = r.project || null;
    $('#cta').hidden = r.page === 'contacto';
    setNav(r.anchor || (r.page === 'proyecto' ? 'proyectos' : r.page));
    document.title = titleFor(r) + ' · hsoul Creative Lab';
    watch();
  }

  function focusTitle() {
    var page = $('.page[data-page="' + state.page + '"]');
    var t = page && $('.page-title', page);
    if (t) { try { t.focus({ preventScroll: true }); } catch (e) { t.focus(); } }
  }

  function scrollToTop(smooth) {
    $('#nav').classList.remove('is-hidden');
    try { window.scrollTo({ top: 0, behavior: smooth && !reduced ? 'smooth' : 'auto' }); } catch (e) { window.scrollTo(0, 0); }
  }

  function scrollToAnchor(id, smooth) {
    navLock = Date.now() + 1400;
    $('#nav').classList.remove('is-hidden');
    var el = document.getElementById('sec-' + id);
    if (!el) return scrollToTop(smooth);
    try { el.scrollIntoView({ behavior: smooth && !reduced ? 'smooth' : 'auto', block: 'start' }); } catch (e) { el.scrollIntoView(); }
  }

  function land(r, smooth) {
    if (r.anchor) scrollToAnchor(r.anchor, smooth);
    else if (smooth) scrollToTop(true);
    else window.scrollTo(0, 0);
  }

  /* Cortina entre páginas: solo cuando se elige una opción de la barra (o del menú del
     celular) que lleva a OTRA sección. Todo lo demás cambia de página al instante: tarjetas
     de proyecto, «Siguiente proyecto», servicios, botones del contenido, pie de página,
     atrás/adelante del navegador, y las opciones de la barra que se quedan en la misma
     sección (p. ej. «Portafolio» estando en un proyecto).
     Tiempos: CURTAIN_HOLD = desde que empieza a subir hasta que se cambia la página;
     CURTAIN_OUT = lo que tarda en irse. Se escalan con --ct de site.css (.5 = la mitad). */
  var CT = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--ct')) || 1;
  var CURTAIN_HOLD = Math.round(1300 * CT), CURTAIN_OUT = Math.round(950 * CT);
  var navClickAt = 0;
  function sectionOf(page) { return page === 'proyecto' ? 'proyectos' : page; }
  function route(initial) {
    var r = parseHash();
    var fromBar = Date.now() - navClickAt < 1000;
    navClickAt = 0;
    closeMenu(false);
    if (state.busy) { state.pending = true; return; }
    var same = r.page === state.page && (r.page !== 'proyecto' || r.project === state.project);
    if (same) {
      if (r.svc !== undefined) setOpenService(r.svc);
      setNav(r.anchor || (r.page === 'proyecto' ? 'proyectos' : r.page));
      land(r, true);
      return;
    }
    closeLightbox(true);
    if (initial || reduced || !fromBar || sectionOf(r.page) === sectionOf(state.page)) {
      apply(r);
      $('#nav').classList.remove('is-hidden');
      land(r, false);
      if (!initial && !r.anchor) focusTitle();
      return;
    }
    state.busy = true;
    var curtain = $('#curtain');
    var stage = $('#contenido');
    var lab = labelFor(r);
    $('#curtain-label').textContent = lab.main;
    $('#curtain-sub').textContent = lab.sub || '';
    $('#curtain-sub').hidden = !lab.sub;
    curtain.classList.remove('is-reveal');
    void curtain.offsetWidth;
    curtain.classList.add('is-cover');
    stage.classList.add('is-lift');
    setTimeout(function () {
      apply(r);
      stage.classList.remove('is-lift');
      $('#nav').classList.remove('is-hidden');
      land(r, false);
      curtain.classList.remove('is-cover');
      curtain.classList.add('is-reveal');
      if (!r.anchor) focusTitle();
      setTimeout(function () {
        curtain.classList.remove('is-reveal');
        state.busy = false;
        if (state.pending) { state.pending = false; route(false); }
      }, CURTAIN_OUT);
    }, CURTAIN_HOLD);
  }

  /* ---------- lightbox ---------- */
  function lbItems() {
    if (state.lbList) return state.lbList;
    if (state.page !== 'proyecto' || !state.project) return [];
    var base = state.project === SHARED.id ? sharedItems() : byId[state.project].items;
    // en el mismo orden en que se ven en el mosaico
    var els = $$('#detalle [data-piece]');
    return els.length === base.length ? els.map(function (el) { return base[+el.getAttribute('data-piece')]; }) : base;
  }

  function showLightbox(i) {
    var items = lbItems();
    if (!items.length) return;
    var n = items.length;
    state.lb = (i + n) % n;
    state.lbTick++;
    var it = items[state.lb];
    var img = $('#lb-img');
    img.src = it.src;
    img.alt = tx(it.alt);
    img.width = it.w;
    img.height = it.h;
    $('#lb-name').textContent = tx(state.lbList ? state.lbTitle : it.pname) + ' · ' + tx(it.alt);
    $('#lb-count').textContent = pad(state.lb + 1) + ' / ' + pad(n);
    var fig = $('#lb-fig');
    fig.classList.remove('lb-a', 'lb-b');
    fig.classList.add(state.lbTick % 2 ? 'lb-b' : 'lb-a');
    $$('.lb__prev, .lb__next').forEach(function (b) { b.hidden = n < 2; });
    var lb = $('#lb');
    if (lb.hidden) {
      lb.hidden = false;
      document.documentElement.classList.add('is-locked');
      $('.lb__close', lb).focus();
    }
  }

  function closeLightbox(silent) {
    var lb = $('#lb');
    if (lb.hidden) return;
    lb.hidden = true;
    state.lb = -1;
    state.lbList = null;
    if (!state.menu) document.documentElement.classList.remove('is-locked');
    if (!silent && state.lbOpener && document.contains(state.lbOpener)) state.lbOpener.focus();
  }

  /* ---------- copy ---------- */
  function copyText(text) {
    var legacy = function () {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.cssText = 'position:fixed;top:0;left:0;width:2px;height:2px;padding:0;border:0;opacity:0;';
      document.body.appendChild(ta);
      ta.select();
      try { ta.setSelectionRange(0, text.length); } catch (e) {}
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (e2) { ok = false; }
      document.body.removeChild(ta);
      return ok;
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).then(function () { return true; }, function () { return legacy(); });
    }
    return Promise.resolve(legacy());
  }

  function onCopy(btn) {
    var text = btn.getAttribute('data-copy');
    copyText(text).then(function (ok) {
      try { btn.focus({ preventScroll: true }); } catch (e) {}
      if (!ok) {
        var el = document.getElementById(btn.getAttribute('data-select'));
        if (el) {
          var range = document.createRange();
          range.selectNodeContents(el);
          var sel = window.getSelection();
          sel.removeAllRanges();
          sel.addRange(range);
        }
      }
      btn.textContent = tx(ok ? '¡Copiado!' : 'Selecciona y copia');
      clearTimeout(btn._t);
      btn._t = setTimeout(function () { btn.textContent = tx('Copiar'); }, 2400);
    });
  }

  /* ---------- events ---------- */
  document.addEventListener('click', function (e) {
    var tg = e.target;
    var el;
    if ((el = tg.closest('[data-lang]'))) { var l = el.getAttribute('data-lang'); if (l !== LANG) setLang(l, true); return; }
    if ((el = tg.closest('#theme'))) { setTheme(THEME === 'dark' ? 'light' : 'dark'); return; }
    if ((el = tg.closest('#burger'))) { if (state.menu) closeMenu(false); else openMenu(); return; }
    if ((el = tg.closest('[data-filter]'))) {
      var f = el.getAttribute('data-filter');
      if (f !== state.filter) { state.filter = f; state.tick++; renderFilters(); renderGrid(); }
      return;
    }
    if ((el = tg.closest('[data-view]'))) {
      var v = el.getAttribute('data-view');
      if (v !== state.view) { state.view = v; state.tick++; renderGrid(); }
      return;
    }
    if ((el = tg.closest('[data-svc]'))) {
      var k = parseInt(el.getAttribute('data-svc'), 10);
      setOpenService(state.openSvc === k ? -1 : k);
      return;
    }
    if ((el = tg.closest('[data-jump]'))) {
      var target = document.getElementById(el.getAttribute('data-jump'));
      if (target) {
        navLock = Date.now() + 1400;
        $('#nav').classList.remove('is-hidden');
        try { target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' }); } catch (e2) { target.scrollIntoView(); }
      }
      return;
    }
    if ((el = tg.closest('[data-zoom]'))) {
      state.lbOpener = el;
      state.lbList = [{ src: el.getAttribute('data-zoom'), alt: el.getAttribute('data-zoom-alt'), w: +el.getAttribute('data-zoom-w'), h: +el.getAttribute('data-zoom-h') }];
      state.lbTitle = 'Reseñas';
      showLightbox(0);
      return;
    }
    if ((el = tg.closest('[data-piece]'))) {
      state.lbOpener = el;
      state.lbList = null;
      var pos = $$('#detalle [data-piece]').indexOf(el);
      showLightbox(pos > -1 ? pos : parseInt(el.getAttribute('data-piece'), 10));
      return;
    }
    if ((el = tg.closest('[data-lb]'))) {
      var a = el.getAttribute('data-lb');
      if (a === 'close') closeLightbox(false);
      else if (a === 'prev') showLightbox(state.lb - 1);
      else if (a === 'next') showLightbox(state.lb + 1);
      return;
    }
    if ((el = tg.closest('[data-copy]'))) { onCopy(el); return; }
    if ((el = tg.closest('#to-top'))) { scrollToTop(true); return; }
    /* a link to the page that is already open scrolls to its top (or its section) */
    /* «Saltar al contenido»: pasa el foco al título sin cambiar de página */
    if ((el = tg.closest('a.skip'))) { e.preventDefault(); focusTitle(); return; }
    if ((el = tg.closest('a[href^="#"]'))) {
      // las opciones de la barra y del menú del celular son las únicas que llevan cortina
      if (tg.closest('#nav, #menu') && !(e.metaKey || e.ctrlKey || e.shiftKey || e.altKey)) navClickAt = Date.now();
      var href = el.getAttribute('href');
      if (href === location.hash || (href === '#inicio' && !location.hash)) {
        e.preventDefault();
        route(false);
      } else if (state.menu) {
        closeMenu(false);
      }
    }
  });

  document.addEventListener('keydown', function (e) {
    if (state.menu) {
      if (e.key === 'Escape') { e.preventDefault(); closeMenu(true); return; }
      if (e.key === 'Tab') {
        var items = [$('#burger')].concat($$('#menu a'));
        var i = items.indexOf(document.activeElement);
        if (e.shiftKey && i <= 0) { e.preventDefault(); items[items.length - 1].focus(); }
        else if (!e.shiftKey && (i === -1 || i === items.length - 1)) { e.preventDefault(); items[0].focus(); }
      }
      return;
    }
    var lb = $('#lb');
    if (lb.hidden) return;
    if (e.key === 'Escape') { e.preventDefault(); closeLightbox(false); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); showLightbox(state.lb - 1); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); showLightbox(state.lb + 1); }
    else if (e.key === 'Tab') {
      var f = $$('.lb__btn', lb).filter(function (b) { return !b.hidden; });
      var j = f.indexOf(document.activeElement);
      e.preventDefault();
      var next = e.shiftKey ? (j <= 0 ? f.length - 1 : j - 1) : (j === -1 || j === f.length - 1 ? 0 : j + 1);
      f[next].focus();
    }
  });

  window.addEventListener('hashchange', function () { route(false); });
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; window.requestAnimationFrame(onScroll); }
  }, { passive: true });
  var widthTimer = 0;
  window.addEventListener('resize', function () {
    if (state.menu && window.innerWidth > 1080) closeMenu(false);
    setNav(state.nav);
    clearTimeout(widthTimer);
    widthTimer = setTimeout(function () { keepWidths(); setNav(state.nav); }, 120);
  });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { keepWidths(); setNav(state.nav); });

  /* ---------- idioma y tema: cambio en vivo ----------
     El texto fijo de index.html se queda en español en el archivo; al empezar se guarda
     cada texto (y cada alt / aria-label) que tiene traducción en en.js para poder cambiarlo. */
  var STATIC = [];
  var ATTRS = ['alt', 'aria-label', 'title', 'data-zoom-alt'];
  function collectStatic() {
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null), n;
    while ((n = w.nextNode())) {
      var tag = n.parentNode && n.parentNode.nodeName;
      if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'NOSCRIPT') continue;
      var m = n.nodeValue.match(/^(\s*)([\s\S]*?)(\s*)$/);
      var key = m[2].replace(/\s+/g, ' ');
      if (key && EN.t[key] !== undefined && EN.t[key] !== key) STATIC.push({ n: n, es: n.nodeValue, en: m[1] + EN.t[key] + m[3] });
    }
    $$('[' + ATTRS.join('],[') + ']').forEach(function (el) {
      ATTRS.forEach(function (a) {
        var v = el.getAttribute(a);
        if (v && EN.t[v] !== undefined && EN.t[v] !== v) STATIC.push({ el: el, a: a, es: v, en: EN.t[v] });
      });
    });
  }
  function applyStatic() {
    STATIC.forEach(function (x) {
      var v = LANG === 'en' ? x.en : x.es;
      if (x.n) { if (x.n.nodeValue !== v) x.n.nodeValue = v; } else x.el.setAttribute(x.a, v);
    });
  }
  // lo que se vuelve a dibujar al cambiar de idioma no repite su animación de entrada
  function still(root) {
    if (!root) return;
    $$('.rv, .ln, .cu, .in-a, .in-b', root).forEach(function (el) { el.style.animation = 'none'; });
    if (root.classList.contains('is-in')) $$('.scard, .scards__more, .btile', root).forEach(function (el) { el.style.animation = 'none'; });
    var vh = window.innerHeight || 800;
    $$('.io:not(.is-in), .sr:not(.is-in)', root).forEach(function (el) {
      if (el.getBoundingClientRect().top < vh) el.classList.add('is-in');
    });
  }
  function langUI() {
    $$('[data-lang]').forEach(function (b) {
      var on = b.getAttribute('data-lang') === LANG;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', String(on));
    });
  }
  /* La barra no se mueve al cambiar de idioma: cada enlace (y «Hablemos») reserva el ancho
     de su texto más largo entre español e inglés, medido en negrita (la del enlace activo),
     así tampoco cambia de tamaño al marcarse como activo. */
  function keepWidths() {
    $$('.nav__link, .nav__cta').forEach(function (el) {
      el.style.minWidth = '';
      if (!el.offsetParent) return;
      var x = STATIC.filter(function (q) { return q.n && q.n.parentNode === el; })[0];
      if (!x) return;
      var c = el.cloneNode(true), tn = null, w = 0;
      c.removeAttribute('data-nav');
      c.style.cssText = 'position:absolute;left:-9999px;top:0;visibility:hidden;min-width:0;width:auto;' + (el.classList.contains('nav__link') ? 'font-weight:700;' : '');
      Array.prototype.forEach.call(c.childNodes, function (n) { if (n.nodeType === 3 && n.nodeValue === x.n.nodeValue) tn = n; });
      if (!tn) return;
      el.parentNode.appendChild(c);
      [x.es, x.en].forEach(function (v) { tn.nodeValue = v; w = Math.max(w, c.getBoundingClientRect().width); });
      el.parentNode.removeChild(c);
      el.style.minWidth = Math.ceil(w) + 'px';
    });
  }

  /* Al cambiar de idioma los textos cambian de largo; para que lo que se está leyendo
     no salte, se toma como referencia el bloque que está arriba de la pantalla y,
     después de traducir, se corrige el desplazamiento para dejarlo en el mismo lugar. */
  var REDRAWN = '#scards, #bento, #svcs, #xp, #pgrid, #detalle';
  var BLOCKS = '[data-piece], .pcard, .prow, .svc, .xp__item, .scard, .btile, .pdx__item, .hs-project, .pd__meta, .next';
  function langAnchor() {
    if ((window.pageYOffset || 0) < 1) return null;
    var nav = $('#nav'), y = (nav.classList.contains('is-hidden') ? 0 : nav.offsetHeight) + 16;
    var el = document.elementFromPoint(Math.round(window.innerWidth / 2), y);
    if (!el || nav.contains(el)) return null;
    var a = { el: el, top: el.getBoundingClientRect().top };
    var box = el.closest(REDRAWN);
    if (box) {
      var blk = el.closest(BLOCKS), list = $$(BLOCKS, box);
      a.box = box;
      a.idx = blk && box.contains(blk) ? list.indexOf(blk) : -1;
      a.el = a.idx > -1 ? blk : box;
      a.top = a.el.getBoundingClientRect().top;
    }
    return a;
  }
  function keepAnchor(a) {
    if (!a) return;
    var el = a.el;
    if (!document.contains(el)) el = a.idx > -1 ? $$(BLOCKS, a.box)[a.idx] : null;
    if (!el) return;
    var d = el.getBoundingClientRect().top - a.top;
    if (Math.abs(d) > 1) { navLock = Date.now() + 600; window.scrollBy(0, d); }
  }

  function setLang(l, save) {
    if (state.busy) { setTimeout(function () { setLang(l, save); }, 300); return; }
    var anchor = langAnchor();
    LANG = l === 'en' ? 'en' : 'es';
    if (save) { try { localStorage.setItem('hs-lang', LANG); } catch (e) {} }
    document.documentElement.lang = LANG;
    applyStatic();
    renderMarquee(); renderServiceCards(); renderBento(); renderServices(); renderXP(); renderFilters(); renderGrid();
    if (state.page === 'proyecto' && state.project) renderDetail(state.project);
    ['#scards', '#bento', '#svcs', '#xp', '#pgrid', '#detalle'].forEach(function (sel) { still($(sel)); });
    $$('[data-copy]').forEach(function (b) { clearTimeout(b._t); b.textContent = tx('Copiar'); });
    $('#burger').setAttribute('aria-label', tx(state.menu ? 'Cerrar menú' : 'Abrir menú'));
    if (state.route) document.title = titleFor(state.route) + ' · hsoul Creative Lab';
    langUI();
    themeUI();
    setNav(state.nav);
    keepAnchor(anchor);
    watch();
  }

  /* Modo claro / oscuro: la elección se guarda en el navegador. El atributo data-theme
     se pone en <head> antes de pintar (index.html), así no hay destello al cargar. */
  var THEME = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  function themeUI() {
    var b = $('#theme'), dark = THEME === 'dark';
    var label = tx(dark ? 'Activar modo claro' : 'Activar modo oscuro');
    b.setAttribute('aria-label', label);
    b.title = label;
    var meta = $('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', dark ? '#0d1026' : '#223dcc');
  }
  function setTheme(th) {
    function go() {
      THEME = th;
      if (th === 'dark') document.documentElement.setAttribute('data-theme', 'dark');
      else document.documentElement.removeAttribute('data-theme');
      try { localStorage.setItem('hs-theme', th); } catch (e) {}
      themeUI();
    }
    // transición suave entre temas donde el navegador lo permite
    if (document.startViewTransition && !reduced) document.startViewTransition(go); else go();
  }

  /* ---------- start ---------- */
  collectStatic();
  keepWidths();
  document.documentElement.lang = LANG;
  if (LANG === 'en') applyStatic();
  langUI();
  themeUI();
  renderMarquee();
  renderSocial();
  renderServiceCards();
  renderBento();
  renderServices();
  renderXP();
  renderFilters();
  renderGrid();
  route(true);
  document.documentElement.classList.remove('i18n-wait');
})();
