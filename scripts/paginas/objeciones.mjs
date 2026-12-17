import { documento, SALAS, rutaSala, sello } from '../lib/site.mjs';
import { escapeHtml, parseSections, plainText, renderMarkdown, renderSeccion, slugify } from '../lib/markdown.mjs';
import { DOC } from '../lib/contenido.mjs';
import { SITIO } from '../lib/site.mjs';

const CLASES_SUB = [
  [/versión fuerte/i, 'ficha-version'],
  [/^qué dice la evidencia/i, 'ficha-evidencia'],
  [/^qué no dice la evidencia/i, 'ficha-contra'],
  [/^la respuesta/i, 'ficha-respuesta'],
  [/^lo que queda abierto/i, 'ficha-abierto'],
  [/^fuentes/i, 'ficha-fuentes']
];

function claseSub(titulo) {
  for (const [re, clase] of CLASES_SUB) {
    if (re.test(titulo)) return clase;
  }
  return 'ficha-otra';
}

function extraerCampo(cuerpo, nombre) {
  for (const linea of cuerpo.split('\n')) {
    const m = linea.match(new RegExp(`^\\*\\*${nombre}:\\*\\*\\s*(.+)$`, 'i'));
    if (m) return plainText(m[1]).trim();
  }
  return '';
}

function enlazarSalas(texto) {
  return escapeHtml(texto).replace(/\b(0[1-7])\b/g, (num) => `<a href="${rutaSala(num)}">${num}</a>`);
}

function selloVeredicto(texto) {
  const m = texto.match(/^([ABC])\s*·\s*(.+?)\.?$/i);
  if (!m) return sello('B', texto);
  return sello(m[1].toUpperCase(), m[2]);
}

