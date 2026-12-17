import { qs, qsa, el, fmt, pct, csvNum, descargarCSV, mulberry32, anunciar } from './util.js';

export const SEMILLA_TORNEO = 20261216;

export const ESTRATEGIAS = [
  { id: 'coopera', nombre: 'Siempre coopera', corto: 'Coopera' },
  { id: 'defecta', nombre: 'Siempre defecta', corto: 'Defecta' },
  { id: 'ojo', nombre: 'Ojo por ojo', corto: 'Ojo por ojo' },
  { id: 'generoso', nombre: 'Generoso', corto: 'Generoso' },
  { id: 'rencoroso', nombre: 'Rencoroso', corto: 'Rencoroso' }
];

export const ESCENARIOS = {
  larga: { etiqueta: 'Larga memoria', rondas: 100, ruido: 1, reencuentro: 100, memoria: false },
  corta: { etiqueta: 'Horizonte corto', rondas: 5, ruido: 1, reencuentro: 100, memoria: false },
  ruido: { etiqueta: 'Con ruido', rondas: 100, ruido: 10, reencuentro: 100, memoria: false },
  'sin-vigilancia': { etiqueta: 'Sin vigilancia', rondas: 100, ruido: 1, reencuentro: 20, memoria: false }
};

/** Simula el torneo de Axelrod con pagos T=5, R=3, P=1, S=0. Determinista por semilla. */
export function simularTorneo({
  rondas = 100,
  ruido = 0.01,
  reencuentro = 1,
  poblacion = 40,
  memoria = false,
  semilla = SEMILLA_TORNEO
} = {}) {
  const rng = mulberry32(semilla);
  const n = Math.max(5, Math.min(200, Math.trunc(poblacion)));
  const agentes = [];
  const base = Math.floor(n / ESTRATEGIAS.length);
  let resto = n - base * ESTRATEGIAS.length;
  ESTRATEGIAS.forEach((e) => {
    let cantidad = base + (resto > 0 ? 1 : 0);
    if (resto > 0) resto -= 1;
    for (let k = 0; k < cantidad; k += 1) {
      agentes.push({
        estrategia: e.id,
        puntaje: 0,
        partidas: 0,
        rondas: 0,
        cooperaciones: 0,
        memoria: new Map()
      });
    }
  });

  const primerMovimiento = (i, j) => {
    if (!memoria) return 1;
    const m = agentes[i].memoria.get(j);
    if (!m || m.t === 0) return 1;
    return m.d / m.t > 0.5 ? 0 : 1;
  };

  const intencion = (i, ronda, previoRival, rencor, rival, inicio) => {
    const est = agentes[i].estrategia;
    if (est === 'coopera') return 1;
    if (est === 'defecta') return 0;
    if (est === 'ojo') return ronda === 0 ? inicio : previoRival;
    if (est === 'generoso') {
      if (ronda === 0) return inicio;
      if (previoRival === 1) return 1;
      return rng() < 1 / 3 ? 1 : 0;
    }
    // rencoroso: coopera hasta recibir una defección; después defecta siempre.
    if (rencor) return 0;
    return ronda === 0 ? inicio : previoRival;
  };

  for (let i = 0; i < n; i += 1) {
    for (let j = i + 1; j < n; j += 1) {
      const a = agentes[i];
      const b = agentes[j];
      a.partidas += 1;
      b.partidas += 1;
      const inicioA = primerMovimiento(i, j);
      const inicioB = primerMovimiento(j, i);
      let previoA = inicioA;
      let previoB = inicioB;
      let rencorA = inicioA === 0;
      let rencorB = inicioB === 0;
      for (let r = 0; r < rondas; r += 1) {
        if (r > 0 && reencuentro < 1 && rng() >= reencuentro) break;
        const intentoA = intencion(i, r, previoB, rencorA, j, inicioA);
        const intentoB = intencion(j, r, previoA, rencorB, i, inicioB);
        const ejecutaA = rng() < ruido ? 1 - intentoA : intentoA;
        const ejecutaB = rng() < ruido ? 1 - intentoB : intentoB;
        // Pagos: CC 3/3 · CD 0/5 · DC 5/0 · DD 1/1
        let pagoA = 1;
        let pagoB = 1;
        if (ejecutaA && ejecutaB) { pagoA = 3; pagoB = 3; }
        else if (ejecutaA && !ejecutaB) { pagoA = 0; pagoB = 5; }
        else if (!ejecutaA && ejecutaB) { pagoA = 5; pagoB = 0; }
        a.puntaje += pagoA; b.puntaje += pagoB;
        a.rondas += 1; b.rondas += 1;
        a.cooperaciones += ejecutaA; b.cooperaciones += ejecutaB;
        if (memoria) {
          const ma = a.memoria.get(j) || { d: 0, t: 0 };
          ma.d += ejecutaB ? 0 : 1; ma.t += 1; a.memoria.set(j, ma);
          const mb = b.memoria.get(i) || { d: 0, t: 0 };
          mb.d += ejecutaA ? 0 : 1; mb.t += 1; b.memoria.set(i, mb);
        }
        if (ejecutaB === 0) rencorA = true;
        if (ejecutaA === 0) rencorB = true;
        previoA = ejecutaA;
        previoB = ejecutaB;
      }
    }
  }

  const filas = ESTRATEGIAS.map((e) => {
    const propios = agentes.filter((a) => a.estrategia === e.id);
    const total = propios.reduce((s, a) => s + a.puntaje, 0);
    const partidas = propios.reduce((s, a) => s + a.partidas, 0);
    const jugadas = propios.reduce((s, a) => s + a.rondas, 0);
    const coop = propios.reduce((s, a) => s + a.cooperaciones, 0);
    return {
      id: e.id,
      nombre: e.nombre,
      corto: e.corto,
      agentes: propios.length,
      partidas,
      rondas: jugadas,
      puntajeTotal: total,
      puntajePromedio: partidas ? total / partidas : 0,
      cooperacion: jugadas ? coop / jugadas : 0
    };
  });

  return { filas, params: { rondas, ruido, reencuentro, poblacion: n, memoria, semilla } };
}

