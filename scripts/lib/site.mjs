import { escapeHtml } from './markdown.mjs';

export const SITIO = {
  nombre: 'Isotropía',
  url: 'https://isotropia.antarquia.cl',
  descripcion: 'Isotropía: el expediente científico del anarquismo. Siete salas, una hipótesis y todas las objeciones sobre la mesa.',
  contacto: 'antarquia@riseup.net'
};

export const CSP_META = "default-src 'self'; base-uri 'self'; object-src 'none'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'self'; frame-src 'none'; form-action 'none'";

export const SALAS = [
  {
    n: '01',
    slug: 'naturaleza-coopera',
    ruta: '/salas/naturaleza-coopera/',
    titulo: 'La naturaleza coopera',
    titularHtml: 'La naturaleza <em>coopera</em>.',
    dominio: 'Biología y juegos',
    sellos: 'Biología · Teoría de juegos · Antropología',
    pregunta: '¿La naturaleza es solo competencia?',
    cargo: 'la cooperación no es una excepción ni una ingenuidad; es una fuerza evolutiva.',
    veredicto: 'B',
    veredictoTexto: 'Evidencia media',
    veredictoCompleto: 'B · Evidencia media',
    resumen: 'La cooperación no es una excepción ni una ingenuidad: es una fuerza evolutiva. Pero no prueba que la naturaleza sea buena.',
    resumenMapa: 'La cooperación es real y extendida; la jerarquía no es la única forma estable. La naturaleza es un repertorio de posibilidades, no un modelo moral.',
    disponible: true,
    cta: 'Abrir la sala →',
    archivo: 'sala-01.md'
  },
  {
    n: '02',
    slug: '',
    ruta: '',
    titulo: 'Sin Estado se vivió',
    titularHtml: 'Sin Estado <em>se vivió</em>.',
    dominio: 'Antropología e historia',
    sellos: 'Antropología · Historia · Arqueología',
    pregunta: '¿Se puede vivir sin Estado?',
    cargo: 'las sociedades sin Estado no son una contradicción; existieron y existen, con instituciones para impedir la concentración de poder.',
    veredicto: 'B',
    veredictoTexto: 'Evidencia media',
    veredictoCompleto: 'B · Evidencia media',
    resumen: 'Existen y existieron sociedades sin Estado, con instituciones para impedir la concentración de poder. No todas eran igualitarias.',
    resumenMapa: 'La ausencia de Estado es posible y ha sido sostenible; no es automáticamente justa. Requiere instituciones, no solo ausencia de gobierno.',
    disponible: false,
    cta: 'Ver el mapa de la sala →'
  },
  {
    n: '03',
    slug: '',
    ruta: '',
    titulo: 'Los comunes funcionan',
    titularHtml: 'Los comunes <em>funcionan</em>.',
    dominio: 'Economía institucional',
    sellos: 'Economía política · Instituciones · Ecología',
    pregunta: '¿Quién decide lo que es de todos?',
    cargo: 'los recursos comunes se pueden gobernar sin privatización ni control estatal.',
    veredicto: 'A/B',
    veredictoTexto: 'Evidencia fuerte a escala media',
    veredictoCompleto: 'A/B · Evidencia fuerte a escala media',
    resumen: 'Los recursos comunes se pueden gobernar sin privatización ni control estatal. La escala y el diseño institucional lo cambian todo.',
    resumenMapa: 'Evidencia fuerte a escala media; el escalamiento exige federación, apoyo externo y diseño institucional.',
    disponible: false,
    cta: 'Ver el mapa de la sala →'
  },
  {
    n: '04',
    slug: 'redes',
    ruta: '/salas/redes/',
    titulo: 'Las redes no necesitan centro',
    titularHtml: 'Las redes no necesitan <em>centro</em>.',
    dominio: 'Ciencia de redes y cibernética',
    sellos: 'Ciencia de redes · Cibernética · Historia de internet',
    pregunta: '¿Puede una red funcionar sin centro?',
    cargo: 'las redes descentralizadas pueden ser robustas, eficientes y escalables; la centralización crea fragilidad.',
    veredicto: 'B',
    veredictoTexto: 'Evidencia media',
    veredictoCompleto: 'B · Evidencia media',
    resumen: 'Las redes descentralizadas son robustas ante fallos al azar y frágiles ante ataques dirigidos. La topología no es destino.',
    resumenMapa: 'La descentralización tiene ventajas y costos; no es una garantía. La seguridad y la redundancia son parte del diseño.',
    disponible: true,
    cta: 'Abrir la sala →',
    archivo: 'sala-04.md'
  },
  {
    n: '05',
    slug: '',
    ruta: '',
    titulo: 'La jerarquía tiene costos',
    titularHtml: 'La jerarquía tiene <em>costos</em>.',
    dominio: 'Organización y psicología',
    sellos: 'Organización · Psicología · Sociología',
    pregunta: '¿La jerarquía es eficiente?',
    cargo: 'la jerarquía no es gratis; tiene costos medibles en información, motivación, innovación y control.',
    veredicto: 'B',
    veredictoTexto: 'Evidencia media',
    veredictoCompleto: 'B · Evidencia media',
    resumen: 'Mandar no es gratis: se pierde información, se apaga la motivación y se concentra el poder. A veces sigue siendo útil. Depende de la tarea.',
    resumenMapa: 'La jerarquía es una tecnología con costos y beneficios; no es la forma «natural» ni la única eficiente. La mejor forma depende de la tarea.',
    disponible: false,
    cta: 'Ver el mapa de la sala →'
  },
  {
    n: '06',
    slug: 'producir',
    ruta: '/salas/producir/',
    titulo: 'Producir sin sobreproducir',
    titularHtml: 'Producir sin <em>sobreproducir</em>.',
    dominio: 'Ecología y economía política',
    sellos: 'Ecología · Economía política · Organización de la producción',
    pregunta: '¿Por qué se produce tanto y se desperdicia tanto?',
    cargo: 'el sistema actual produce escasez y desperdicio al mismo tiempo; se puede organizar la producción de otra forma.',
    veredicto: 'B',
    veredictoTexto: 'Evidencia media',
    veredictoCompleto: 'B · Evidencia media',
    resumen: 'El sistema actual produce escasez y desperdicio al mismo tiempo. Se puede organizar la producción de otra forma; no hay una sola, ni es automática.',
    resumenMapa: 'El sistema actual es ineficiente en términos humanos y ecológicos; las alternativas existen, pero no son automáticas ni indoloras.',
    disponible: true,
    cta: 'Abrir la sala →',
    archivo: 'sala-06.md'
  },
  {
    n: '07',
    slug: '',
    ruta: '',
    titulo: 'La libertad se puede medir',
    titularHtml: 'La libertad se puede <em>medir</em>.',
    dominio: 'Psicología y política',
    sellos: 'Psicología · Ciencias políticas · Sociología',
    pregunta: '¿Se puede medir la libertad?',
    cargo: 'la autonomía, la confianza y la participación se correlacionan con bienestar y salud social; el autoritarismo tiene costos.',
    veredicto: 'B',
    veredictoTexto: 'Evidencia media',
    veredictoCompleto: 'B · Evidencia media',
    resumen: 'La autonomía, la confianza y la participación se asocian con bienestar. Los indicadores son contestados; la libertad no cabe en un solo índice.',
    resumenMapa: 'La libertad tiene beneficios medibles, pero los indicadores son contestados. No se puede reducir la libertad a un índice.',
    disponible: false,
    cta: 'Ver el mapa de la sala →'
  }
];

