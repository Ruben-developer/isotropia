import { documento } from '../lib/site.mjs';
import { escapeHtml, parseSections, plainText, renderMarkdown, slugify } from '../lib/markdown.mjs';
import { DOC } from '../lib/contenido.mjs';

const IDS = {
  kropotkin: 'kropotkin',
  ostrom: 'ostrom',
  beer: 'beer',
  barabasi: 'barabasi',
  granovetter: 'granovetter',
  baran: 'baran'
};

function idDeTestigo(nombre) {
  const norm = nombre
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
  for (const [clave, id] of Object.entries(IDS)) {
    if (norm.includes(clave)) return id;
  }
  return slugify(nombre);
}

function claseSubGabinete(titulo) {
  const t = titulo.toLowerCase();
  if (/quién fue/.test(t)) return 'testigo-bio';
  if (/idea central/.test(t)) return 'testigo-idea';
  if (/qué tomar/.test(t)) return 'testigo-tomar';
  if (/qué dejar/.test(t)) return 'testigo-dejar';
  if (/frase editorial/.test(t)) return 'testigo-frase';
  if (/^fuentes/.test(t)) return 'testigo-fuentes';
  return 'testigo-otra';
}

export function paginaGabinete() {
  const secciones = parseSections(DOC.testigos);
  const intro = secciones.find((s) => /Qué es un testigo/i.test(s.titulo));
  const uso = secciones.find((s) => /Cómo se usa una ficha/i.test(s.titulo));
  const fichas = secciones.filter((s) => /^Ficha\s+\d+/i.test(s.titulo));
  const usedIds = new Set();

  const indice = [];
  const articulos = fichas.map((sec) => {
    const num = sec.titulo.match(/Ficha\s+(\d+)/i)[1];
    const nombre = sec.titulo.replace(/^Ficha\s+\d+\s*·\s*/i, '').trim();
    const id = idDeTestigo(nombre);
    usedIds.add(id);
    const meta = plainText(sec.cuerpo).replace(/\*\*/g, '').trim();
    const campo = (meta.split('·')[1] || '').trim();
    indice.push({ id, num, nombre, campo });

    const bloques = { principal: '', lado: '' };
    for (const sub of sec.subsecciones || []) {
      const clase = claseSubGabinete(sub.titulo);
      const subId = `${id}-${slugify(sub.titulo)}`;
      usedIds.add(subId);
      const html = `<div class="testigo-seccion ${clase}" aria-labelledby="${subId}">
        <h3 id="${subId}">${escapeHtml(sub.titulo)}</h3>
        ${renderMarkdown(sub.cuerpo, {
          idPrefix: `${subId}-`,
          usedIds,
          stackTables: true,
          listPrefix: /^fuentes/i.test(sub.titulo) ? `testigo-${id}-fuente` : '',
          contextTitle: sub.titulo
        })}
      </div>`;
      if (clase === 'testigo-tomar' || clase === 'testigo-dejar' || clase === 'testigo-fuentes') {
        bloques.lado += html;
      } else {
        bloques.principal += html;
      }
    }

    return `<article class="ficha-testigo" id="${id}" aria-labelledby="${id}-titulo">
      <header class="ficha-testigo-cabecera">
        <span class="testigo-indice" aria-hidden="true">${num}</span>
        <div class="ficha-testigo-titulos">
          <p class="etiqueta">Ficha ${num} · Testigo</p>
          <h2 id="${id}-titulo">${escapeHtml(nombre)}</h2>
          <p class="testigo-meta">${escapeHtml(meta)}</p>
        </div>
      </header>
      <div class="testigo-cuerpo">
        <div class="testigo-columna testigo-columna--principal">${bloques.principal}</div>
        <div class="testigo-columna testigo-columna--lado">${bloques.lado}</div>
      </div>
    </article>`;
  }).join('\n');

  const chips = indice.map((i) => `<a class="testigo-chip" href="#${i.id}">
      <span class="testigo-chip-num" aria-hidden="true">${i.num}</span>
      <span><strong>${escapeHtml(i.nombre)}</strong><span>${escapeHtml(i.campo)}</span></span>
    </a>`).join('\n');

  const introHtml = intro
    ? renderMarkdown(intro.cuerpo, { usedIds, contextTitle: intro.titulo, stackTables: true })
    : '';
  const usoHtml = uso
    ? `<aside class="gabinete-regla" aria-label="Cómo se usa una ficha">
        <p class="etiqueta">${escapeHtml(uso.titulo)}</p>
        ${renderMarkdown(uso.cuerpo, { usedIds, contextTitle: uso.titulo })}
      </aside>`
    : '';

  const cuerpo = `<header class="hero-pagina">
  <div class="contenedor">
    <p class="etiqueta etiqueta--hero">El gabinete de los saberes</p>
    <h1>Nadie entra entero <em>al expediente</em>.</h1>
    <p class="hero-pagina-bajada">De cada pensador o disciplina tomamos lo que sirve y dejamos lo que no. No hay santos ni antepasados intocables.</p>
  </div>
</header>

<div class="contenedor gabinete-intro">
  <div class="gabinete-intro-texto">
    ${introHtml}
  </div>
  <nav class="gabinete-indice" aria-label="Fichas de testigos">
    <p class="etiqueta">Seis fichas</p>
    <div class="gabinete-indice-lista">
      ${chips}
    </div>
  </nav>
</div>

<div class="contenedor gabinete-lista">
  ${articulos}
  ${usoHtml}
</div>`;

  return documento({
    titulo: 'El gabinete de los saberes',
    descripcion: 'Gabinete de testigos de Isotropía: Kropotkin, Ostrom, Beer, Barabási, Granovetter y Baran. Qué tomar y qué dejar de cada uno, sin argumentos de autoridad.',
    ruta: '/gabinete/',
    cuerpo,
    bodyClass: 'pagina-gabinete'
  });
}
