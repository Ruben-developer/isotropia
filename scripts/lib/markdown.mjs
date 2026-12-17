// Convertidor Markdown propio de Isotropía.
// No usa dependencias externas ni permite HTML crudo en el contenido.
// Cubre lo que usan los documentos editoriales: títulos, párrafos, listas,
// citas, tablas, código en línea, negritas, cursivas, enlaces y URL sueltas.

export function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function slugify(text) {
  const base = String(text)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  if (!base) return 'seccion';
  return /^[0-9]/.test(base) ? `s-${base}` : base;
}

export function plainText(md) {
  return String(md)
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
}

function emphasis(escaped) {
  return escaped
    .replace(/\*\*(?=\S)([\s\S]*?\S)\*\*/g, '<strong>$1</strong>')
    .replace(/(^|[^*])\*(?=\S)([^*\n]*?\S)\*(?!\*)/g, '$1<em>$2</em>');
}

// Convierte énfasis, enlaces, código y URL sueltas en HTML seguro.
export function inline(text, { allowLinks = true } = {}) {
  const store = [];
  const token = (html) => {
    store.push(html);
    return `\u0000${store.length - 1}\u0000`;
  };

  let s = String(text);

  // Código en línea: se protege antes que todo lo demás.
  s = s.replace(/`([^`\n]+)`/g, (_, code) => token(`<code>${escapeHtml(code)}</code>`));

  // Enlaces Markdown.
  if (allowLinks) {
    s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, label, href) => {
      const externo = /^https?:\/\//i.test(href);
      const attrs = externo ? ' target="_blank" rel="noopener noreferrer"' : '';
      return token(`<a href="${escapeHtml(href)}"${attrs}>${emphasis(escapeHtml(label))}</a>`);
    });
  }

  s = escapeHtml(s);

  // URL sueltas (después de escapar; los enlaces Markdown ya son tokens).
  if (allowLinks) {
    s = s.replace(/https?:\/\/[^\s<>"']+/g, (raw) => {
      let url = raw;
      let cola = '';
      while (/[.,;:)\]]$/.test(url)) {
        cola = url.slice(-1) + cola;
        url = url.slice(0, -1);
      }
      if (!url || url === 'http://' || url === 'https://') return raw;
      return `${token(`<a href="${url}" target="_blank" rel="noopener noreferrer">${url}</a>`)}${cola}`;
    });
  }

  s = emphasis(s);

  // Restaurar tokens (pueden estar dentro de <strong> o <em>).
  let anterior = '';
  while (anterior !== s) {
    anterior = s;
    s = s.replace(/\u0000(\d+)\u0000/g, (_, index) => store[Number(index)] ?? '');
  }
  return s;
}

function normalizarDestino(href) {
  if (!href) return '';
  return href;
}

export function preprocessMarkdown(md) {
  return String(md)
    .replace(/\r\n?/g, '\n')
    .replace(/`Testigos — fichas\.md`/g, '[las fichas de testigos](/gabinete/)')
    .replace(/`Caso — Cybersyn\.md`/g, '[la ficha del caso Cybersyn](/caso/cybersyn/)')
    .replace(/^.*\*\*Especificación técnica completa:\*\*.*$/gm, '')
    .replace(/^\*[^*\n]*(?:deben )?verificarse?[^*\n]*\*[ \t]*$/gim, '')
    .replace(/[ \t]+$/gm, '');
}

function esSeparadorTabla(line) {
  return /^\s*\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)+\|?\s*$/.test(line) ||
    /^\s*\|\s*:?-{3,}:?\s*\|\s*$/.test(line);
}

function celdasFila(line) {
  return line.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map((c) => c.trim());
}

function hrefCta(texto) {
  const siguiente = texto.match(/^Siguiente:\s*Sala\s*(\d+)/i);
  if (siguiente) return `/mapa/#sala-0${siguiente[1]}`;
  const abrir = texto.match(/^Abrir la Sala\s*(\d+)/i);
  if (abrir) return `/mapa/#sala-0${abrir[1]}`;
  if (/^Volver a la Sala 04/i.test(texto)) return '/salas/redes/';
  return '/mapa/';
}

function ctaHtml(texto) {
  const href = hrefCta(texto);
  return `<p class="cta-cierre"><a class="boton boton--tinta" href="${href}">${escapeHtml(texto)}</a></p>`;
}