export const salasDisponibles = SALAS.filter((s) => s.disponible);

export function salaPorNumero(n) {
  return SALAS.find((s) => s.n === n);
}

export function rutaSala(n) {
  const sala = salaPorNumero(n);
  return sala && sala.disponible ? sala.ruta : `/mapa/#sala-${n}`;
}

export const DOMINIOS = [
  { sala: '01', dominio: 'Biología', pregunta: '¿La cooperación existe sin coordinador?' },
  { sala: '02', dominio: 'Antropología', pregunta: '¿Se puede vivir sin Estado?' },
  { sala: '03', dominio: 'Economía', pregunta: '¿Quién cuida lo común?' },
  { sala: '04', dominio: 'Redes', pregunta: '¿Puede una red vivir sin centro?' },
  { sala: '05', dominio: 'Organización', pregunta: '¿Cuánto cuesta mandar?' },
  { sala: '06', dominio: 'Ecología', pregunta: '¿Por qué se produce de más?' },
  { sala: '07', dominio: 'Psicología', pregunta: '¿Se puede medir la libertad?' }
];

export const CINCO_PASOS = [
  { n: '1', titulo: 'Cargo', texto: 'La afirmación que se somete a prueba. Se escribe para poder ser refutada.' },
  { n: '2', titulo: 'Pruebas', texto: 'Datos, estudios, casos y modelos. Cada afirmación tiene fuente o se declara como hipótesis.' },
  { n: '3', titulo: 'Objeción', texto: 'La mejor versión de la crítica. No un muñeco de paja: el argumento que nos obliga a pensar.' },
  { n: '4', titulo: 'Veredicto provisional', texto: 'A, B o C. Qué se puede afirmar hoy y qué no.' },
  { n: '5', titulo: 'Dinámica', texto: 'Una simulación, un tablero o un mapa para tocar la idea con las manos. No es adorno: termina en una conclusión.' }
];