export function paginaObjeciones() {
  const secciones = parseSections(DOC.objeciones);
  const fichas = secciones.filter((s) => /^Ficha\s+\d+/i.test(s.titulo));
  const uso = secciones.find((s) => /Cómo se usa la máquina/i.test(s.titulo));
  const usedIds = new Set();

  const botones = fichas.map((sec) => {
    const num = sec.titulo.match(/Ficha\s+(\d+)/i)[1];
    const titulo = sec.titulo.replace(/^Ficha\s+\d+\s*·\s*/i, '').trim();
    const veredicto = extraerCampo(sec.cuerpo, 'Veredicto');
    return `<button type="button" class="ficha-btn" data-ficha-btn="${num}" aria-pressed="false" aria-controls="ficha-${num}">
      <span class="ficha-btn-num" aria-hidden="true">${num}</span>
      <span class="ficha-btn-cuerpo"><strong>${escapeHtml(titulo)}</strong><span>Veredicto ${escapeHtml(veredicto)}</span></span>
    </button>`;
  }).join('\n');

  const paneles = fichas.map((sec) => {
    const num = sec.titulo.match(/Ficha\s+(\d+)/i)[1];
    const titulo = sec.titulo.replace(/^Ficha\s+\d+\s*·\s*/i, '').trim();
    const objecion = extraerCampo(sec.cuerpo, 'Objeción');
    const salas = extraerCampo(sec.cuerpo, 'Salas relacionadas');
    const veredicto = extraerCampo(sec.cuerpo, 'Veredicto');
    const subs = sec.subsecciones.map((sub) => {
      const slug = slugify(plainText(sub.titulo));
      const subId = `ficha-${num}-${slug}`;
      usedIds.add(subId);
      const listPrefix = /^fuentes/i.test(sub.titulo) ? `ficha-${num}-fuente` : '';
      return `<div class="ficha-seccion ${claseSub(sub.titulo)}" aria-labelledby="${subId}">
        <h3 id="${subId}">${escapeHtml(sub.titulo)}</h3>
        ${renderMarkdown(sub.cuerpo, {
          idPrefix: `${subId}-`,
          usedIds,
          stackTables: true,
          listPrefix,
          contextTitle: sub.titulo
        })}
      </div>`;
    }).join('\n');
    return `<article class="ficha-objetion" id="ficha-${num}" data-ficha-panel data-ficha="${num}" tabindex="-1" aria-labelledby="ficha-${num}-titulo">
      <div data-ficha-contenido>
        <header class="ficha-cabecera">
          <p class="etiqueta etiqueta--senal">Ficha ${num} · Objeción en serio</p>
          <h2 id="ficha-${num}-titulo">${escapeHtml(titulo)}</h2>
          <p class="ficha-meta"><strong>Objeción:</strong> ${escapeHtml(objecion)}</p>
          <p class="ficha-meta"><strong>Salas relacionadas:</strong> ${enlazarSalas(salas)}</p>
          <p class="ficha-veredicto"><span class="etiqueta">Veredicto</span> ${selloVeredicto(veredicto)}</p>
        </header>
        <div class="ficha-cuerpo">
          ${subs}
        </div>
      </div>
      <div class="ficha-acciones" data-no-exportar>
        <button type="button" class="boton boton--tinta" data-maquina-volver>← Volver a la lista</button>
        <button type="button" class="boton boton--contorno" data-maquina-descargar>Descargar ficha (.txt)</button>
      </div>
    </article>`;
  }).join('\n');

  const pasosUso = uso
    ? renderMarkdown(uso.cuerpo, { usedIds, contextTitle: uso.titulo })
    : '';

  // Tabla de las diez objeciones del mapa.
  const mapaSecs = parseSections(DOC.mapa);
  const diez = mapaSecs.find((s) => /Las diez objeciones/i.test(s.titulo));
  const tablaDiez = diez
    ? renderSeccion(diez, { id: 'diez-objeciones', clases: 'seccion seccion--diez', usedIds: new Set(), stackTables: true })
    : '';

  const cuerpo = `<header class="hero-pagina">
  <div class="contenedor">
    <p class="etiqueta etiqueta--hero">Máquina de objeciones</p>
    <h1>Poné tu mejor objeción <em>en la mesa</em>.</h1>
    <p class="hero-pagina-bajada">«Elige la objeción que más te complica. No estamos acá para ganar una discusión; estamos para ver qué resiste.»</p>
    <p class="hero-pagina-regla">Cuatro fichas desarrolladas, diez objeciones mapeadas. La objeción no es un adorno: es parte del expediente.</p>
  </div>
</header>

<div class="contenedor">
  <section class="maquina" id="maquina" data-maquina aria-label="Máquina de objeciones">
    <div class="maquina-lista">
      <div class="maquina-lista-cabecera">
        <p class="etiqueta">Elige una objeción</p>
        <p class="nota-mini">La versión más fuerte primero. Sin muñecos de paja.</p>
      </div>
      <div class="maquina-botones" role="group" aria-label="Objeciones disponibles">
        ${botones}
      </div>
      <details class="maquina-uso">
        <summary>Cómo se usa la máquina</summary>
        ${pasosUso}
      </details>
    </div>
    <div class="maquina-panel" data-maquina-panel>
      <div class="maquina-vacio" data-maquina-vacio>
        <p class="etiqueta">Sin ficha abierta</p>
        <p class="maquina-vacio-texto">Elige una objeción. No hay preguntas tontas; hay preguntas sin evidencia.</p>
        <p class="nota-mini">Con teclado: tabula hasta la lista, elige con Enter y vuelve con el botón «Volver a la lista».</p>
      </div>
      ${paneles}
    </div>
  </section>
</div>

<div class="contenedor seccion-objeciones-mapa">
  ${tablaDiez}
  <div class="cierre-maquina">
    <p>«Si tienes evidencia que cambie el veredicto, escríbenos. Las correcciones son públicas.»</p>
    <p class="nota-mini">Escríbenos a <a href="mailto:${SITIO.contacto}">${SITIO.contacto}</a> o revisa las <a href="/metodo/#correcciones">correcciones públicas</a>.</p>
  </div>
</div>`;

  return documento({
    titulo: 'Máquina de objeciones',
    descripcion: 'Máquina de objeciones de Isotropía: la versión fuerte de cada crítica, qué dice la evidencia, qué no dice, el veredicto y lo que queda abierto.',
    ruta: '/objeciones/',
    cuerpo,
    bodyClass: 'pagina-objeciones'
  });
}
