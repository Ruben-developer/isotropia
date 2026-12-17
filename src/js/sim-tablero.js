import { qs, el, fmt, anunciar } from './util.js';

const NOMBRES = [
  'Cosecha y logística',
  'Rechazo comercial',
  'Comercio y servicios',
  'Hogares'
];

export function calcularCadena(p1, p2, p3, p4) {
  const porcentajes = [p1, p2, p3, p4];
  let restante = 100;
  const etapas = porcentajes.map((pct, i) => {
    const perdida = restante * (pct / 100);
    restante -= perdida;
    return { nombre: NOMBRES[i], pct, perdida, restante, acumulada: 100 - restante };
  });
  return { etapas, consumo: restante, perdidaTotal: 100 - restante };
}

function definirPatrones() {
  const defs = el('defs');
  const pat = (id, w, contenido) => el('pattern', { id, width: w, height: w, patternUnits: 'userSpaceOnUse' }, ...contenido);
  defs.append(
    pat('flujo-pat-0', 7, [el('rect', { width: 7, height: 7, class: 'flujo-pat-fondo' }), el('path', { d: 'M0 7L7 0M-1 1L1 -1M6 8L8 6', class: 'flujo-pat-linea flujo-pat-linea--0' })]),
    pat('flujo-pat-1', 8, [el('rect', { width: 8, height: 8, class: 'flujo-pat-fondo' }), el('path', { d: 'M0 0L8 8M0 8L8 0', class: 'flujo-pat-linea flujo-pat-linea--1' })]),
    pat('flujo-pat-2', 9, [el('rect', { width: 9, height: 9, class: 'flujo-pat-fondo' }), el('circle', { cx: 4.5, cy: 4.5, r: 1.6, class: 'flujo-pat-punto' })]),
    pat('flujo-pat-3', 10, [el('rect', { width: 10, height: 10, class: 'flujo-pat-fondo' }), el('path', { d: 'M0 5H10', class: 'flujo-pat-linea flujo-pat-linea--3' })])
  );
  return defs;
}

function dibujarFlujo(svg, cadena) {
  if (!svg) return;
  const X0 = 40, ANCHO = 620, ESCALA = ANCHO / 100, Y = 92, ALTO = 62;
  const partes = [];
  partes.push(el('title', { text: 'Del campo al basurero: cadena ilustrativa de 100 unidades' }));
  partes.push(el('desc', {
    text: `Cien unidades cosechadas. ${cadena.etapas.map((e) => `${e.nombre}: ${e.pct}% de lo que queda, ${fmt(e.perdida, 1)} unidades perdidas`).join('; ')}. Llegan ${fmt(cadena.consumo, 1)} unidades al consumo.`
  }));
  partes.push(definirPatrones());
  partes.push(el('text', { x: X0, y: 70, class: 'flujo-titulo', text: '100 unidades cosechadas' }));
  partes.push(el('text', { x: X0 + ANCHO, y: 70, 'text-anchor': 'end', class: 'flujo-titulo flujo-titulo--senal', text: `Consumo final: ${fmt(cadena.consumo, 1)} u` }));
  let x = X0;
  const separadores = [];
  cadena.etapas.forEach((etapa, i) => {
    const ancho = etapa.perdida * ESCALA;
    if (ancho > 0.4) {
      partes.push(el('rect', { x: x.toFixed(2), y: Y, width: Math.max(0.5, ancho - 1).toFixed(2), height: ALTO, fill: `url(#flujo-pat-${i})`, class: 'flujo-segmento' }));
      if (ancho >= 26) {
        partes.push(el('text', { x: (x + ancho / 2).toFixed(1), y: Y + ALTO + 20, 'text-anchor': 'middle', class: 'flujo-etapa-pct', text: `${etapa.pct}%` }));
      }
      if (ancho >= 34) {
        partes.push(el('text', { x: (x + ancho / 2).toFixed(1), y: Y + ALTO + 36, 'text-anchor': 'middle', class: 'flujo-etapa-u', text: `−${fmt(etapa.perdida, 1)} u` }));
      }
    }
    x += ancho;
    separadores.push([x, i]);
  });
  const anchoConsumo = cadena.consumo * ESCALA;
  partes.push(el('rect', { x: x.toFixed(2), y: Y, width: Math.max(0.5, anchoConsumo - 1).toFixed(2), height: ALTO, class: 'flujo-consumo' }));
  if (anchoConsumo >= 80) {
    partes.push(el('text', { x: (x + anchoConsumo / 2).toFixed(1), y: Y + ALTO / 2 + 5, 'text-anchor': 'middle', class: 'flujo-consumo-texto', text: fmt(cadena.consumo, 1) }));
    partes.push(el('text', { x: (x + anchoConsumo / 2).toFixed(1), y: Y + ALTO + 20, 'text-anchor': 'middle', class: 'flujo-etapa-pct', text: 'consumo' }));
    partes.push(el('text', { x: (x + anchoConsumo / 2).toFixed(1), y: Y + ALTO + 36, 'text-anchor': 'middle', class: 'flujo-etapa-u', text: `${fmt(cadena.perdidaTotal, 1)} % perdido` }));
  }
  separadores.forEach(([sx], i) => {
    if (i < separadores.length - 1) partes.push(el('line', { x1: sx.toFixed(2), y1: Y, x2: sx.toFixed(2), y2: Y + ALTO, class: 'flujo-separador' }));
  });
  // eje
  const yEje = 212;
  partes.push(el('line', { x1: X0, y1: yEje, x2: X0 + ANCHO, y2: yEje, class: 'flujo-eje' }));
  for (let u = 0; u <= 100; u += 10) {
    const tx = X0 + u * ESCALA;
    partes.push(el('line', { x1: tx, y1: yEje, x2: tx, y2: yEje + 5, class: 'flujo-tick' }));
    if (u % 25 === 0) partes.push(el('text', { x: tx, y: yEje + 20, 'text-anchor': 'middle', class: 'flujo-eje-texto', text: String(u) }));
  }
  // leyenda
  const leyenda = [
    ...cadena.etapas.map((e, i) => ({ relleno: `url(#flujo-pat-${i})`, clase: 'flujo-muestra', texto: `${e.nombre.split(' ')[0]} −${fmt(e.perdida, 1)} u` })),
    { relleno: '', clase: 'flujo-muestra flujo-consumo', texto: `Consumo ${fmt(cadena.consumo, 1)} u` }
  ];
  const paso = ANCHO / leyenda.length;
  leyenda.forEach((item, i) => {
    const lx = X0 + paso * i;
    const muestra = item.relleno
      ? el('rect', { x: lx, y: 246, width: 14, height: 14, fill: item.relleno, class: 'flujo-muestra-rect' })
      : el('rect', { x: lx, y: 246, width: 14, height: 14, class: 'flujo-muestra flujo-consumo' });
    partes.push(muestra);
    partes.push(el('text', { x: lx + 20, y: 257, class: 'flujo-leyenda-texto', text: item.texto }));
  });
  svg.replaceChildren(...partes);
}