export const OBJECIONES_PORTADA = [
  {
    n: '01',
    titulo: '«La gente es egoísta.»',
    fuerte: 'La cooperación es frágil; en cuanto hay un aprovechador, se desmorona.',
    respuesta: 'La evidencia muestra que la cooperación se sostiene bajo condiciones: futuro compartido, sanción, reputación, instituciones. No es automática.',
    veredicto: 'B · Parcialmente cierta.'
  },
  {
    n: '02',
    titulo: '«No escala.»',
    fuerte: 'Los comunes y las asambleas funcionan en pueblos chicos, no en sociedades complejas.',
    respuesta: 'La escala es un problema real. Hay mecanismos de federación y coordinación, pero no hay prueba de que funcionen en todo.',
    veredicto: 'B · Evidencia media.'
  },
  {
    n: '03',
    titulo: '«El problema del cálculo es real.»',
    fuerte: 'Sin precios, nadie sabe qué producir ni cuánto cuesta realmente.',
    respuesta: 'Cierto para la planificación central. El anarquismo no tiene por qué ser un plan central; pero tampoco escapa al problema de coordinar información dispersa.',
    veredicto: 'B · Evidencia media.'
  }
];

export const GABINETE_DESTACADOS = [
  {
    id: 'kropotkin',
    nombre: 'Kropotkin',
    campo: 'Biología y geografía',
    idea: 'La ayuda mutua como factor de evolución.',
    tomar: 'La cooperación como pregunta científica.',
    dejar: 'La idealización de la naturaleza y la prueba anecdótica.'
  },
  {
    id: 'ostrom',
    nombre: 'Elinor Ostrom',
    campo: 'Economía política',
    idea: 'Los comunes se gobiernan con reglas, no con buenas intenciones.',
    tomar: 'Diseño institucional, monitoreo, sanción gradual.',
    dejar: 'La escala media como si fuera toda la escala.'
  },
  {
    id: 'beer',
    nombre: 'Stafford Beer',
    campo: 'Cibernética',
    idea: 'Organizar como un sistema viable que se regula a sí mismo.',
    tomar: 'Variedad, retroalimentación, diseño de coordinación.',
    dejar: 'La tentación tecnocrática y la ilusión de un cerebro central.'
  }
];

export const PREGUNTAS_ABIERTAS = [
  '¿Cómo escalar comunes más allá de la escala media?',
  '¿Cómo coordinar la producción sin señales de precio? ¿Con qué instituciones?',
  '¿Cómo evitar el poder informal en organizaciones planas?',
  '¿Cómo sostener la seguridad bajo represión?',
  '¿Puede la tecnología descentralizada resistir la concentración del cómputo?',
  '¿Cuáles son los costos de transición y quién los paga?',
  '¿Cuánto de la evidencia es WEIRD y cuánto es universal?',
  '¿Se puede medir la libertad sin reducirla a un índice?',
  '¿Qué pasa con la escala de los casos contemporáneos?',
  '¿Qué evidencia nos haría abandonar la hipótesis?'
];