export function interpretarTorneo(resultado, etiqueta = '') {
  const { filas, params } = resultado;
  const orden = [...filas].sort((a, b) => b.puntajePromedio - a.puntajePromedio);
  const top = orden[0];
  const defecta = filas.find((f) => f.id === 'defecta');
  const ojo = filas.find((f) => f.id === 'ojo');
  const generoso = filas.find((f) => f.id === 'generoso');
  const frases = [];
  if (top.id === 'defecta') {
    frases.push(`Siempre defecta obtiene el mayor puntaje promedio (${fmt(top.puntajePromedio, 2)} por partida): con estas reglas, cooperar sale caro.`);
  } else {
    const dif = top.puntajePromedio - defecta.puntajePromedio;
    frases.push(`Gana la reciprocidad: ${top.nombre.toLowerCase()} obtiene el mayor puntaje promedio (${fmt(top.puntajePromedio, 2)} por partida), ${fmt(Math.abs(dif), 2)} ${dif >= 0 ? 'por encima' : 'por debajo'} de «siempre defecta» (${fmt(defecta.puntajePromedio, 2)}).`);
  }
  const ruidoPct = Math.round(params.ruido * 100);
  const reencPct = Math.round(params.reencuentro * 100);
  if (params.rondas <= 10) {
    frases.push(`Con horizonte corto (${params.rondas} rondas por pareja), la defección tiene ventaja: no hay mucho futuro que cuidar.`);
  } else if (reencPct <= 50) {
    frases.push(`Con reencuentro de ${reencPct}%, el futuro compartido se acorta: la cooperación se hace más difícil y la defección pesa más.`);
  } else if (ruidoPct >= 8) {
    const comparacion = generoso.puntajePromedio >= ojo.puntajePromedio
      ? 'Generoso rinde más que ojo por ojo estricto, que se enreda en represalias.'
      : 'Ojo por ojo estricto aguanta mejor de lo esperado, aunque el ruido lo enrede en represalias.';
    frases.push(`Con ruido de ${ruidoPct}%, las acciones se leen mal. ${comparacion}`);
  } else if (params.memoria) {
    frases.push('Con memoria y reputación, quien tiene fama de defectar empieza en desventaja en cada nuevo encuentro.');
  } else {
    frases.push('Con horizonte largo y poco ruido, la reciprocidad se sostiene; sin memoria, cada encuentro empieza de cero.');
  }
  frases.push(`Cooperación observada: ${filas.map((f) => `${f.corto} ${pct(f.cooperacion * 100, 0)}`).join(' · ')}.`);
  if (etiqueta) frases.push(`La línea de puntos del gráfico marca el puntaje de «siempre defecta». Modelo ilustrativo, no predicción.`);
  return frases.join(' ');
}

