import { documento, SALAS, selloDeSala } from '../lib/site.mjs';
import { escapeHtml, parseSections, renderMarkdown, renderSeccion, slugify } from '../lib/markdown.mjs';
import { DOC } from '../lib/contenido.mjs';

const IDS = {
  'como leer': 'como-leer',
  'la hipotesis': 'hipotesis',
  'las siete salas': 'mapa-salas',
  'epilogo el futuro': 'epilogo',
  'matriz de evidencias': 'matriz-evidencias',
  'las diez objeciones': 'diez-objeciones',
  'los casos y lo que no se puede trasladar': 'casos',
  'el gabinete de los saberes': 'gabinete-mapa',
  'lo que no sabemos': 'no-sabemos',
  'regla de escritura': 'regla-escritura'
};

function idDeSeccion(titulo) {
  const limpio = titulo
    .replace(/^\d+\.\s*/, '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
  return IDS[limpio] || slugify(limpio);
}

export function paginaMapa() {
  const secciones = parseSections(DOC.mapa);
  const usedIds = new Set();
  const indice = [];
  let html = '';

  for (const sec of secciones) {
    const id = idDeSeccion(sec.titulo);
    const tituloCorto = sec.titulo.replace(/^\d+\.\s*/, '');
    indice.push({ id, titulo: tituloCorto });

    if (/^2\.\s*Las siete salas/i.test(sec.titulo)) {
      usedIds.add('mapa-salas');
      usedIds.add(id);
      const salasHtml = sec.subsecciones.map((sub) => {
        const m = sub.titulo.match(/^Sala\s+(\d+)\s*·\s*(.+)$/i);
        if (!m) return '';
        const num = String(m[1]).padStart(2, '0');
        const sala = SALAS.find((s) => s.n === num);
        const subId = `sala-${num}`;
        usedIds.add(subId);
        const cuerpo = renderMarkdown(sub.cuerpo, {
          idPrefix: `${subId}-`,
          usedIds,
          stackTables: true,
          listPrefix: `mapa-${subId}`,
          contextTitle: sub.titulo
        });
        const enlace = sala.disponible
          ? `<a class="boton boton--tinta boton--pequeno" href="${sala.ruta}">Abrir la sala →</a>`
          : '<span class="estado-preparacion">En preparación · ficha pública</span>';
        return `<article class="mapa-sala${sala.disponible ? '' : ' mapa-sala--preparacion'}" id="${subId}">
  <header class="mapa-sala-cabecera">
    <p class="etiqueta">Sala ${num} · ${escapeHtml(sala.dominio)}</p>
    <div class="mapa-sala-titulo">
      <h3>${escapeHtml(m[2])}</h3>
      ${selloDeSala(sala, { extra: 'sello--mini' })}
    </div>
    <p class="mapa-sala-accion">${enlace}</p>
  </header>
  <div class="mapa-sala-cuerpo">
    ${cuerpo}
  </div>
</article>`;
      }).join('\n');
      html += `\n<section class="seccion seccion--mapa-salas" id="mapa-salas">
  <h2>${escapeHtml(sec.titulo)}</h2>
  ${sec.cuerpo ? renderMarkdown(sec.cuerpo, { usedIds, stackTables: true, contextTitle: sec.titulo }) : ''}
  <div class="mapa-salas-lista">
    ${salasHtml}
  </div>
</section>\n`;
      continue;
    }

    const clases = /epílogo/i.test(sec.titulo)
      ? 'seccion seccion--epilogo'
      : /regla de escritura/i.test(sec.titulo)
        ? 'seccion seccion--regla'
        : 'seccion';
    html += `\n${renderSeccion(sec, { id, clases, usedIds, stackTables: true, listPrefix: `mapa-${id}` })}\n`;
  }

  const chips = indice.map((i) => `<a class="chip-indice" href="#${i.id}">${escapeHtml(i.titulo)}</a>`).join('\n');

  const cuerpo = `<header class="hero-pagina">
  <div class="contenedor">
    <p class="etiqueta etiqueta--hero">Mapa del argumento</p>
    <h1>El expediente, <em>de un vistazo</em>.</h1>
    <p class="hero-pagina-bajada">Las siete salas, el epílogo y sus pruebas. El esqueleto de todo el contenido, con sus huecos a la vista.</p>
    <p class="hero-pagina-regla"><strong>No hay centro. Hay evidencia.</strong> La hipótesis se prueba; no se predica.</p>
  </div>
</header>
<div class="contenedor mapa-layout">
  <nav class="mapa-indice" aria-label="Índice del mapa">
    <p class="etiqueta">Recorrido</p>
    <div class="mapa-indice-chips">
      ${chips}
    </div>
  </nav>
  <div class="mapa-cuerpo">
    ${html}
  </div>
</div>`;

  return documento({
    titulo: 'Mapa del argumento',
    descripcion: 'Mapa del argumento de Isotropía: la hipótesis, las siete salas, el epílogo, la matriz de evidencias, las diez objeciones, los casos, el gabinete y lo que no sabemos.',
    ruta: '/mapa/',
    cuerpo,
    bodyClass: 'pagina-mapa'
  });
}