export function sello(nivel, texto, { rotado = false, extra = '', etiqueta = '' } = {}) {
  const limpio = String(nivel).toUpperCase().replace(/[^A-Z/]/g, '');
  const claseNivel = limpio.includes('A') ? 'sello--a' : limpio.includes('C') ? 'sello--c' : 'sello--b';
  const clases = ['sello', claseNivel, rotado ? 'sello--rotado' : '', extra].filter(Boolean).join(' ');
  const aria = etiqueta ? ` role="img" aria-label="${escapeHtml(etiqueta)}"` : '';
  return `<span class="${clases}"${aria}><span class="sello-nivel">${escapeHtml(limpio)}</span><span class="sello-texto">${escapeHtml(texto)}</span></span>`;
}

export function selloDeSala(sala, opciones = {}) {
  return sello(sala.veredicto, sala.veredictoTexto, {
    etiqueta: `Veredicto provisional: ${sala.veredictoCompleto}`,
    ...opciones
  });
}

export function etiqueta(texto, { senal = false, extra = '' } = {}) {
  return `<p class="etiqueta${senal ? ' etiqueta--senal' : ''}${extra ? ` ${extra}` : ''}">${escapeHtml(texto)}</p>`;
}

function enlaceNav(href, texto, activa, extra = '') {
  const esActiva = activa && (activa === href || (href !== '/' && activa.startsWith(href)));
  const aria = esActiva ? ' aria-current="page"' : '';
  const cls = extra ? ` class="${extra}"` : '';
  return `<a href="${href}"${cls}${aria}>${texto}</a>`;
}

function cabecera(activa) {
  const nav = [
    enlaceNav('/#las-siete-salas', 'Las salas', activa),
    enlaceNav('/mapa/', 'Mapa del argumento', activa),
    enlaceNav('/objeciones/', 'Objeciones', activa),
    enlaceNav('/gabinete/', 'Gabinete', activa),
    enlaceNav('/fuentes/', 'Fuentes', activa),
    enlaceNav('/taller/', 'Taller', activa, 'nav-taller')
  ].join('\n');
  const navMovil = [
    enlaceNav('/#las-siete-salas', 'Las salas', activa),
    enlaceNav('/mapa/', 'Mapa del argumento', activa),
    enlaceNav('/objeciones/', 'Objeciones', activa),
    enlaceNav('/gabinete/', 'Gabinete', activa),
    enlaceNav('/taller/', 'Taller', activa),
    enlaceNav('/fuentes/', 'Fuentes', activa),
    enlaceNav('/metodo/', 'Método y línea roja', activa)
  ].join('\n');
  return `<a class="saltar" href="#contenido">Saltar al contenido</a>
<header class="cabecera">
  <div class="contenedor cabecera-interior">
    <a class="marca" href="/" aria-label="Isotropía, portada">
      <span class="marca-nombre">Isotropía</span>
      <span class="marca-bajada">El centro está en todas partes.</span>
    </a>
    <nav class="nav-escritorio" aria-label="Navegación principal">
      ${nav}
      <a class="boton boton--senal boton--pequeno" href="/#armar">Armá tu expediente</a>
    </nav>
    <details class="menu-movil">
      <summary class="boton boton--contorno">Menú</summary>
      <nav class="menu-movil-panel" aria-label="Navegación móvil">
        <p class="etiqueta etiqueta--clara">Navegación</p>
        ${navMovil}
        <a class="boton boton--senal menu-movil-cta" href="/#armar">Armá tu expediente</a>
        <p class="menu-movil-nota">Sitio sin cookies. Sin rastreo. Sin publicidad.</p>
      </nav>
    </details>
  </div>
</header>`;
}

