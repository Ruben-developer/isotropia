import { documento, SALAS, selloDeSala } from '../lib/site.mjs';
import { escapeHtml, parseSections, renderSeccion, slugify } from '../lib/markdown.mjs';
import { DOC, datosTablero } from '../lib/contenido.mjs';
import { widgetTorneo, widgetRedes, widgetTablero } from './widgets.mjs';

function etiquetaToc(titulo) {
  const limpio = titulo
    .replace(/^\d+\.\s*/, '')
    .replace(/^Dinámica\s*·\s*/i, '')
    .replace(/\s*\([^)]*\)\s*$/, '')
    .trim();
  if (/^Entrada$/i.test(limpio)) return 'Entrada';
  if (/^Lo que se examina$/i.test(limpio)) return 'Lo que se examina';
  if (/^Fuentes$/i.test(limpio)) return 'Fuentes';
  if (/^Lo que no sabemos$/i.test(limpio)) return 'Lo que no sabemos';
  if (/^Cierre/i.test(limpio)) return 'Cierre';
  return limpio;
}

function clasesSeccion(titulo) {
  const t = titulo.toLowerCase();
  if (/^entrada\b/.test(t)) return 'seccion seccion--entrada';
  if (/^lo que se examina/.test(t)) return 'seccion seccion--examina';
  if (/objeci[oó]n/.test(t)) return 'seccion seccion--objecion';
  if (/^(\d+\.\s*)?veredicto/.test(t)) return 'seccion seccion--veredicto';
  if (/^(\d+\.\s*)?testigos/.test(t)) return 'seccion seccion--testigos';
  if (/lo que no sabemos/.test(t)) return 'seccion seccion--no-sabemos';
  if (/^(\d+\.\s*)?fuentes/.test(t)) return 'seccion seccion--fuentes';
  if (/cierre/.test(t)) return 'seccion seccion--cierre';
  return 'seccion';
}

const CONFIG = {
  '01': {
    archivo: 'sala01',
    script: '/js/sim-torneo.js',
    widget: widgetTorneo,
    tituloDinamica: 'El torneo de la ayuda mutua',
    introDinamica: 'Cinco estrategias, un vecindario y reglas que puedes cambiar. El modelo muestra cuándo la cooperación se sostiene y cuándo se derrumba.'
  },
  '04': {
    archivo: 'sala04',
    script: '/js/sim-redes.js',
    widget: widgetRedes,
    tituloDinamica: 'El experimento de los nodos',
    introDinamica: 'La misma red que resiste el accidente puede desarmarse ante un ataque dirigido. Cambia el modelo, el tamaño, la estrategia y la fracción removida.'
  },
  '06': {
    archivo: 'sala06',
    script: '/js/sim-tablero.js',
    widget: () => widgetTablero(datosTablero()),
    tituloDinamica: 'El tablero del exceso',
    introDinamica: 'Cuatro cifras para entrar, una cadena para tocar y tres comparaciones para no confundir producción con necesidad.'
  }
};

export function construirSala(n) {
  const sala = SALAS.find((s) => s.n === n);
  const config = CONFIG[n];
  if (!sala || !config) throw new Error(`Sala desconocida o sin configurar: ${n}`);
  const secciones = parseSections(DOC[config.archivo]);
  const usedIds = new Set(['entrada', 'examina', 'objecion', 'veredicto', 'dinamica', 'testigos', 'no-sabemos', 'fuentes', 'cierre']);
  const toc = [];
  let htmlSecciones = '';
  let widgetsInsertados = 0;

  for (const sec of secciones) {
    const esDinamica = /dinámica/i.test(sec.titulo);
    if (esDinamica) {
      if (widgetsInsertados === 0) {
        htmlSecciones += `\n${config.widget()}\n`;
        toc.push({ href: '#dinamica', texto: etiquetaToc(sec.titulo) || config.tituloDinamica });
        widgetsInsertados += 1;
      }
      continue;
    }
    const id = slugify(sec.titulo.replace(/^\d+\.\s*/, ''));
    const clases = clasesSeccion(sec.titulo);
    const listPrefix = clases.includes('seccion--fuentes') ? `sala${n}-fuente` : '';
    const html = renderSeccion(sec, {
      id,
      clases,
      usedIds,
      stackTables: true,
      listPrefix
    });
    htmlSecciones += `\n${html}\n`;
    toc.push({ href: `#${id}`, texto: etiquetaToc(sec.titulo) });
  }

  if (!widgetsInsertados) {
    htmlSecciones += `\n${config.widget()}\n`;
    toc.push({ href: '#dinamica', texto: config.tituloDinamica });
  }

  const hero = `<header class="hero-sala">
  <div class="contenedor hero-sala-grid">
    <div class="hero-sala-texto">
      <p class="etiqueta etiqueta--hero">Sala ${sala.n} · ${escapeHtml(sala.dominio)}</p>
      <div class="hero-sala-titular">
        <span class="lomo" aria-hidden="true">${sala.n}</span>
        <h1>${sala.titularHtml}</h1>
      </div>
      <p class="hero-sala-pregunta">${escapeHtml(sala.pregunta)}</p>
      <p class="hero-sala-sellos">${escapeHtml(sala.sellos)}</p>
    </div>
    <div class="hero-sala-sello">
      ${selloDeSala(sala, { rotado: true })}
      <p class="estado-sala">Estado: <strong>abierta</strong></p>
      <p class="nota-mini">Veredicto provisional. La evidencia puede cambiarlo.</p>
    </div>
  </div>
</header>`;

  const aside = `<aside class="sala-lateral" aria-label="Resumen de la sala">
  <div class="cargo-bloque">
    <p class="etiqueta">Cargo</p>
    <p class="cargo-texto">${escapeHtml(sala.cargo)}</p>
  </div>
  <div class="lateral-veredicto">
    <p class="etiqueta">Veredicto</p>
    <p class="lateral-veredicto-linea"><strong>${escapeHtml(sala.veredictoCompleto)}</strong></p>
    <p class="nota-mini">Provisional. Se revisa con evidencia nueva.</p>
    <a class="enlace-flecha" href="/mapa/#sala-${sala.n}">Ver en el mapa →</a>
  </div>
  <nav class="toc" aria-label="Secciones de la sala">
    <p class="etiqueta">En esta sala</p>
    <ol>
      ${toc.map((t) => `<li><a href="${t.href}">${escapeHtml(t.texto)}</a></li>`).join('\n      ')}
    </ol>
  </nav>
</aside>`;

  const cuerpo = `${hero}
<div class="contenedor sala-layout">
  ${aside}
  <article class="sala-cuerpo">
    ${htmlSecciones}
  </article>
</div>`;

  return documento({
    titulo: `Sala ${sala.n} · ${sala.titulo}`,
    descripcion: `${sala.pregunta} ${sala.resumen} Veredicto provisional: ${sala.veredictoCompleto}.`,
    ruta: sala.ruta,
    cuerpo,
    scripts: [config.script],
    bodyClass: 'pagina-sala'
  });
}
