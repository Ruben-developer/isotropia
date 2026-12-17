import { qs, qsa, el, fmt, pct, csvNum, descargarCSV, mulberry32, anunciar, limitar } from './util.js';

const SVG_NS = 'http://www.w3.org/2000/svg';
const svgEl = (tag, attrs = {}) => {
  const n = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v !== null && v !== undefined) n.setAttribute(k, String(v));
  }
  return n;
};

export const MODELOS = {
  'erdos-renyi': 'Aleatoria (Erdős–Rényi)',
  'watts-strogatz': 'Mundo pequeño (Watts–Strogatz)',
  'barabasi-albert': 'Libre de escala (Barabási–Albert)',
  star: 'Estrella',
  lattice: 'Malla regular'
};
const ESTRATEGIA_LABEL = { random: 'aleatoria', degree: 'por grado', betweenness: 'por intermediación' };
const ESTRATEGIA_CSV = { random: 'random', degree: 'degree', betweenness: 'betweenness' };

export const PRESETS = {
  francotirador: { modelo: 'barabasi-albert', n: 500, k: 4, m: 2, beta: 0.1, estrategia: 'degree', f: 0.2, comparar: true },
  accidente: { modelo: 'barabasi-albert', n: 500, k: 4, m: 2, beta: 0.1, estrategia: 'random', f: 0.2, comparar: true },
  estrella: { modelo: 'star', n: 500, k: 4, m: 2, beta: 0.1, estrategia: 'degree', f: 0.2, comparar: true },
  malla: { modelo: 'lattice', n: 500, k: 4, m: 2, beta: 0.1, estrategia: 'random', f: 0.5, comparar: true },
  'mundo-chico': { modelo: 'watts-strogatz', n: 500, k: 4, m: 2, beta: 0.1, estrategia: 'random', f: 0.5, comparar: true }
};

/* ---------- Generadores ---------- */
export function generarRed(modelo, n, { k = 4, m = 2, beta = 0.1 } = {}, rng = Math.random) {
  const adj = Array.from({ length: n }, () => new Set());
  const unir = (a, b) => { if (a !== b) { adj[a].add(b); adj[b].add(a); } };
  if (modelo === 'erdos-renyi') {
    const p = Math.min(1, k / (n - 1));
    for (let i = 0; i < n; i += 1) for (let j = i + 1; j < n; j += 1) if (rng() < p) unir(i, j);
  } else if (modelo === 'watts-strogatz') {
    const kk = Math.max(2, k - (k % 2));
    for (let i = 0; i < n; i += 1) for (let d = 1; d <= kk / 2; d += 1) unir(i, (i + d) % n);
    for (let i = 0; i < n; i += 1) {
      for (let d = 1; d <= kk / 2; d += 1) {
        if (rng() >= beta) continue;
        const j = (i + d) % n;
        if (!adj[i].has(j)) continue;
        adj[i].delete(j); adj[j].delete(i);
        let t = i; let intentos = 0;
        do { t = Math.floor(rng() * n); intentos += 1; } while ((t === i || adj[i].has(t)) && intentos < 1000);
        if (t !== i && !adj[i].has(t)) unir(i, t);
        else unir(i, j);
      }
    }
  } else if (modelo === 'barabasi-albert') {
    const m0 = Math.max(m, 2);
    for (let i = 0; i < m0; i += 1) for (let j = i + 1; j < m0; j += 1) unir(i, j);
    const pool = [];
    for (let i = 0; i < m0; i += 1) for (let d = 0; d < adj[i].size; d += 1) pool.push(i);
    for (let v = m0; v < n; v += 1) {
      const objetivos = new Set();
      let guard = 0;
      while (objetivos.size < Math.min(m, v) && guard < 1000) {
        const t = pool[Math.floor(rng() * pool.length)];
        if (t !== v && t !== undefined) objetivos.add(t);
        guard += 1;
      }
      for (const t of objetivos) {
        unir(v, t); pool.push(t, v);
      }
    }
  } else if (modelo === 'star') {
    for (let i = 1; i < n; i += 1) unir(0, i);
  } else {
    const kk = Math.max(2, k - (k % 2));
    for (let i = 0; i < n; i += 1) for (let d = 1; d <= kk / 2; d += 1) unir(i, (i + d) % n);
  }
  return adj;
}

export function ordenAleatorio(n, rng) {
  const orden = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [orden[i], orden[j]] = [orden[j], orden[i]];
  }
  return orden;
}

export function ordenGrado(adj) {
  const n = adj.length;
  const removido = new Uint8Array(n);
  const grado = new Int32Array(n);
  for (let i = 0; i < n; i += 1) grado[i] = adj[i].length;
  const orden = [];
  for (let paso = 0; paso < n; paso += 1) {
    let mejor = -1; let mejorGrado = -1;
    for (let v = 0; v < n; v += 1) {
      if (!removido[v] && grado[v] > mejorGrado) { mejorGrado = grado[v]; mejor = v; }
    }
    if (mejor < 0) break;
    removido[mejor] = 1; orden.push(mejor);
    for (const w of adj[mejor]) if (!removido[w]) grado[w] -= 1;
  }
  return orden;
}

