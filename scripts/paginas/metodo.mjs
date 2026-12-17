import { documento, SITIO, CINCO_PASOS, sello } from '../lib/site.mjs';
import { escapeHtml } from '../lib/markdown.mjs';

const CORRECCIONES = [
  {
    version: '0.1',
    fecha: '16 de diciembre de 2026',
    cambios: [
      'Núcleo inicial: portada, salas 01, 04 y 06, caso Cybersyn, gabinete de saberes, máquina de objeciones, mapa del argumento, fuentes, método y taller.',
      'Se retiran de las páginas públicas las notas internas de verificación editorial. Quedan solo en el taller de edición y en PENDIENTES.md.',
      'Caso Cybersyn: la cifra de unos 200 camiones se atribuye a un testimonio de la época, no a una estadística.',
      'Tablero del exceso: se añaden la oferta alimentaria mundial (3.013 kcal por persona al día, FAO vía OWID) y una referencia ilustrativa de 2.100 kcal, marcada como valor editorial de certeza C, sin presentarla como estándar.',
      'Salas 02, 03, 05 y 07: en preparación. Su ficha del mapa es pública; el texto completo no.',
      'Licencia propuesta: contenido CC BY-SA 4.0 y código MIT, en revisión.'
    ]
  }
];

export function paginaMetodo() {
  const pasos = CINCO_PASOS.map((p) => `<li class="paso-lectura">
      <span class="paso-num" aria-hidden="true">${p.n}</span>
      <h3>${escapeHtml(p.titulo)}</h3>
      <p>${escapeHtml(p.texto)}</p>
    </li>`).join('\n');

  const cambios = CORRECCIONES.map((c) => `<article class="correccion">
      <header class="correccion-cabecera">
        <p class="etiqueta">Versión ${escapeHtml(c.version)}</p>
        <p class="correccion-fecha">${escapeHtml(c.fecha)}</p>
      </header>
      <ul class="lista-simple">
        ${c.cambios.map((x) => `<li>${escapeHtml(x)}</li>`).join('\n        ')}
      </ul>
    </article>`).join('\n');

  const cuerpo = `<header class="hero-pagina">
  <div class="contenedor">
    <p class="etiqueta etiqueta--hero">Método · Línea roja · Correcciones</p>
    <h1>Cómo se hace el expediente, <em>y qué no va a estar acá</em>.</h1>
    <p class="hero-pagina-bajada">Un sitio que pide evidencia tiene que mostrar su propio método. Acá están las reglas con las que se escribe, lo que no se publica y cómo se corrige.</p>
  </div>
</header>

<div class="contenedor metodo-layout">
  <nav class="metodo-indice" aria-label="Índice del método">
    <p class="etiqueta">En esta página</p>
    <a href="#metodo">El método</a>
    <a href="#sellos">Sellos de certeza</a>
    <a href="#tres-columnas">Tres columnas</a>
    <a href="#linea-roja">Línea roja</a>
    <a href="#correcciones">Correcciones</a>
    <a href="#licencia">Licencia</a>
    <a href="#casa">Contrapensar</a>
  </nav>

  <div class="metodo-cuerpo">
    <section class="seccion metodo-seccion" id="metodo">
      <p class="etiqueta">El método</p>
      <h2>Cinco pasos. Ninguno es opcional.</h2>
      <p>La hipótesis se prueba; no se predica. Cada sala examina un dominio con la misma estructura para que puedas revisarla sin confiar en nosotros.</p>
      <ol class="pasos-lectura">
        ${pasos}
      </ol>
      <p class="nota-cierre">Qué nos haría revisar un veredicto: evidencia replicada que contradiga el cargo, un caso que muestre un límite no previsto o una crítica que deje sin base una afirmación. Cada sala declara sus límites y lo que todavía no sabe.</p>
    </section>

    <section class="seccion metodo-seccion" id="sellos">
      <p class="etiqueta">Sellos de certeza</p>
      <h2>A, B o C. No es una nota.</h2>
      <div class="sellos-explicados">
        <div class="sello-card">
          <p class="sello-card-sello">${sello('A', 'Evidencia fuerte')}</p>
          <p>Consenso empírico amplio, replicado, con límites conocidos.</p>
        </div>
        <div class="sello-card">
          <p class="sello-card-sello">${sello('B', 'Evidencia media')}</p>
          <p>Estudios sólidos, pero contestados o dependientes del contexto.</p>
        </div>
        <div class="sello-card">
          <p class="sello-card-sello">${sello('C', 'Hipótesis')}</p>
          <p>Sugerente, sin base suficiente. Se publica para pensar, no para afirmar.</p>
        </div>
      </div>
      <p>Los modelos y simulaciones del sitio son <strong>ilustrativos</strong>: muestran cómo cambian los incentivos o las curvas, no predicen sociedades. Cuando una cifra tiene una advertencia metodológica, la advertencia viaja con la cifra.</p>
    </section>

    <section class="seccion metodo-seccion" id="tres-columnas">
      <p class="etiqueta">Regla de lectura</p>
      <h2>Dato, interpretación y valor no son lo mismo.</h2>
      <div class="tres-columnas">
        <div class="tres-columna">
          <p class="etiqueta">Dato</p>
          <p>Lo que se observó, con su incertidumbre.</p>
        </div>
        <div class="tres-columna">
          <p class="etiqueta">Interpretación</p>
          <p>Lo que creemos que significa.</p>
        </div>
        <div class="tres-columna">
          <p class="etiqueta">Valor</p>
          <p>Lo que elegimos como bueno. La ciencia no decide esto por nosotros.</p>
        </div>
      </div>
      <p>La ciencia puede mostrar que algo es posible, qué cuesta y qué condiciones necesita. No puede probar que la libertad sea mejor. Eso lo firmas tú.</p>
    </section>

    <section class="seccion metodo-seccion metodo-seccion--roja" id="linea-roja">
      <p class="etiqueta etiqueta--senal">Línea roja</p>
      <h2>Lo que este sitio no publica.</h2>
      <p>Isotropía es análisis, historia y evidencia. No es un manual. La línea roja no es una formalidad: define qué contenido queda fuera aunque «probara» algo.</p>
      <ul class="lista-roja">
        <li>Contenido operativo, instrucciones de acción directa, tácticas, sabotaje o clandestinidad.</li>
        <li>Objetivos, personas o instalaciones; datos personales sensibles de cualquier persona.</li>
        <li>Armas, explosivos, técnicas de evasión o cualquier cómo-hacer de seguridad ofensiva.</li>
        <li>Contenido ilegal o que ponga en riesgo a terceros.</li>
      </ul>
      <p>La seguridad se trata como <strong>cuidado</strong>, no como clandestinidad. La agresión también se analiza como objeto de estudio, con datos y fuentes; nunca como propuesta. Si una colaboración cruza la línea, no se edita: se rechaza.</p>
    </section>

    <section class="seccion metodo-seccion" id="correcciones">
      <p class="etiqueta">Correcciones públicas</p>
      <h2>Si nos equivocamos, se ve.</h2>
      <p>Las correcciones se registran acá con fecha y versión. No se borran sin dejar rastro. ¿Ves un dato mal citado, una fecha dudosa, una fuente mal atribuida o un enlace roto? Escribe a <a href="mailto:${SITIO.contacto}">${SITIO.contacto}</a> con el dato y, si puedes, la fuente.</p>
      <div class="correcciones-lista">
        ${cambios}
      </div>
    </section>

    <section class="seccion metodo-seccion" id="licencia">
      <p class="etiqueta">Licencia propuesta</p>
      <h2>Compartir, copiar, corregir.</h2>
      <p><strong>Propuesta en revisión.</strong> Todavía no hay una licencia aprobada en firme. Lo que se propone es:</p>
      <ul class="lista-simple">
        <li><strong>Contenido:</strong> Creative Commons BY-SA 4.0 (reconocimiento, compartir igual).</li>
        <li><strong>Código:</strong> MIT.</li>
        <li><strong>Datos:</strong> según la fuente de cada dato; el tablero conserva año, fuente y nota metodológica.</li>
      </ul>
      <p>Hasta que la licencia se apruebe, los archivos la muestran como propuesta. Para usos puntuales, escribe a <a href="mailto:${SITIO.contacto}">${SITIO.contacto}</a>.</p>
    </section>

    <section class="seccion metodo-seccion" id="casa">
      <p class="etiqueta">La casa</p>
      <h2>¿Qué es «Contrapensar»?</h2>
      <p><strong>Contrapensar</strong> es la revista digital de la <strong>Asamblea Libertaria Cordillera</strong> (ALC). Isotropía es un proyecto hermano de la misma casa editorial, con identidad propia: no es la revista ni reproduce sus textos.</p>
      <p>El pie de página lleva a esta explicación porque la revista todavía no tiene una dirección pública verificada. Mientras no la tenga, no inventamos un enlace: cuando esté confirmada, este enlace apuntará a ella y se anotará en las correcciones.</p>
      <p>Isotropía se publica como sitio hermano, fuera del hub principal de Antarquia.</p>
    </section>
  </div>
</div>`;

  return documento({
    titulo: 'Método y línea roja',
    descripcion: 'Método de Isotropía: cinco pasos, sellos de certeza A/B/C, regla de tres columnas, línea roja de contenidos, correcciones públicas, licencia propuesta y qué es Contrapensar.',
    ruta: '/metodo/',
    cuerpo,
    bodyClass: 'pagina-metodo'
  });
}