function pie() {
  return `<footer class="pie">
  <div class="contenedor">
    <div class="pie-grid">
      <div class="pie-marca">
        <p class="pie-logotipo">Isotropía</p>
        <p class="pie-bajada">El centro está en todas partes.</p>
        <p class="pie-linea">No hay centro. Hay evidencia.</p>
      </div>
      <div>
        <p class="etiqueta etiqueta--clara">La casa</p>
        <p>Un proyecto de la Asamblea Libertaria Cordillera. Parte de Antarquia, fuera del hub principal.</p>
        <p class="pie-nota">Publicado como sitio hermano, con identidad propia.</p>
      </div>
      <div>
        <p class="etiqueta etiqueta--clara">Licencia</p>
        <p>Contenido: CC BY-SA 4.0 (propuesta en revisión). Código: MIT. Datos: según su fuente.</p>
        <p class="pie-nota">Sin cookies. Sin analytics de terceros. Sin fuentes externas. Sin publicidad.</p>
      </div>
      <nav class="pie-nav" aria-label="Enlaces del pie">
        <p class="etiqueta etiqueta--clara">Expediente</p>
        <a href="/mapa/">Mapa del argumento</a>
        <a href="/fuentes/">Fuentes y bibliografía</a>
        <a href="/metodo/#correcciones">Correcciones y changelog</a>
        <a href="/metodo/">Línea roja y método</a>
        <a href="mailto:${SITIO.contacto}">Contacto</a>
        <a href="/metodo/#casa">Contrapensar</a>
      </nav>
    </div>
    <p class="pie-rojo"><strong>Línea roja:</strong> Análisis, historia y evidencia. Nada de contenido operativo, objetivos, armas, sabotaje ni datos personales. La seguridad se trata como cuidado, no como clandestinidad.</p>
    <p class="pie-final">© 2026 Asamblea Libertaria Cordillera · Isotropía · Hecho en Chile · Sin cookies, sin rastreo, sin publicidad.</p>
  </div>
</footer>`;
}

export function documento({
  titulo,
  descripcion,
  ruta,
  cuerpo,
  scripts = [],
  bodyClass = '',
  beta = false,
  noindex = false,
  og = true
}) {
  const title = titulo === SITIO.nombre ? `${SITIO.nombre} — No hay centro. Hay evidencia.` : `${titulo} — ${SITIO.nombre}`;
  const robots = beta || noindex ? 'noindex, nofollow' : 'index, follow';
  const canonical = !beta && !noindex ? `\n  <link rel="canonical" href="${SITIO.url}${ruta}">` : '';
  const ogTags = og ? `
  <meta property="og:type" content="website">
  <meta property="og:locale" content="es_CL">
  <meta property="og:site_name" content="${SITIO.nombre}">
  <meta property="og:title" content="${escapeHtml(title)}">
  <meta property="og:description" content="${escapeHtml(descripcion)}">` : '';
  const scriptsHtml = ['/js/app.js', ...scripts]
    .filter((s, i, arr) => arr.indexOf(s) === i)
    .map((src) => `\n  <script type="module" src="${src}"></script>`)
    .join('');
  return `<!DOCTYPE html>
<html lang="es-CL">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(title)}</title>
  <meta name="description" content="${escapeHtml(descripcion)}">
  <meta name="theme-color" content="#F3EEE5">
  <meta name="color-scheme" content="light">
  <meta name="referrer" content="strict-origin-when-cross-origin">
  <meta http-equiv="Content-Security-Policy" content="${CSP_META}">
  <meta name="robots" content="${robots}">${canonical}${ogTags}
  <link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="/css/isotropia.css">${scriptsHtml}
</head>
<body class="${bodyClass}">
${cabecera(ruta)}
<main id="contenido" tabindex="-1">
${cuerpo}
</main>
${pie()}
</body>
</html>
`;
}