export function ordenIntermediacion(adj) {
  const n = adj.length;
  const cb = new Float64Array(n);
  const fuentes = [];
  if (n <= 300) { for (let i = 0; i < n; i += 1) fuentes.push(i); }
  else { for (let i = 0; i < 32; i += 1) fuentes.push(Math.floor(((i + 0.5) * n) / 32)); }
  const dist = new Int32Array(n);
  const sigma = new Float64Array(n);
  const delta = new Float64Array(n);
  const pila = new Array(n);
  const cola = new Array(n);
  for (const s of fuentes) {
    dist.fill(-1); sigma.fill(0); delta.fill(0);
    let head = 0, tail = 0, tope = 0;
    cola[tail++] = s; dist[s] = 0; sigma[s] = 1;
    while (head < tail) {
      const v = cola[head++]; pila[tope++] = v;
      for (const w of adj[v]) {
        if (dist[w] < 0) { dist[w] = dist[v] + 1; cola[tail++] = w; }
        if (dist[w] === dist[v] + 1) sigma[w] += sigma[v];
      }
    }
    while (tope > 0) {
      const w = pila[--tope];
      for (const v of adj[w]) {
        if (dist[v] === dist[w] - 1) delta[v] += (sigma[v] / sigma[w]) * (1 + delta[w]);
      }
      if (w !== s) cb[w] += delta[w];
    }
  }
  const grado = adj.map((v) => v.length);
  return Array.from({ length: n }, (_, i) => i).sort((a, b) => cb[b] - cb[a] || grado[b] - grado[a] || a - b);
}

/* ---------- Métricas ---------- */
function componentes(adj, removido, n) {
  const visto = new Uint8Array(n);
  const comps = [];
  const id = new Int16Array(n);
  for (let v = 0; v < n; v += 1) {
    if (removido[v] || visto[v]) continue;
    const comp = []; const pila = [v]; visto[v] = 1;
    while (pila.length) {
      const u = pila.pop(); comp.push(u); id[u] = comps.length + 1;
      for (const w of adj[u]) if (!removido[w] && !visto[w]) { visto[w] = 1; pila.push(w); }
    }
    comps.push(comp);
  }
  return { comps, id };
}

function muestrear(lista, max = 48) {
  if (lista.length <= max) return lista.slice();
  const out = []; const paso = lista.length / max;
  for (let i = 0; i < max; i += 1) out.push(lista[Math.floor((i + 0.5) * paso)]);
  return out;
}

function analizarPunto(adj, removido, n, quitados) {
  const { comps, id } = componentes(adj, removido, n);
  const vivos = n - quitados;
  let lcc = [];
  for (const c of comps) if (c.length > lcc.length) lcc = c;
  const S = lcc.length;
  const exacto = n <= 300;
  const dist = new Int32Array(n);
  const cola = new Int32Array(n);
  const BFS = (fuente, soloLcc, compLcc) => {
    dist.fill(-1);
    let head = 0, tail = 0;
    dist[fuente] = 0; cola[tail++] = fuente;
    while (head < tail) {
      const u = cola[head++]; const du = dist[u] + 1;
      for (const w of adj[u]) {
        if (removido[w] || dist[w] !== -1) continue;
        if (soloLcc && id[w] !== compLcc) continue;
        dist[w] = du; cola[tail++] = w;
      }
    }
    return tail;
  };
  let efficiency = 0;
  let avgPath = null;
  if (vivos >= 2) {
    const lccId = S ? id[lcc[0]] : 0;
    if (comps.length === 1) {
      const fuentes = exacto ? lcc : muestrear(lcc, 48);
      let sumaInv = 0, sumaDist = 0;
      for (const s of fuentes) {
        const visitados = BFS(s, false, 0);
        for (let q = 1; q < visitados; q += 1) { sumaInv += 1 / dist[cola[q]]; sumaDist += dist[cola[q]]; }
      }
      efficiency = sumaInv / (fuentes.length * (vivos - 1));
      if (S >= 2) avgPath = sumaDist / (fuentes.length * (S - 1));
    } else {
      const vivosLista = [];
      for (let v = 0; v < n; v += 1) if (!removido[v]) vivosLista.push(v);
      const fuentesEff = exacto ? vivosLista : muestrear(vivosLista, 48);
      let sumaInv = 0;
      for (const s of fuentesEff) {
        const visitados = BFS(s, false, 0);
        for (let q = 1; q < visitados; q += 1) sumaInv += 1 / dist[cola[q]];
      }
      efficiency = sumaInv / (fuentesEff.length * (vivos - 1));
      if (S >= 2) {
        const fuentesLcc = exacto ? lcc : muestrear(lcc, 48);
        let sumaDist = 0;
        for (const s of fuentesLcc) {
          const visitados = BFS(s, true, lccId);
          for (let q = 1; q < visitados; q += 1) sumaDist += dist[cola[q]];
        }
        avgPath = sumaDist / (fuentesLcc.length * (S - 1));
      }
    }
  }
  return { lccSize: S, lccFrac: S / n, nComp: comps.length, avgPath, efficiency, id, lccId: S ? id[lcc[0]] : 0, comps };
}