function pintarTabla(cuerpo, cadena) {
  if (!cuerpo) return;
  const filas = cadena.etapas.map((e) => el('tr', {},
    el('td', { 'data-label': 'Etapa', text: e.nombre }),
    el('td', { 'data-label': 'Palanca', class: 'celda--der', text: `${e.pct}%` }),
    el('td', { 'data-label': 'Pérdida (u)', class: 'celda--der', text: fmt(e.perdida, 1) }),
    el('td', { 'data-label': 'Consumo restante (u)', class: 'celda--der', text: fmt(e.restante, 1) })
  ));
  filas.push(el('tr', { class: 'fila-total' },
    el('td', { 'data-label': 'Etapa', text: 'Consumo final' }),
    el('td', { 'data-label': 'Palanca', class: 'celda--der', text: '—' }),
    el('td', { 'data-label': 'Pérdida total', class: 'celda--der', text: fmt(cadena.perdidaTotal, 1) }),
    el('td', { 'data-label': 'Consumo restante (u)', class: 'celda--der', text: fmt(cadena.consumo, 1) })
  ));
  cuerpo.replaceChildren(...filas);
}

function pintarResultado(contenedor, cadena) {
  if (!contenedor) return;
  const mayor = cadena.etapas.reduce((a, b) => (b.perdida > a.perdida ? b : a), cadena.etapas[0]);
  contenedor.replaceChildren(
    el('div', { class: 'tablero-resultado-grid' },
      el('p', { class: 'tablero-cifra' },
        el('span', { class: 'tablero-cifra-etiqueta', text: 'Consumo final' }),
        el('strong', { text: fmt(cadena.consumo, 1) }),
        el('span', { class: 'tablero-cifra-unidad', text: 'de 100 unidades' })
      ),
      el('p', { class: 'tablero-cifra tablero-cifra--senal' },
        el('span', { class: 'tablero-cifra-etiqueta', text: 'Pérdida acumulada' }),
        el('strong', { text: `${fmt(cadena.perdidaTotal, 1)}%` }),
        el('span', { class: 'tablero-cifra-unidad', text: `${fmt(cadena.perdidaTotal, 1)} unidades` })
      )
    ),
    el('p', { class: 'tablero-lectura' },
      `De cada 100 unidades cosechadas llegan ${fmt(cadena.consumo, 1)} al consumo. La mayor pérdida absoluta ocurre en «${mayor.nombre.toLowerCase()}» (${fmt(mayor.perdida, 1)} u). Cada palanca se aplica sobre lo que queda: una pérdida temprana arrastra menos unidades que una tardía.`
    )
  );
}

function iniciar() {
  const raiz = qs('[data-sim="tablero"]');
  if (!raiz) return;
  const sliders = [
    { input: qs('#tablero-cosecha'), salida: qs('#tablero-cosecha-valor') },
    { input: qs('#tablero-rechazo'), salida: qs('#tablero-rechazo-valor') },
    { input: qs('#tablero-servicios'), salida: qs('#tablero-servicios-valor') },
    { input: qs('#tablero-hogares'), salida: qs('#tablero-hogares-valor') }
  ];
  const botonReset = qs('[data-tablero-reset]', raiz);
  const estado = qs('[data-tablero-estado]');
  const svg = qs('#tablero-flujo');
  const resultado = qs('[data-tablero-resultado]');
  const cuerpoTabla = qs('[data-tablero-cuerpo]');

  const actualizar = () => {
    const valores = sliders.map(({ input, salida }) => {
      const v = Number(input.value);
      if (salida) salida.textContent = `${v}%`;
      return v;
    });
    const cadena = calcularCadena(...valores);
    dibujarFlujo(svg, cadena);
    pintarTabla(cuerpoTabla, cadena);
    pintarResultado(resultado, cadena);
    if (estado) anunciar(estado, `Cadena recalculada: consumo final ${fmt(cadena.consumo, 1)} u; pérdida acumulada ${fmt(cadena.perdidaTotal, 1)}%.`);
  };

  sliders.forEach(({ input }) => {
    if (input) input.addEventListener('input', actualizar);
  });
  if (botonReset) botonReset.addEventListener('click', () => {
    [14, 5, 7, 12].forEach((v, i) => { if (sliders[i].input) sliders[i].input.value = v; });
    actualizar();
    anunciar(estado, 'Palancas restablecidas a los valores medios: 14%, 5%, 7% y 12%.');
  });
  actualizar();
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar);
  else iniciar();
}
