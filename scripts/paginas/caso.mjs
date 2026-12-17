import { documento, sello, rutaSala } from '../lib/site.mjs';
import { escapeHtml, parseSections, renderSeccion, slugify } from '../lib/markdown.mjs';
import { DOC } from '../lib/contenido.mjs';
import { widgetSillas } from './widgets.mjs';

function etiquetaToc(titulo) {
  return titulo.replace(/^\d+\.\s*/, '').trim();
}

function clasesCaso(titulo) {
  const t = titulo.toLowerCase();
  if (/objeci[oó]n/.test(t)) return 'seccion seccion--objecion';
  if (/^(\d+\.\s*)?ficha de caso/.test(t)) return 'seccion seccion--ficha-caso';
  if (/^(\d+\.\s*)?fuentes/.test(t)) return 'seccion seccion--fuentes';
  if (/cierre/.test(t)) return 'seccion seccion--cierre';
  if (/^(\d+\.\s*)?qué logró/.test(t)) return 'seccion seccion--logros';
  return 'seccion';
}

export function paginaCaso() {
  const secciones = parseSections(DOC.caso);
  const usedIds = new Set(['entrada', 'dinamica']);
  const toc = [];
  let htmlSecciones = '';
  let insertado = false;

  for (const sec of secciones) {
    if (/dinámica/i.test(sec.titulo)) {
      if (!insertado) {
        htmlSecciones += `\n${widgetSillas()}\n`;
        toc.push({ href: '#dinamica', texto: 'La sala de las siete sillas' });
        insertado = true;
      }
      continue;
    }
    const id = slugify(sec.titulo.replace(/^\d+\.\s*/, ''));
    const clases = clasesCaso(sec.titulo);
    const listPrefix = clases.includes('seccion--fuentes') ? 'caso-fuente' : '';
    htmlSecciones += `\n${renderSeccion(sec, {
      id,
      clases,
      usedIds,
      stackTables: true,
      listPrefix
    })}\n`;
    toc.push({ href: `#${id}`, texto: etiquetaToc(sec.titulo) });
  }
  if (!insertado) {
    htmlSecciones += `\n${widgetSillas()}\n`;
    toc.push({ href: '#dinamica', texto: 'La sala de las siete sillas' });
  }

  const hero = `<header class="hero-sala hero-caso">
  <div class="contenedor hero-sala-grid">
    <div class="hero-sala-texto">
      <p class="etiqueta etiqueta--hero">Caso · Chile, 1971–1973</p>
      <div class="hero-sala-titular">
        <span class="lomo" aria-hidden="true">C</span>
        <h1>Cybersyn</h1>
      </div>
      <p class="hero-sala-pregunta">Siete sillas para coordinar una economía. Un proyecto estatal, jerárquico y tecnocrático, interrumpido por un golpe.</p>
      <p class="hero-sala-sellos">Stafford Beer · Gobierno de Salvador Allende · Valor probatorio C</p>
    </div>
    <div class="hero-sala-sello">
      ${sello('C', 'Caso histórico ilustrativo', { rotado: true })}
      <p class="estado-sala">Estado: <strong>caso documentado</strong></p>
      <p class="nota-mini">No es un experimento controlado ni una prueba de que una economía sin Estado funcione.</p>
    </div>
  </div>
</header>`;

  const aside = `<aside class="sala-lateral" aria-label="Resumen del caso">
  <div class="cargo-bloque">
    <p class="etiqueta">Qué es</p>
    <p class="cargo-texto">Un sistema de información para coordinar empresas estatales chilenas. No era internet. No era anarquista. No llegó a operar completo.</p>
  </div>
  <div class="lateral-veredicto">
    <p class="etiqueta">Ficha rápida</p>
    <dl class="ficha-rapida">
      <dt>Período</dt><dd>1971–1973</dd>
      <dt>Lugar</dt><dd>Chile</dd>
      <dt>Arquitecto</dt><dd>Stafford Beer</dd>
      <dt>Escala</dt><dd>Parcial: ~20 fábricas modeladas</dd>
      <dt>Final</dt><dd>Interrumpido por el golpe de 1973</dd>
    </dl>
  </div>
  <nav class="toc" aria-label="Secciones del caso">
    <p class="etiqueta">En este caso</p>
    <ol>
      ${toc.map((t) => `<li><a href="${t.href}">${escapeHtml(t.texto)}</a></li>`).join('\n      ')}
    </ol>
  </nav>
  <div class="lateral-salas">
    <p class="etiqueta">Salas relacionadas</p>
    <a class="enlace-flecha" href="${rutaSala('04')}">Sala 04 · Las redes →</a>
    <a class="enlace-flecha" href="${rutaSala('06')}">Sala 06 · Producir →</a>
  </div>
</aside>`;

  const cuerpo = `${hero}
<div class="contenedor sala-layout">
  ${aside}
  <article class="sala-cuerpo">
    ${htmlSecciones}
  </article>
</div>`;

  return documento({
    titulo: 'Caso · Cybersyn',
    descripcion: 'Cybersyn (Chile, 1971–1973): qué logró, qué no logró y qué lección deja para Isotropía. Un proyecto estatal, interrumpido por el golpe, que plantea el problema de coordinar información sin un centro omnisciente.',
    ruta: '/caso/cybersyn/',
    cuerpo,
    scripts: ['/js/sim-sillas.js'],
    bodyClass: 'pagina-caso'
  });
}