export function crearSerie(adj, orden, n) {
  const removido = new Uint8Array(n);
  let quitados = 0;
  const puntos = [];
  for (let idx = 0; idx <= 90; idx += 1) {
    const k = Math.round((idx / 100) * n);
    while (quitados < k) { removido[orden[quitados]] = 1; quitados += 1; }
    const a = analizarPunto(adj, removido, n, quitados);
    puntos.push({ f: idx / 100, lcc: a.lccFrac, components: a.nComp, avgPath: a.avgPath, efficiency: a.efficiency });
  }
  let suma = 0;
  for (let i = 0; i < puntos.length - 1; i += 1) suma += ((puntos[i].lcc + puntos[i + 1].lcc) / 2) * 0.01;
  const auc = suma / 0.9;
  const fracturaPunto = puntos.find((p) => p.lcc < 0.5);
  return { points: puntos, auc, fractura: fracturaPunto ? fracturaPunto.f : null };
}

/* ---------- Layout ---------- */
const W = 600, H = 400;
function layoutCircular(n, centro) {
  const x = new Float64Array(n), y = new Float64Array(n);
  for (let i = 0; i < n; i += 1) {
    if (centro && i === 0) { x[i] = W / 2; y[i] = H / 2; continue; }
    const total = centro ? n - 1 : n;
    const idx = centro ? i - 1 : i;
    const ang = -Math.PI / 2 + (Math.PI * 2 * idx) / Math.max(1, total);
    x[i] = W / 2 + Math.cos(ang) * 252;
    y[i] = H / 2 + Math.sin(ang) * 158;
  }
  return { x, y };
}

function layoutFuerza(adj, n, semilla) {
  const rng = mulberry32((semilla ^ 0x51ed270b) >>> 0);
  const x = new Float64Array(n), y = new Float64Array(n);
  const dx = new Float64Array(n), dy = new Float64Array(n);
  for (let i = 0; i < n; i += 1) {
    const ang = (Math.PI * 2 * i) / n;
    const r = 100 + rng() * 80;
    x[i] = W / 2 + Math.cos(ang) * r; y[i] = H / 2 + Math.sin(ang) * r;
  }
  const k = Math.sqrt((W * H) / n) * 0.7;
  const iteraciones = n <= 300 ? 90 : 55;
  let temp = W / 9;
  for (let it = 0; it < iteraciones; it += 1) {
    dx.fill(0); dy.fill(0);
    for (let i = 0; i < n; i += 1) {
      for (let j = i + 1; j < n; j += 1) {
        let ax = x[i] - x[j], ay = y[i] - y[j];
        let d2 = ax * ax + ay * ay;
        if (d2 < 0.01) { ax = (i - j) * 0.01 + 0.01; ay = 0.01; d2 = ax * ax + ay * ay; }
        const f = (k * k) / d2;
        dx[i] += ax * f; dy[i] += ay * f;
        dx[j] -= ax * f; dy[j] -= ay * f;
      }
    }
    for (let i = 0; i < n; i += 1) {
      for (const j of adj[i]) {
        if (j <= i) continue;
        const ax = x[j] - x[i], ay = y[j] - y[i];
        const d = Math.sqrt(ax * ax + ay * ay) || 0.01;
        const f = d / k;
        dx[i] += ax * f; dy[i] += ay * f;
        dx[j] -= ax * f; dy[j] -= ay * f;
      }
    }
    for (let i = 0; i < n; i += 1) {
      const d = Math.sqrt(dx[i] * dx[i] + dy[i] * dy[i]) || 0.01;
      const lim = Math.min(d, temp);
      x[i] = Math.max(14, Math.min(W - 14, x[i] + (dx[i] / d) * lim));
      y[i] = Math.max(14, Math.min(H - 14, y[i] + (dy[i] / d) * lim));
    }
    temp *= 0.965;
  }
  return { x, y };
}

/* ---------- Lectura ---------- */
function textoFractura(serie) {
  return serie.fractura === null ? 'sin fractura hasta f = 0,90' : `fractura en f = ${fmt(serie.fractura, 2)}`;
}

export function textoLectura(cfg, serieRandom, serieSel, selKey) {
  const idx = Math.round(cfg.f * 100);
  const pR = serieRandom.points[idx];
  const pS = serieSel.points[idx];
  const fTxt = pct(cfg.f * 100, 0);
  const rTxt = `Con ${fTxt} de nodos removidos al azar, la componente gigante conserva ${pct(pR.lcc * 100, 0)} de los nodos (${pR.components} ${pR.components === 1 ? 'componente' : 'componentes'}).`;
  if (selKey === 'random') {
    return `${rTxt} La estrategia seleccionada es la remoción aleatoria. Robustez (AUC) de la red: ${fmt(serieRandom.auc, 2)}; ${textoFractura(serieRandom)}. Para ver el contraste, elige «Por grado» o «Por intermediación».`;
  }
  const quien = selKey === 'degree' ? 'los nodos más conectados' : 'los nodos por donde pasan más caminos cortos';
  const sTxt = `Con el mismo ${fTxt} removido ${ESTRATEGIA_LABEL[selKey]} (${quien}), conserva ${pct(pS.lcc * 100, 0)} de los nodos.`;
  const caida = serieRandom.auc - serieSel.auc;
  let veredicto;
  if (caida > 0.12) veredicto = 'La red resiste el accidente y se rompe antes ante el ataque dirigido.';
  else if (caida > 0.04) veredicto = 'El ataque dirigido daña algo más que la falla aleatoria, aunque sin un colapso dramático.';
  else veredicto = 'En esta red, el ataque dirigido no es mucho más efectivo que la falla aleatoria. La topología no tiene hubs dominantes.';
  return `${rTxt} ${sTxt} ${veredicto} Robustez (AUC): aleatoria ${fmt(serieRandom.auc, 2)}; dirigida ${fmt(serieSel.auc, 2)}; diferencia ${fmt(caida, 2)}. ${textoFractura(serieRandom)} (aleatoria) y ${textoFractura(serieSel)} (dirigida).`;
}

