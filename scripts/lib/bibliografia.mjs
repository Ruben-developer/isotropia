// Compila las fuentes citadas en todos los documentos públicos del sitio.
// Cada entrada recibe un ancla estable para poder enlazarla desde cualquier página.
import { parseSections, plainText, inline, escapeHtml } from './markdown.mjs';
import { DOC } from './contenido.mjs';

function itemsDeCuerpo(cuerpo = '') {
  const items = [];
  for (const linea of String(cuerpo).split('\n')) {
    const m = linea.match(/^\s*[-*]\s+(.+)$/);
    if (m) items.push(m[1].trim());
  }
  return items;
}

function seccionFuentes(secciones) {
  return secciones.find((s) => /^(\d+\.\s*)?Fuentes\b/i.test(s.titulo));
}

function normalizar(texto) {
  return plainText(texto)
    .toLowerCase()
    .replace(/https?:\/\/\S+/g, '')
    .replace(/[.,;:]+$/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Devuelve grupos de fuentes:
 * [{ id, contexto, titulo, items: [{ id, html, texto }] }]
 */
export function compilarFuentes() {
  const grupos = [];
  const vistos = new Set();
  let contador = 0;

  const agregarGrupo = (contexto, titulo, lineas) => {
    const items = [];
    for (const linea of lineas) {
      const clave = normalizar(linea);
      if (!clave || vistos.has(clave)) continue;
      vistos.add(clave);
      contador += 1;
      const id = `fuente-${String(contador).padStart(3, '0')}`;
      items.push({ id, html: inline(linea), texto: plainText(linea) });
    }
    if (items.length) {
      grupos.push({
        id: `grupo-${grupos.length + 1}`,
        contexto,
        titulo,
        items
      });
    }
  };

  // Salas: cada subsección de «Fuentes» es un grupo.
  const salas = [
    ['sala01', 'Sala 01 · La naturaleza coopera'],
    ['sala04', 'Sala 04 · Las redes no necesitan centro'],
    ['sala06', 'Sala 06 · Producir sin sobreproducir']
  ];
  for (const [clave, contexto] of salas) {
    const secciones = parseSections(DOC[clave]);
    const fuentes = seccionFuentes(secciones);
    if (!fuentes) continue;
    for (const sub of fuentes.subsecciones) {
      agregarGrupo(contexto, sub.titulo, itemsDeCuerpo(sub.cuerpo));
    }
  }

  // Caso Cybersyn: la sección de fuentes no tiene subsecciones públicas.
  {
    const secciones = parseSections(DOC.caso);
    const fuentes = seccionFuentes(secciones);
    if (fuentes) agregarGrupo('Caso · Cybersyn', 'Fuentes del caso', itemsDeCuerpo(fuentes.cuerpo));
  }

  // Gabinete: cada ficha tiene su propia lista.
  {
    const secciones = parseSections(DOC.testigos);
    for (const sec of secciones) {
      if (!/^Ficha\s+\d+/i.test(sec.titulo)) continue;
      const sub = sec.subsecciones.find((s) => /^Fuentes\b/i.test(s.titulo));
      if (!sub) continue;
      const nombre = sec.titulo.replace(/^Ficha\s+\d+\s*·\s*/i, '');
      agregarGrupo('Gabinete de saberes', `Ficha · ${nombre}`, itemsDeCuerpo(sub.cuerpo));
    }
  }

  // Objeciones: cada ficha tiene su propia lista.
  {
    const secciones = parseSections(DOC.objeciones);
    for (const sec of secciones) {
      if (!/^Ficha\s+\d+/i.test(sec.titulo)) continue;
      const sub = sec.subsecciones.find((s) => /^Fuentes\b/i.test(s.titulo));
      if (!sub) continue;
      const nombre = sec.titulo.replace(/^Ficha\s+\d+\s*·\s*/i, '');
      agregarGrupo('Máquina de objeciones', `Ficha · ${nombre}`, itemsDeCuerpo(sub.cuerpo));
    }
  }

  // Taller.
  {
    const secciones = parseSections(DOC.taller);
    const fuentes = seccionFuentes(secciones);
    if (fuentes) agregarGrupo('Taller', 'Fuentes y lecturas', itemsDeCuerpo(fuentes.cuerpo));
  }

  // Datos abiertos del tablero (no son citas, pero son fuentes descargables).
  grupos.push({
    id: 'grupo-datos',
    contexto: 'Datos abiertos',
    titulo: 'Tablero del exceso: datos descargables',
    items: [
      {
        id: 'fuente-datos-csv',
        html: 'Tablero del exceso, datos en CSV (33 indicadores con nota metodológica). <a href="/datos/tablero.csv" download>Descargar CSV</a>',
        texto: 'Tablero del exceso, datos en CSV'
      },
      {
        id: 'fuente-datos-json',
        html: 'Tablero del exceso, datos en JSON. <a href="/datos/tablero.json" download>Descargar JSON</a>',
        texto: 'Tablero del exceso, datos en JSON'
      }
    ]
  });

  return grupos;
}

export function totalFuentes(grupos) {
  return grupos.reduce((total, g) => total + g.items.length, 0);
}

export function bibliografiaHtml(grupos, { conAnclas = true } = {}) {
  return grupos
    .map((g) => `<section class="bib-grupo" id="${g.id}">
  <h3>${escapeHtml(g.titulo)}</h3>
  <p class="etiqueta">${escapeHtml(g.contexto)}</p>
  <ul class="bib-lista">
    ${g.items.map((it) => `<li${conAnclas ? ` id="${it.id}"` : ''}>${it.html}</li>`).join('\n    ')}
  </ul>
</section>`)
    .join('\n');
}