/* ---------- Interfaz ---------- */
function iniciar() {
  const raiz = qs('[data-sim="torneo"]');
  if (!raiz) return;
  const controles = {
    rondas: qs('#torneo-rondas'),
    ruido: qs('#torneo-ruido'),
    reencuentro: qs('#torneo-reencuentro'),
    poblacion: qs('#torneo-poblacion'),
    memoria: qs('#torneo-memoria')
  };
  const salidas = {
    rondas: qs('#torneo-rondas-valor'),
    ruido: qs('#torneo-ruido-valor'),
    reencuentro: qs('#torneo-reencuentro-valor'),
    poblacion: qs('#torneo-poblacion-valor')
  };
  const estado = qs('[data-torneo-estado]');
  const grafico = qs('#torneo-grafico');
  const resultadoEl = qs('[data-torneo-resultado]');
  const cuerpoTabla = qs('[data-torneo-cuerpo]');
  const caption = qs('[data-torneo-caption]');
  const chips = qsa('[data-escenario]', raiz);
  const botonCorrer = qs('[data-torneo-correr]', raiz);
  const botonReiniciar = qs('[data-torneo-reiniciar]', raiz);
  const botonCsv = qs('[data-torneo-csv]');
  let escenario = 'larga';
  let ultimo = null;

  const leer = () => ({
    rondas: Number(controles.rondas.value),
    ruido: Number(controles.ruido.value),
    reencuentro: Number(controles.reencuentro.value),
    poblacion: Number(controles.poblacion.value),
    memoria: controles.memoria.checked,
    etiqueta: escenario === 'personalizado' ? 'Personalizado' : ESCENARIOS[escenario]?.etiqueta || 'Personalizado'
  });

  const pintarSalidas = () => {
    salidas.rondas.textContent = controles.rondas.value;
    salidas.ruido.textContent = `${controles.ruido.value}%`;
    salidas.reencuentro.textContent = `${controles.reencuentro.value}%`;
    salidas.poblacion.textContent = controles.poblacion.value;
  };

  const marcarChip = (id) => {
    chips.forEach((c) => {
      const activo = c.dataset.escenario === id;
      c.setAttribute('aria-pressed', activo ? 'true' : 'false');
      c.classList.toggle('chip--activo', activo);
    });
  };

  const dibujarGrafico = (filas) => {
    if (!grafico) return;
    const maxValor = Math.max(...filas.map((f) => f.puntajePromedio), 1);
    const techo = Math.ceil(maxValor / 5) * 5;
    const top = [...filas].sort((a, b) => b.puntajePromedio - a.puntajePromedio)[0];
    const defecta = filas.find((f) => f.id === 'defecta');
    const W = 640, H = 330, izq = 58, der = 16, arriba = 42, abajo = 66;
    const ancho = W - izq - der, alto = H - arriba - abajo, base = arriba + alto;
    const partes = [];
    partes.push(el('title', { text: 'Puntaje promedio por partida según estrategia' }));
    partes.push(el('desc', {
      text: `Barras con el puntaje promedio por partida de cada estrategia. ${filas.map((f) => `${f.nombre}: ${fmt(f.puntajePromedio, 2)}`).join('; ')}.`
    }));
    for (let g = 0; g <= 4; g += 1) {
      const v = (techo * g) / 4;
      const y = base - (alto * g) / 4;
      partes.push(el('line', { x1: izq, y1: y, x2: W - der, y2: y, class: 'torneo-reja' }));
      partes.push(el('text', { x: izq - 8, y: y + 4, 'text-anchor': 'end', class: 'torneo-eje', text: fmt(v, v < 10 && v % 1 !== 0 ? 1 : 0) }));
    }
    partes.push(el('line', { x1: izq, y1: base, x2: W - der, y2: base, class: 'torneo-eje-linea' }));
    if (defecta) {
      const yRef = base - (alto * defecta.puntajePromedio) / techo;
      partes.push(el('line', { x1: izq, y1: yRef, x2: W - der, y2: yRef, class: 'torneo-referencia' }));
      partes.push(el('rect', { x: izq + 4, y: yRef - 19, width: 128, height: 17, class: 'torneo-ref-fondo' }));
      partes.push(el('text', { x: izq + 8, y: yRef - 6, class: 'torneo-ref-texto', text: `Defecta ${fmt(defecta.puntajePromedio, 1)}` }));
    }
    const paso = ancho / filas.length;
    const anchoBarra = Math.min(74, paso * 0.6);
    filas.forEach((f, i) => {
      const cx = izq + paso * (i + 0.5);
      const h = Math.max(1, (alto * f.puntajePromedio) / techo);
      const y = base - h;
      const esTop = top && f.id === top.id;
      partes.push(el('rect', {
        x: (cx - anchoBarra / 2).toFixed(1), y: y.toFixed(1), width: anchoBarra.toFixed(1), height: h.toFixed(1),
        class: `torneo-barra${esTop ? ' torneo-barra--top' : ''}`
      }));
      partes.push(el('text', { x: cx.toFixed(1), y: (y - 8).toFixed(1), 'text-anchor': 'middle', class: 'torneo-valor', text: fmt(f.puntajePromedio, 1) }));
      partes.push(el('text', { x: cx.toFixed(1), y: base + 22, 'text-anchor': 'middle', class: 'torneo-categoria', text: f.corto }));
      partes.push(el('text', { x: cx.toFixed(1), y: base + 40, 'text-anchor': 'middle', class: 'torneo-subcategoria', text: `coop. ${pct(f.cooperacion * 100, 0)}` }));
    });
    grafico.replaceChildren(...partes);
  };

  const pintarResultado = (res) => {
    const { filas, params } = res;
    if (grafico) dibujarGrafico(filas);
    if (caption) caption.textContent = `Resultados del torneo · ${escenario === 'personalizado' ? 'personalizado' : ESCENARIOS[escenario].etiqueta} · ${params.poblacion} agentes · ${params.rondas} rondas por pareja · ruido ${Math.round(params.ruido * 100)}% · reencuentro ${Math.round(params.reencuentro * 100)}% · semilla ${params.semilla}`;
    if (cuerpoTabla) {
      cuerpoTabla.replaceChildren(...filas.map((f) => el('tr', {},
        el('th', { scope: 'row', text: f.nombre }),
        el('td', { class: 'celda--der', text: String(f.partidas) }),
        el('td', { class: 'celda--der', text: fmt(f.rondas, 0) }),
        el('td', { class: 'celda--der', text: fmt(f.puntajeTotal, 0) }),
        el('td', { class: 'celda--der', text: `<strong>${fmt(f.puntajePromedio, 2)}</strong>`.replace(/<[^>]+>/g, '') }),
        el('td', { class: 'celda--der', text: pct(f.cooperacion * 100, 1) })
      )));
    }
    if (resultadoEl) {
      const texto = interpretarTorneo(res, escenario);
      const top = [...filas].sort((a, b) => b.puntajePromedio - a.puntajePromedio)[0];
      resultadoEl.replaceChildren(
        el('p', { class: 'sim-lectura-principal', text: top.id === 'defecta'
          ? 'Con estas reglas, la defección paga más que cooperar.'
          : 'La reciprocidad se sostiene mejor que la defección.' }),
        el('p', { text: texto })
      );
    }
    if (estado) estado.textContent = `Torneo corrido: ${params.poblacion} agentes, ${params.rondas} rondas por pareja, ruido ${Math.round(params.ruido * 100)}%, reencuentro ${Math.round(params.reencuentro * 100)}%. Semilla ${params.semilla}.`;
  };

  const correr = () => {
    const cfg = leer();
    const res = simularTorneo({
      rondas: cfg.rondas,
      ruido: cfg.ruido / 100,
      reencuentro: cfg.reencuentro / 100,
      poblacion: cfg.poblacion,
      memoria: cfg.memoria
    });
    ultimo = { cfg, res };
    pintarResultado(res);
  };

  const aplicarEscenario = (id, { correrAhora = true } = {}) => {
    const esc = ESCENARIOS[id];
    if (!esc) return;
    escenario = id;
    controles.rondas.value = esc.rondas;
    controles.ruido.value = esc.ruido;
    controles.reencuentro.value = esc.reencuentro;
    controles.memoria.checked = esc.memoria;
    if (id === 'larga' && correrAhora === 'reset') controles.poblacion.value = 40;
    marcarChip(id);
    pintarSalidas();
    if (correrAhora) correr();
  };

  chips.forEach((chip) => chip.addEventListener('click', () => aplicarEscenario(chip.dataset.escenario)));

  Object.values(controles).forEach((control) => {
    control.addEventListener('input', () => {
      if (control.type === 'range') pintarSalidas();
    });
    control.addEventListener('change', () => {
      pintarSalidas();
      escenario = 'personalizado';
      marcarChip('');
      correr();
    });
  });

  if (botonCorrer) botonCorrer.addEventListener('click', correr);
  if (botonReiniciar) botonReiniciar.addEventListener('click', () => aplicarEscenario('larga', { correrAhora: 'reset' }));

  if (botonCsv) botonCsv.addEventListener('click', () => {
    if (!ultimo) correr();
    const { cfg, res } = ultimo;
    const filas = [
      ['escenario', 'rondas', 'ruido_pct', 'reencuentro_pct', 'poblacion', 'memoria', 'estrategia', 'partidas', 'rondas_jugadas', 'puntaje_total', 'puntaje_por_partida', 'cooperacion_pct', 'seed']
    ];
    res.filas.forEach((f) => {
      filas.push([
        escenario, cfg.rondas, cfg.ruido, cfg.reencuentro, cfg.poblacion, cfg.memoria ? 'si' : 'no',
        f.id, f.partidas, f.rondas, csvNum(f.puntajeTotal, 2), csvNum(f.puntajePromedio, 4), csvNum(f.cooperacion * 100, 2), res.params.semilla
      ]);
    });
    descargarCSV('isotropia-torneo.csv', filas);
    anunciar(estado, 'CSV del torneo descargado. Se generó en tu navegador; no se envió a ningún servidor.');
  });

  pintarSalidas();
  aplicarEscenario('larga');
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar);
  else iniciar();
}