// Diagrama decorativo de isotropía: flechas desde varios puntos, ninguna
// dirección privilegiada. Se dibuja una vez al cargar (CSS animations).
export function diagramaIsotropia() {
  const origenes = [
    [104, 96], [286, 72], [430, 128], [156, 230], [338, 234], [76, 352], [412, 340]
  ];
  const direcciones = [-2.55, -1.65, -0.8, -0.15, 0.55, 1.3, 2.15];
  const partes = [];
  partes.push('<rect class="hero-marco" x="10" y="10" width="500" height="420" fill="none" stroke="currentColor" stroke-width="1.2"/>');
  const grid = [];
  for (let x = 74; x < 510; x += 64) grid.push(`<path d="M${x} 10V430"/>`);
  for (let y = 74; y < 430; y += 64) grid.push(`<path d="M10 ${y}H510"/>`);
  partes.push(`<g class="hero-reticula" aria-hidden="true">${grid.join('')}</g>`);
  partes.push('<circle class="hero-orbita" cx="260" cy="220" r="168" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="3 9"/>');
  let k = 0;
  origenes.forEach(([ox, oy], idx) => {
    direcciones.forEach((ang, j) => {
      const rot = ang + idx * 0.24;
      const largo = 54 + ((idx * 7 + j * 11) % 46);
      const x2 = ox + Math.cos(rot) * largo;
      const y2 = oy + Math.sin(rot) * largo;
      // punta de flecha de dos trazos
      const h1x = x2 - Math.cos(rot - 0.48) * 9;
      const h1y = y2 - Math.sin(rot - 0.48) * 9;
      const h2x = x2 - Math.cos(rot + 0.48) * 9;
      const h2y = y2 - Math.sin(rot + 0.48) * 9;
      const color = (idx + j) % 3 === 0 ? ' flecha--senal' : '';
      const d = `M${ox.toFixed(1)} ${oy.toFixed(1)}L${x2.toFixed(1)} ${y2.toFixed(1)}M${h1x.toFixed(1)} ${h1y.toFixed(1)}L${x2.toFixed(1)} ${y2.toFixed(1)}L${h2x.toFixed(1)} ${h2y.toFixed(1)}`;
      partes.push(`<g class="flecha f${k % 7}${color}"><path d="${d}"/></g>`);
      k += 1;
    });
    partes.push(`<circle class="hero-origen" cx="${ox}" cy="${oy}" r="4.2"/>`);
  });
  return `<svg class="hero-diagrama" viewBox="0 0 520 440" aria-hidden="true" focusable="false">${partes.join('')}</svg>`;
}

// Puntos de los siete dominios para la sección de la hipótesis (portada).
export function diagramaDominios() {
  const posiciones = [
    [210, 52], [330, 96], [372, 190], [322, 292], [206, 320], [92, 252], [82, 138]
  ];
  const grupos = DOMINIOS.map((d, idx) => {
    const [x, y] = posiciones[idx];
    const lineas = [];
    for (let a = 0; a < 6; a += 1) {
      const ang = (Math.PI * 2 * a) / 6 + idx * 0.35;
      const r1 = 12;
      const r2 = 28 + (a % 2) * 8;
      const x1 = (x + Math.cos(ang) * r1).toFixed(1);
      const y1 = (y + Math.sin(ang) * r1).toFixed(1);
      const x2 = (x + Math.cos(ang) * r2).toFixed(1);
      const y2 = (y + Math.sin(ang) * r2).toFixed(1);
      lineas.push(`<path d="M${x1} ${y1}L${x2} ${y2}"/>`);
    }
    return `<g class="punto-dominio" data-punto="${d.sala}" transform="translate(${x} ${y})">
      <g class="punto-rayos">${lineas.join('')}</g>
      <circle class="punto-circulo" cx="0" cy="0" r="15"/>
      <text class="punto-num" x="0" y="4" text-anchor="middle">${d.sala}</text>
    </g>`;
  }).join('');
  return `<svg class="dominios-svg" viewBox="0 0 440 372" role="img" aria-label="Mapa esquemático de los siete dominios del expediente">
    <circle class="dominios-orbita" cx="220" cy="186" r="162"/>
    <circle class="dominios-orbita dominios-orbita--interior" cx="220" cy="186" r="82"/>
    <path class="dominios-eje" d="M20 186H420M220 18V354"/>
    ${grupos}
  </svg>`;
}

export function listaEnlaces(items) {
  return items.map((i) => `<a href="${i.href}">${escapeHtml(i.texto)}</a>`).join('\n');
}