/**
 * Renderiza Markdown a HTML.
 * Opciones:
 *  - idPrefix: prefijo para ids de subtítulos.
 *  - idFor(titulo, nivel): id explícito para un título.
 *  - listPrefix: prefijo para ids estables de <li>.
 *  - listClass: clase extra para listas.
 *  - stackTables: añade clase apilable a las tablas.
 *  - contextTitle: contexto para el caption de tablas.
 *  - usedIds: Set compartido para evitar ids duplicados.
 */
export function renderMarkdown(md, opciones = {}) {
  const {
    idPrefix = '',
    idFor = null,
    listPrefix = '',
    listClass = '',
    stackTables = false,
    contextTitle = '',
    usedIds = new Set(),
    headingOffset = 0
  } = opciones;

  const used = usedIds;
  const uniqueId = (base) => {
    let id = base || 'seccion';
    let n = 2;
    while (used.has(id)) {
      id = `${base}-${n}`;
      n += 1;
    }
    used.add(id);
    return id;
  };
  const subId = (titulo) => uniqueId(`${idPrefix}${slugify(plainText(titulo))}`);

  const lines = preprocessMarkdown(md).split('\n');
  const out = [];
  const pilaTitulos = [];
  let listCounter = 0;
  let i = 0;

  const captionDe = (fallback) => {
    const pista = [...pilaTitulos].reverse().find(Boolean) || contextTitle || fallback;
    return `Tabla: ${pista}`;
  };

  function renderTabla(headerLine, sepLine, filas) {
    const headers = celdasFila(headerLine);
    const sep = celdasFila(sepLine);
    const aligns = headers.map((_, idx) => {
      const s = sep[idx] || '';
      if (/^:.*:$/.test(s)) return 'centro';
      if (/:$/.test(s)) return 'der';
      return '';
    });
    const clase = `tabla${stackTables ? ' tabla--apilable' : ''}`;
    const caption = captionDe('datos');
    const th = headers.map((h, idx) => {
      const cls = aligns[idx] ? ` class="celda--${aligns[idx]}"` : '';
      return `<th scope="col"${cls}>${inline(h)}</th>`;
    }).join('');
    const trs = filas.map((fila) => {
      const cells = celdasFila(fila);
      const tds = headers.map((h, idx) => {
        const valor = cells[idx] ?? '';
        const cls = aligns[idx] ? ` class="celda--${aligns[idx]}"` : '';
        return `<td${cls} data-label="${escapeHtml(plainText(h))}">${inline(valor)}</td>`;
      }).join('');
      return `<tr>${tds}</tr>`;
    }).join('');
    return `<div class="tabla-envoltura"><table class="${clase}"><caption class="visualmente-oculto">${escapeHtml(caption)}</caption><thead><tr>${th}</tr></thead><tbody>${trs}</tbody></table></div>`;
  }

  function renderCita(lineas) {
    const parrafos = [];
    let actual = [];
    for (const l of lineas) {
      const contenido = l.replace(/^>\s?/, '').trim();
      if (!contenido) {
        if (actual.length) { parrafos.push(actual.join(' ')); actual = []; }
      } else {
        actual.push(contenido);
      }
    }
    if (actual.length) parrafos.push(actual.join(' '));
    const cuerpo = parrafos.map((p) => `<p>${inline(p)}</p>`).join('');
    return `<blockquote>${cuerpo}</blockquote>`;
  }

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) { i += 1; continue; }

    // Bloque de código cercado.
    if (/^```/.test(trimmed)) {
      const buffer = [];
      i += 1;
      while (i < lines.length && !/^```/.test(lines[i].trim())) {
        buffer.push(lines[i]);
        i += 1;
      }
      i += 1;
      out.push(`<pre><code>${escapeHtml(buffer.join('\n'))}</code></pre>`);
      continue;
    }

    // Línea de CTA: `Texto →`
    const cta = trimmed.match(/^`([^`]*→)`$/);
    if (cta) {
      out.push(ctaHtml(cta[1]));
      i += 1;
      continue;
    }

    // Separadores.
    if (/^-{3,}$/.test(trimmed)) { i += 1; continue; }

    // Títulos.
    const heading = truncatedHeading(trimmed);
    if (heading) {
      const nivel = Math.min(6, heading.level + headingOffset);
      let id;
      if (typeof idFor === 'function') {
        const custom = idFor(plainText(heading.text), heading.level);
        if (custom) id = uniqueId(custom);
      }
      if (!id) id = subId(heading.text);
      pilaTitulos[heading.level - 1] = plainText(heading.text);
      pilaTitulos.length = heading.level;
      out.push(`<h${nivel} id="${id}">${inline(heading.text, { allowLinks: false })}</h${nivel}>`);
      i += 1;
      continue;
    }

    // Citas.
    if (/^>/.test(trimmed)) {
      const bloque = [];
      while (i < lines.length && /^>/.test(lines[i].trim())) {
        bloque.push(lines[i].trim());
        i += 1;
      }
      out.push(renderCita(bloque));
      continue;
    }

    // Tablas.
    if (trimmed.includes('|') && i + 1 < lines.length && esSeparadorTabla(lines[i + 1])) {
      const headerLine = line;
      const sepLine = lines[i + 1];
      const filas = [];
      i += 2;
      while (i < lines.length && lines[i].trim() && lines[i].includes('|')) {
        filas.push(lines[i]);
        i += 1;
      }
      out.push(renderTabla(headerLine, sepLine, filas));
      continue;
    }

    // Listas.
    const esListaNoOrd = /^[-*]\s+/.test(trimmed);
    const esListaOrd = /^\d+\.\s+/.test(trimmed);
    if (esListaNoOrd || esListaOrd) {
      const re = esListaOrd ? /^\d+\.\s+(.*)$/ : /^[-*]\s+(.*)$/;
      const start = esListaOrd ? parseInt(trimmed.match(/^(\d+)\./)[1], 10) : 1;
      const items = [];
      while (i < lines.length) {
        const l = lines[i];
        const t = l.trim();
        if (!t) {
          let j = i + 1;
          while (j < lines.length && !lines[j].trim()) j += 1;
          if (j < lines.length && re.test(lines[j].trim())) { i = j; continue; }
          break;
        }
        const m = t.match(re);
        if (m) {
          items.push(m[1].trim());
          i += 1;
          continue;
        }
        // Continuación indentada de una viñeta.
        if (/^\s{2,}/.test(l) && items.length) {
          items[items.length - 1] += ` ${t}`;
          i += 1;
          continue;
        }
        break;
      }
      const lis = items.map((item) => {
        let idAttr = '';
        if (listPrefix) {
          let candidato = '';
          do {
            listCounter += 1;
            candidato = `${listPrefix}-${listCounter}`;
          } while (used.has(candidato));
          used.add(candidato);
          idAttr = ` id="${escapeHtml(candidato)}"`;
        }
        return `<li${idAttr}>${inline(item)}</li>`;
      }).join('');
      const tag = esListaOrd ? 'ol' : 'ul';
      const startAttr = esListaOrd && start !== 1 ? ` start="${start}"` : '';
      const cls = listClass ? ` class="${escapeHtml(listClass)}"` : '';
      out.push(`<${tag}${cls}${startAttr}>${lis}</${tag}>`);
      continue;
    }

    // Párrafo: juntar líneas hasta un bloque nuevo.
    const parrafo = [trimmed];
    i += 1;
    while (i < lines.length) {
      const t = lines[i].trim();
      if (!t) break;
      if (/^```/.test(t) || /^-{3,}$/.test(t) || /^>/.test(t)) break;
      if (truncatedHeading(t)) break;
      if (/^[-*]\s+/.test(t) || /^\d+\.\s+/.test(t)) break;
      if (t.includes('|') && i + 1 < lines.length && esSeparadorTabla(lines[i + 1])) break;
      if (/^`[^`]*→`$/.test(t)) break;
      parrafo.push(t);
      i += 1;
    }
    out.push(`<p>${inline(parrafo.join(' '))}</p>`);
  }

  return out.join('\n');
}

function truncatedHeading(trimmed) {
  const m = trimmed.match(/^(#{1,6})\s+(.+?)\s*#*$/);
  if (!m) return null;
  return { level: m[1].length, text: m[2] };
}

/**
 * Divide un documento en secciones de nivel 2 con sus subsecciones de nivel 3.
 * Descarta las secciones de verificación editorial («Notas de verificación»,
 * «Verificar»), que nunca deben publicarse.
 */
export function parseSections(md, { filtrarVerificacion = true } = {}) {
  const lines = preprocessMarkdown(md).split('\n');
  const secciones = [];
  let actual = null;
  let sub = null;
  let enFence = false;

  const esVerificacion = (titulo) => {
    const t = plainText(titulo).toLowerCase();
    return /^notas?\s+de\s+verificaci[oó]n/.test(t) || /^verificar\b/.test(t) || /^notas?\s+de\s+verificaci[oó]n/.test(t.replace(/^\d+\.\s*/, ''));
  };

  for (const line of lines) {
    if (/^```/.test(line.trim())) enFence = !enFence;
    if (!enFence) {
      const h2 = line.match(/^##\s+(.+?)\s*$/);
      const h3 = line.match(/^###\s+(.+?)\s*$/);
      if (h2) {
        actual = { titulo: h2[1].trim(), cuerpo: [], subsecciones: [] };
        secciones.push(actual);
        sub = null;
        continue;
      }
      if (h3) {
        if (!actual) {
          actual = { titulo: '', cuerpo: [], subsecciones: [] };
          secciones.push(actual);
        }
        if (filtrarVerificacion && esVerificacion(h3[1])) {
          sub = { descartada: true, cuerpo: [] };
          continue;
        }
        sub = { titulo: h3[1].trim(), cuerpo: [] };
        actual.subsecciones.push(sub);
        continue;
      }
    }
    if (sub) {
      if (!sub.descartada) sub.cuerpo.push(line);
    } else if (actual) {
      actual.cuerpo.push(line);
    }
  }

  for (const sec of secciones) {
    sec.cuerpo = limpiarCuerpo(sec.cuerpo.join('\n'));
    sec.subsecciones = sec.subsecciones
      .filter((s) => !s.descartada)
      .map((s) => ({ titulo: s.titulo, cuerpo: limpiarCuerpo(s.cuerpo.join('\n')) }));
  }
  return secciones;
}