/* ---------- Interfaz ---------- */
function iniciar() {
  const raiz = qs('[data-sim="redes"]');
  if (!raiz) return;
  const sel = (id) => qs(`#${id}`, raiz);
  const controles = {
    modelo: sel('red-modelo'), n: sel('red-n'), k: sel('red-k'), m: sel('red-m'), beta: sel('red-beta'),
    f: sel('red-f'), semilla: sel('red-semilla'), comparar: sel('red-comparar')
  };
  const salidas = { n: sel('red-n-valor'), k: sel('red-k-valor'), m: sel('red-m-valor'), beta: sel('red-beta-valor'), f: sel('red-f-valor') };
  const campos = { k: sel('red-campo-k'), m: sel('red-campo-m'), beta: sel('red-campo-beta') };
  const radios = qsa('input[name="red-estrategia"]', raiz);
  const chips = qsa('[data-preset]', raiz);
  const estado = sel('red-estado');
  const grafoSvg = sel('red-grafo');
  const graficoSvg = sel('red-grafico');
  const lecturaEl = qs('[data-redes-lectura]', raiz);
  const pie = qs('[data-redes-pie]', raiz);
  const notaMetricas = qs('[data-redes-nota-metricas]', raiz);
  const tablaCuerpo = sel('red-tabla-cuerpo');
  const tablaCaption = sel('red-tabla-caption');
  const thDir = sel('red-th-dir');

  let grafo = null;
  let temporizador = null;
  let temporizadorLectura = null;

  const leerCfg = () => ({
    modelo: controles.modelo.value,
    n: limitar(controles.n.value, 100, 1000, 500),
    k: limitar(controles.k.value, 2, 12, 4),
    m: limitar(controles.m.value, 1, 5, 2),
    beta: Number(controles.beta.value) || 0.1,
    estrategia: radios.find((r) => r.checked)?.value || 'degree',
    f: Math.round(Number(controles.f.value) * 100) / 100,
    semilla: limitar(controles.semilla.value, 1, 99999, 42),
    comparar: controles.comparar.checked
  });

  const pintarSalidas = () => {
    salidas.n.textContent = controles.n.value;
    salidas.k.textContent = controles.k.value;
    salidas.m.textContent = controles.m.value;
    salidas.beta.textContent = fmt(Number(controles.beta.value), 2);
    salidas.f.textContent = fmt(Number(controles.f.value), 2);
  };

  const sincronizarCampos = () => {
    const mod = controles.modelo.value;
    campos.k.hidden = !['erdos-renyi', 'watts-strogatz', 'lattice'].includes(mod);
    campos.m.hidden = mod !== 'barabasi-albert';
    campos.beta.hidden = mod !== 'watts-strogatz';
  };

  const marcarPreset = (id) => {
    chips.forEach((c) => {
      const activo = c.dataset.preset === id;
      c.setAttribute('aria-pressed', activo ? 'true' : 'false');
      c.classList.toggle('chip--activo', activo);
    });
  };

  const asegurarSerie = (clave) => {
    if (grafo.series[clave]) return grafo.series[clave];
    if (clave === 'betweenness' && !grafo.orders.betweenness) grafo.orders.betweenness = ordenIntermediacion(grafo.lista);
    const orden = grafo.orders[clave];
    const serie = crearSerie(grafo.lista, orden, grafo.n);
    grafo.series[clave] = serie;
    return serie;
  };

  const construirVistaGrafo = () => {
    if (!grafoSvg) return;
    grafoSvg.replaceChildren();
    const { n, modelo, lista, grados, pos } = grafo;
    const aristas = grafo.aristas;
    const grandes = n > 600;
    grafoSvg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    const gAristas = svgEl('g', { class: 'red-aristas' });
    const gNodos = svgEl('g', { class: 'red-nodos' });
    const gEtiquetas = svgEl('g', { class: 'red-etiquetas' });
    const limiteAristas = grandes ? Math.min(aristas.length, 1200) : aristas.length;
    const nodosEls = new Array(n);
    const aristasEls = [];
    for (let e = 0; e < limiteAristas; e += 1) {
      const [u, v] = aristas[e];
      const linea = svgEl('line', {
        x1: pos.x[u].toFixed(1), y1: pos.y[u].toFixed(1), x2: pos.x[v].toFixed(1), y2: pos.y[v].toFixed(1),
        class: 'red-arista', 'data-u': u, 'data-v': v
      });
      aristasEls.push({ u, v, el: linea });
      gAristas.append(linea);
    }
    const radio = (d) => (grandes ? Math.min(4.5, 1.1 + Math.sqrt(d) * 0.45) : Math.min(15, 1.7 + Math.sqrt(d) * 1.15));
    for (let v = 0; v < n; v += 1) {
      const c = svgEl('circle', {
        cx: pos.x[v].toFixed(1), cy: pos.y[v].toFixed(1), r: radio(grados[v]).toFixed(1),
        class: 'red-nodo', 'data-v': v
      });
      nodosEls[v] = c;
      gNodos.append(c);
    }
    const top = Array.from({ length: n }, (_, i) => i).sort((a, b) => grados[b] - grados[a] || a - b).slice(0, grandes ? 0 : 5);
    const etiquetasEls = new Map();
    for (const v of top) {
      const r = radio(grados[v]);
      const t = svgEl('text', {
        x: (pos.x[v] + r + 4).toFixed(1), y: (pos.y[v] + 3).toFixed(1),
        class: 'red-etiqueta', 'data-v': v
      });
      t.textContent = `${v} · ${grados[v]}`;
      etiquetasEls.set(v, t);
      gEtiquetas.append(t);
    }
    grafoSvg.append(gAristas, gNodos, gEtiquetas);
    grafo.dom = { nodosEls, aristasEls, etiquetasEls, grandes };
    void modelo; void lista;
  };

  const actualizarGrafoVisual = () => {
    if (!grafo || !grafo.dom || !grafoSvg) return;
    const cfg = grafo.cfg;
    const clave = cfg.estrategia;
    const orden = grafo.orders[clave];
    const k = Math.round(cfg.f * grafo.n);
    const removido = new Uint8Array(grafo.n);
    for (let i = 0; i < k; i += 1) removido[orden[i]] = 1;
    const { id, comps, lccId } = componentes(grafo.lista, removido, grafo.n);
    let lccSize = 0;
    for (const c of comps) if (id[c[0]] === lccId) lccSize = c.length;
    const ataque = clave !== 'random';
    const { nodosEls, aristasEls, etiquetasEls, grandes } = grafo.dom;
    for (let v = 0; v < grafo.n; v += 1) {
      let clase = 'red-nodo';
      if (removido[v]) clase += ataque ? ' red-nodo--removido red-nodo--atacado' : ' red-nodo--removido';
      else if (id[v] === lccId) clase += ' red-nodo--lcc';
      else clase += ' red-nodo--otro';
      nodosEls[v].setAttribute('class', clase);
    }
    for (const { u, v, el: linea } of aristasEls) {
      const visible = !removido[u] && !removido[v];
      linea.setAttribute('class', visible ? 'red-arista' : 'red-arista red-arista--fuera');
    }
    for (const [v, t] of etiquetasEls) t.setAttribute('class', removido[v] ? 'red-etiqueta red-etiqueta--fuera' : 'red-etiqueta');
    const pctLcc = Math.round((lccSize / grafo.n) * 100);
    grafoSvg.setAttribute('aria-label', `Red de ${grafo.n} nodos; ${k} removidos (${Math.round(cfg.f * 100)}%); la componente gigante tiene ${lccSize} nodos (${pctLcc}%). Estrategia: ${ESTRATEGIA_LABEL[clave]}.`);
    if (pie) {
      let txt = 'Modelo ilustrativo. No es una predicción empírica. Tinta: componente gigante; gris: otros componentes; claro con borde punteado: nodo removido.';
      if (ataque) txt += ' Borde rojo punteado: retirado por ataque dirigido.';
      if (grandes) txt += ' Vista simplificada (anillo, sin etiquetas y con muestra de enlaces); las métricas usan la red completa.';
      pie.textContent = txt;
    }
    return { lccSize, k };
  };

  const dibujarGrafico = (cfg, serieRandom, serieSel, selKey) => {
    if (!graficoSvg) return;
    graficoSvg.replaceChildren();
    const VPW = 720, VPH = 370;
    graficoSvg.setAttribute('viewBox', `0 0 ${VPW} ${VPH}`);
    const izq = 52, der = 640, arriba = 56, abajo = 316;
    const ancho = der - izq, alto = abajo - arriba;
    const sx = (f) => izq + (f / 0.9) * ancho;
    const sy = (v) => abajo - v * alto;
    const idxF = Math.round(cfg.f * 100);
    const caida = serieRandom.auc - serieSel.auc;
    let titulo = 'El ataque dirigido rompe antes la red';
    if (selKey === 'random') titulo = 'La red frente a la falla aleatoria';
    else if (caida <= 0.04) titulo = 'Sin hubs dominantes, el ataque dirigido se parece al azar';
    else if (caida <= 0.12) titulo = 'El ataque dirigido debilita algo más que el azar';
    const subtitulo = `Modelo ${MODELOS[cfg.modelo]} · n = ${cfg.n} · semilla = ${cfg.semilla}`;
    const raiz = [];
    raiz.push(svgEl('title', { id: 'red-grafico-titulo' }));
    raiz[0].textContent = titulo;
    raiz.push(svgEl('desc', { id: 'red-grafico-desc' }));
    raiz[1].textContent = `Fracción de la componente gigante según nodos removidos. A f = ${fmt(cfg.f, 2)}: aleatoria ${fmt(serieRandom.points[idxF].lcc, 2)}${selKey !== 'random' ? `; ${ESTRATEGIA_LABEL[selKey]} ${fmt(serieSel.points[idxF].lcc, 2)}` : ''}. ${textoFractura(serieRandom)}.`;
    const g = svgEl('g', { class: 'red-grafico-contenido' });
    raiz.push(g);
    graficoSvg.append(...raiz);
    const add = (tag, attrs, texto) => { const n = svgEl(tag, attrs); if (texto !== undefined) n.textContent = texto; g.append(n); return n; };
    add('text', { x: 18, y: 22, class: 'red-grafico-titular' }, titulo);
    add('text', { x: 18, y: 40, class: 'red-grafico-sub' }, subtitulo);
    for (let i = 0; i <= 4; i += 1) {
      const y = sy(i / 4);
      add('line', { x1: izq, y1: y, x2: der, y2: y, class: 'red-grafico-reja' });
      add('text', { x: izq - 8, y: y + 4, 'text-anchor': 'end', class: 'red-grafico-eje' }, String(i / 4).replace('.', ','));
    }
    for (let i = 0; i <= 9; i += 2) {
      const f = i / 10;
      const x = sx(f);
      add('line', { x1: x, y1: arriba, x2: x, y2: abajo, class: 'red-grafico-reja red-grafico-reja--v' });
      add('text', { x, y: abajo + 18, 'text-anchor': 'middle', class: 'red-grafico-eje' }, fmt(f, 1));
    }
    add('line', { x1: izq, y1: arriba, x2: izq, y2: abajo, class: 'red-grafico-eje-linea' });
    add('line', { x1: izq, y1: abajo, x2: der, y2: abajo, class: 'red-grafico-eje-linea' });
    add('text', { x: der, y: abajo + 34, 'text-anchor': 'end', class: 'red-grafico-eje-titulo' }, 'Fracción de nodos removidos (f)');
    add('text', { x: izq - 40, y: arriba - 8, class: 'red-grafico-eje-titulo' }, 'LCC');
    const puntosPath = (serie) => serie.points.map((p, i) => `${i === 0 ? 'M' : 'L'}${sx(p.f).toFixed(1)} ${sy(p.lcc).toFixed(1)}`).join(' ');
    const mostrarRandom = cfg.comparar || selKey === 'random';
    const finales = [];
    if (mostrarRandom) {
      add('path', { d: puntosPath(serieRandom), class: 'red-serie red-serie--aleatoria' });
      finales.push({ y: sy(serieRandom.points[90].lcc), texto: `Aleatoria ${fmt(serieRandom.points[90].lcc, 2)}`, clase: 'red-serie-etiqueta' });
    }
    if (selKey !== 'random') {
      const claseSel = selKey === 'degree' ? 'red-serie--grado' : 'red-serie--intermediacion';
      add('path', { d: puntosPath(serieSel), class: `red-serie red-serie--dirigida ${claseSel}` });
      finales.push({ y: sy(serieSel.points[90].lcc), texto: `${selKey === 'degree' ? 'Por grado' : 'Intermediación'} ${fmt(serieSel.points[90].lcc, 2)}`, clase: 'red-serie-etiqueta red-serie-etiqueta--dirigida' });
    }
    // etiquetas directas al final, sin solaparse
    if (finales.length === 2 && Math.abs(finales[0].y - finales[1].y) < 15) {
      finales.sort((a, b) => a.y - b.y);
      const medio = (finales[0].y + finales[1].y) / 2;
      finales[0].y = Math.max(arriba + 12, medio - 8);
      finales[1].y = Math.min(abajo - 4, medio + 8);
    }
    finales.forEach((lf) => add('text', { x: der + 8, y: lf.y + 4, class: lf.clase }, lf.texto));
    // marcar fractura (primer f con LCC < 0,5)
    const marcarFractura = (serie, clase, desplazamiento) => {
      if (serie.fractura === null) return;
      const x = sx(serie.fractura);
      add('circle', { cx: x, cy: sy(0.5), r: 4, class: `red-fractura ${clase}` });
      add('text', { x: Math.min(der - 4, Math.max(izq + 4, x)), y: arriba + 12 + desplazamiento, 'text-anchor': 'middle', class: `red-fractura-texto ${clase}` }, `f = ${fmt(serie.fractura, 2)}`);
    };
    if (mostrarRandom) marcarFractura(serieRandom, 'red-fractura--aleatoria', 0);
    if (selKey !== 'random') marcarFractura(serieSel, 'red-fractura--dirigida', 14);
    // marcador de f actual
    const xf = sx(cfg.f);
    add('line', { x1: xf, y1: arriba, x2: xf, y2: abajo, class: 'red-actual' });
    const yR = sy(serieRandom.points[idxF].lcc);
    if (mostrarRandom) add('circle', { cx: xf, cy: yR, r: 5, class: 'red-actual-punto red-actual-punto--aleatoria' });
    if (selKey !== 'random') add('circle', { cx: xf, cy: sy(serieSel.points[idxF].lcc), r: 5, class: 'red-actual-punto red-actual-punto--dirigida' });
    add('text', { x: 700, y: 362, 'text-anchor': 'end', class: 'red-grafico-nota' }, 'Modelo, no predicción');
  };

  const pintarTabla = (cfg, serieRandom, serieSel, selKey) => {
    if (thDir) thDir.textContent = selKey === 'random' ? 'LCC aleatoria (selección)' : `LCC ${selKey === 'degree' ? 'por grado' : 'por intermediación'}`;
    if (tablaCaption) tablaCaption.textContent = `Resultados de la simulación para ${MODELOS[cfg.modelo]}, n = ${cfg.n}, semilla = ${cfg.semilla}, f = ${fmt(cfg.f, 2)} resaltado.`;
    if (!tablaCuerpo) return;
    const frag = document.createDocumentFragment();
    const idxF = Math.round(cfg.f * 100);
    for (let i = 0; i < serieRandom.points.length; i += 1) {
      const p = serieRandom.points[i];
      const ps = serieSel.points[i];
      const tr = document.createElement('tr');
      if (i === idxF) tr.className = 'fila-actual';
      const celdas = [
        fmt(p.f, 2),
        fmt(p.lcc, 2),
        fmt(ps.lcc, 2),
        String(ps.components),
        ps.avgPath === null ? '—' : fmt(ps.avgPath, 2)
      ];
      celdas.forEach((txt, j) => {
        const td = document.createElement('td');
        td.className = 'celda--der';
        td.setAttribute('data-label', ['f', 'LCC aleatoria', 'LCC seleccionada', 'Componentes', 'Camino medio'][j]);
        td.textContent = txt;
        tr.append(td);
      });
      if (i === idxF) tr.setAttribute('aria-current', 'true');
      frag.append(tr);
    }
    tablaCuerpo.replaceChildren(frag);
  };

  const resaltarFilaTabla = (f) => {
    if (!tablaCuerpo) return;
    const idx = Math.round(f * 100);
    const filas = tablaCuerpo.children;
    for (let i = 0; i < filas.length; i += 1) {
      filas[i].classList.toggle('fila-actual', i === idx);
      if (i === idx) filas[i].setAttribute('aria-current', 'true'); else filas[i].removeAttribute('aria-current');
    }
    if (tablaCaption && grafo) tablaCaption.textContent = `Resultados de la simulación para ${MODELOS[grafo.cfg.modelo]}, n = ${grafo.n}, semilla = ${grafo.cfg.semilla}, f = ${fmt(f, 2)} resaltado.`;
  };

  const actualizarLectura = () => {
    if (!grafo) return;
    const cfg = grafo.cfg;
    const selKey = cfg.estrategia;
    const serieRandom = asegurarSerie('random');
    const serieSel = asegurarSerie(selKey);
    if (lecturaEl) {
      const texto = textoLectura(cfg, serieRandom, serieSel, selKey);
      lecturaEl.replaceChildren(
        el('p', { class: 'sim-lectura-principal', text: grafo.ultimoTitulo || 'Robustez de la red' }),
        el('p', { text: texto })
      );
      lecturaEl.dataset.texto = texto;
    }
    return { serieRandom, serieSel, selKey };
  };

  const aplicarPunto = ({ tabla = false } = {}) => {
    if (!grafo) return;
    const cfg = grafo.cfg;
    const res = actualizarLectura();
    if (!res) return;
    const { serieRandom, serieSel, selKey } = res;
    actualizarGrafoVisual();
    dibujarGrafico(cfg, serieRandom, serieSel, selKey);
    if (tabla) pintarTabla(cfg, serieRandom, serieSel, selKey);
    else resaltarFilaTabla(cfg.f);
    const idx = Math.round(cfg.f * 100);
    const pR = serieRandom.points[idx].lcc;
    const pS = serieSel.points[idx].lcc;
    if (estado) estado.textContent = `Modelo listo: ${grafo.n} nodos, ${grafo.enlaces} enlaces. f = ${fmt(cfg.f, 2)}: LCC aleatoria ${fmt(pR, 2)}${selKey !== 'random' ? `; ${ESTRATEGIA_LABEL[selKey]} ${fmt(pS, 2)}` : ''}.`;
    void pct;
  };

  const programarGrafo = () => {
    clearTimeout(temporizador);
    if (estado) estado.textContent = 'Calculando red y series…';
    temporizador = setTimeout(() => {
      const cfg = leerCfg();
      cfg.f = Math.round(Number(controles.f.value) * 100) / 100;
      const semilla = cfg.semilla;
      const rng = mulberry32(semilla);
      const adj = generarRed(cfg.modelo, cfg.n, cfg, rng);
      const lista = adj.map((s) => [...s]);
      const grados = lista.map((v) => v.length);
      let enlaces = 0;
      const aristas = [];
      for (let u = 0; u < cfg.n; u += 1) for (const v of lista[u]) if (v > u) { aristas.push([u, v]); enlaces += 1; }
      const orders = { random: ordenAleatorio(cfg.n, mulberry32((semilla ^ 0x9e3779b9) >>> 0)), degree: ordenGrado(lista), betweenness: null };
      let pos;
      if (cfg.modelo === 'star') pos = layoutCircular(cfg.n, true);
      else if (cfg.modelo === 'lattice' || cfg.n > 600) pos = layoutCircular(cfg.n, false);
      else pos = layoutFuerza(lista, cfg.n, semilla);
      grafo = { cfg, n: cfg.n, lista, grados, aristas, enlaces, orders, series: {}, pos, dom: null };
      construirVistaGrafo();
      asegurarSerie('random');
      if (cfg.estrategia !== 'random') asegurarSerie(cfg.estrategia);
      if (notaMetricas) {
        notaMetricas.textContent = cfg.n <= 300
          ? 'Camino medio y eficiencia global se calculan de forma exacta para todos los nodos. La componente gigante y los componentes son exactos.'
          : 'Camino medio y eficiencia global usan una muestra determinista de hasta 48 fuentes BFS para redes de más de 300 nodos. La componente gigante y los componentes son exactos.';
      }
      // Título interpretativo de la lectura
      const rS = grafo.series.random;
      const sS = grafo.series[cfg.estrategia] || rS;
      const caida = rS.auc - sS.auc;
      grafo.ultimoTitulo = cfg.estrategia === 'random'
        ? 'La red frente a la falla aleatoria'
        : caida > 0.12 ? 'El ataque dirigido rompe antes la red'
          : caida > 0.04 ? 'El ataque dirigido debilita algo más que el azar'
            : 'Sin hubs dominantes, el ataque dirigido se parece al azar';
      aplicarPunto({ tabla: true });
    }, 30);
  };

  const aplicarPreset = (id, { semilla = false } = {}) => {
    const p = PRESETS[id];
    if (!p) return;
    controles.modelo.value = p.modelo;
    controles.n.value = p.n; controles.k.value = p.k; controles.m.value = p.m; controles.beta.value = p.beta;
    controles.f.value = p.f;
    radios.forEach((r) => { r.checked = r.value === p.estrategia; });
    controles.comparar.checked = p.comparar;
    if (semilla) controles.semilla.value = 42;
    marcarPreset(id);
    sincronizarCampos();
    pintarSalidas();
    programarGrafo();
  };

  chips.forEach((chip) => chip.addEventListener('click', () => aplicarPreset(chip.dataset.preset)));
  controles.modelo.addEventListener('change', () => { sincronizarCampos(); marcarPreset(''); programarGrafo(); });
  ['n', 'k', 'm', 'beta'].forEach((clave) => {
    controles[clave].addEventListener('input', pintarSalidas);
    controles[clave].addEventListener('change', () => { marcarPreset(''); pintarSalidas(); programarGrafo(); });
  });
  radios.forEach((r) => r.addEventListener('change', () => {
    marcarPreset('');
    if (estado) estado.textContent = 'Calculando la estrategia seleccionada…';
    setTimeout(() => { if (grafo) { grafo.cfg.estrategia = leerCfg().estrategia; actualizarGrafoVisual(); actualizarLectura(); aplicarPunto({ tabla: true }); } }, 20);
  }));
  controles.f.addEventListener('input', () => {
    pintarSalidas();
    if (!grafo) return;
    grafo.cfg.f = leerCfg().f;
    actualizarGrafoVisual();
    const res = actualizarLectura();
    if (res) { dibujarGrafico(grafo.cfg, res.serieRandom, res.serieSel, res.selKey); resaltarFilaTabla(grafo.cfg.f); }
    clearTimeout(temporizadorLectura);
    temporizadorLectura = setTimeout(() => { if (grafo) aplicarPunto(); }, 220);
  });
  controles.comparar.addEventListener('change', () => {
    if (!grafo) return;
    grafo.cfg.comparar = controles.comparar.checked;
    aplicarPunto();
  });
  controles.semilla.addEventListener('change', () => {
    controles.semilla.value = limitar(controles.semilla.value, 1, 99999, 42);
    marcarPreset('');
    programarGrafo();
  });
  const botonReiniciar = qs('[data-redes-reiniciar]', raiz);
  if (botonReiniciar) botonReiniciar.addEventListener('click', () => aplicarPreset('francotirador', { semilla: true }));

  const botonCsv = qs('[data-redes-csv]');
  if (botonCsv) botonCsv.addEventListener('click', () => {
    if (!grafo) return;
    const cfg = grafo.cfg;
    const selKey = cfg.estrategia;
    const serieRandom = asegurarSerie('random');
    const serieSel = asegurarSerie(selKey);
    const param = {
      'erdos-renyi': ['k', cfg.k],
      'watts-strogatz': ['beta', cfg.beta.toFixed(2)],
      'barabasi-albert': ['m', cfg.m],
      star: ['n', cfg.n],
      lattice: ['k', cfg.k]
    }[cfg.modelo];
    const modelo = cfg.modelo === 'watts-strogatz' ? `ws-${cfg.n}-k${cfg.k}-b${cfg.beta.toFixed(2)}` : null;
    const idEsc = modelo || {
      'erdos-renyi': `er-${cfg.n}-k${cfg.k}`,
      'barabasi-albert': `ba-${cfg.n}-m${cfg.m}`,
      star: `star-${cfg.n}`,
      lattice: `lat-${cfg.n}-k${cfg.k}`
    }[cfg.modelo];
    const filas = [['scenario_id', 'model', 'n', 'param_name', 'param_value', 'strategy', 'f', 'lcc_fraction', 'n_components', 'avg_path_lcc', 'global_efficiency', 'robustness_auc', 'seed']];
    const agregar = (serie, clave) => {
      serie.points.forEach((p, i) => {
        filas.push([
          idEsc, cfg.modelo, cfg.n, param[0], param[1], ESTRATEGIA_CSV[clave], (i / 100).toFixed(2),
          csvNum(p.lcc, 4), p.components, p.avgPath === null ? '' : csvNum(p.avgPath, 4),
          csvNum(p.efficiency, 4), csvNum(serie.auc, 4), cfg.semilla
        ]);
      });
    };
    agregar(serieRandom, 'random');
    if (selKey !== 'random') agregar(serieSel, selKey);
    descargarCSV('isotropia-redes.csv', filas);
    if (estado) estado.textContent = 'CSV de redes descargado. Se generó en tu navegador; no se envió a ningún servidor.';
  });

  // Inicialización
  sincronizarCampos();
  pintarSalidas();
  marcarPreset('francotirador');
  programarGrafo();
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar);
  else iniciar();
}