function limpiarCuerpo(texto) {
  return texto
    .replace(/^\s*---\s*$/gm, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

export function buscarSeccion(secciones, patron) {
  if (typeof patron === 'function') return secciones.find((s) => patron(s.titulo));
  if (patron instanceof RegExp) return secciones.find((s) => patron.test(s.titulo));
  const buscado = String(patron).toLowerCase();
  return secciones.find((s) => s.titulo.toLowerCase().includes(buscado));
}

export function tituloVisible(md) {
  return inline(md, { allowLinks: false });
}

/**
 * Renderiza una sección completa (título h2 + cuerpo + subsecciones h3 + cuerpo).
 */
export function renderSeccion(sec, opciones = {}) {
  const {
    id,
    nivel = 2,
    prefijoSub = '',
    contexto = '',
    encabezadoHtml = '',
    clases = '',
    ...resto
  } = opciones;
  const usedIds = resto.usedIds || new Set();
  const idFinal = id || slugify(sec.titulo);
  usedIds.add(idFinal);
  const opcionesBase = { ...resto, usedIds, contextTitle: contexto || plainText(sec.titulo) };
  const cuerpo = sec.cuerpo
    ? renderMarkdown(sec.cuerpo, { ...opcionesBase, idPrefix: prefijoSub || `${idFinal}-` })
    : '';
  const subs = (sec.subsecciones || []).map((s) => {
    const subId = `${prefijoSub || `${idFinal}-`}${slugify(plainText(s.titulo))}`;
    let finalSubId = subId;
    let n = 2;
    while (usedIds.has(finalSubId)) { finalSubId = `${subId}-${n}`; n += 1; }
    usedIds.add(finalSubId);
    const cuerpoSub = renderMarkdown(s.cuerpo, {
      ...opcionesBase,
      contextTitle: plainText(s.titulo),
      idPrefix: `${finalSubId}-`
    });
    return `<h3 id="${finalSubId}">${inline(s.titulo, { allowLinks: false })}</h3>\n${cuerpoSub}`;
  }).join('\n');
  const clase = clases ? ` class="${clases}"` : '';
  return `<section${clase} id="${idFinal}">\n${encabezadoHtml}<h${nivel}>${inline(sec.titulo, { allowLinks: false })}</h${nivel}>\n${cuerpo}\n${subs}</section>`;
}
