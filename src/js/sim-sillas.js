import { qs, qsa, el, fmt, pct, prefiereMovimientoReducido, anunciar } from './util.js';

export const PASOS = [
  { titulo: 'La fábrica', detalle: 'Un nodo envía datos: insumos, producción, ausentismo. Si quienes trabajan participan en definir qué se mide, el dato es más confiable.' },
  { titulo: 'El teletipo', detalle: 'La información se codifica y viaja. Puede llegar tarde, incompleta o con ruido. Es el cuello de botella físico del modelo.' },
  { titulo: 'El mainframe', detalle: 'Un modelo estadístico compara lo observado con rangos esperados y detecta una desviación. No «piensa»: filtra señal y ruido.' },
  { titulo: 'La alerta', detalle: 'Si el problema no se resuelve en un nivel, sube: empresa, rama, sector, total. Cada salto agrega demora y pierde contexto local.' },
  { titulo: 'La sala', detalle: 'Siete sillas, pantallas y botones. Quienes deciden reciben una versión resumida del problema; la pregunta es quién interpreta y quién responde.' },
  { titulo: 'La respuesta', detalle: 'La decisión vuelve a la fábrica. Puede llegar después de que el problema cambió. Coordinar sin centro omnisciente es posible; sin responsabilidad, no.' }
];

const ESCALONES = { empresa: 0, rama: 1, sector: 2, total: 3 };
const PARTICIPACION = { baja: 0.2, media: 0.6, alta: 0.9 };
const FACTOR_ALERTAS = { baja: 1.25, media: 1, alta: 0.8 };
const CAPACIDAD = 3; // alertas por día, supuesto ilustrativo
const VENTANA_UTIL = 5; // días antes de que el problema cambie de estado
const DIA_POR_ESCALON = 2;
const DIAS_ESPERA_POR_EXCESO = 3;

/** Modelo conceptual determinista de la sala de las siete sillas. */
export function modeloSillas({ demora = 5, fabricas = 20, nivel = 'sector', participacion = 'media', ruido = 10 } = {}) {
  const escalones = ESCALONES[nivel] ?? 2;
  const p = PARTICIPACION[participacion] ?? 0.6;
  const factor = FACTOR_ALERTAS[participacion] ?? 1;
  const demoraDatos = demora;
  const demoraEscalamiento = escalones * DIA_POR_ESCALON;
  const alertasPorDia = fabricas * 0.15 * (1 + (ruido / 100) * 0.8) * factor;
  const cola = Math.max(0, (alertasPorDia - CAPACIDAD) / CAPACIDAD) * DIAS_ESPERA_POR_EXCESO;
  const tiempoSala = demoraDatos + demoraEscalamiento + cola;
  const tarde = tiempoSala > VENTANA_UTIL ? Math.min(1, (tiempoSala - VENTANA_UTIL) / tiempoSala) : 0;
  const exactitud = (0.5 + 0.4 * p) * (1 - ruido / 200);
  const decisiones = Math.round(Math.min(alertasPorDia, CAPACIDAD) * 30 * (0.55 + 0.45 * exactitud));
  return {
    demoraDatos, escalones, demoraEscalamiento, alertasPorDia, cola, tiempoSala,
    ventanaUtil: VENTANA_UTIL, tarde, exactitud, decisiones, fabricas, capacidad: CAPACIDAD
  };
}

function textoLectura(m) {
  const base = m.tiempoSala <= m.ventanaUtil
    ? `Con esta configuración, la alerta llega a la sala en ${fmt(m.tiempoSala, 1)} días: dentro de la ventana útil de ${m.ventanaUtil} días.`
    : `Con esta demora y esta cantidad de nodos, la sala recibe información de ${fmt(m.tiempoSala, 1)} días: el problema probablemente ya cambió.`;
  const partes = [base];
  if (m.escalones > 0) partes.push(`Cada escalón de agregación agrega ${DIA_POR_ESCALON} días; este nivel suma ${m.demoraEscalamiento}.`);
  if (m.cola > 0.05) partes.push(`La cola de espera suma ${fmt(m.cola, 1)} días porque llegan más alertas de las que la sala puede atender (capacidad ilustrativa: ${m.capacidad} por día).`);
  partes.push(`La participación de quienes producen mejora la exactitud estimada del dato (${pct(m.exactitud * 100, 0)}), pero no elimina la demora.`);
  return partes.join(' ');
}

function pintarDetalle(nodo, html) {
  if (nodo) nodo.replaceChildren(...html);
}

function iniciar() {
  const raiz = qs('[data-sim="sillas"]');
  if (!raiz) return;
  const controles = {
    demora: qs('#sillas-demora'),
    fabricas: qs('#sillas-fabricas'),
    nivel: qs('#sillas-nivel'),
    participacion: qs('#sillas-participacion'),
    ruido: qs('#sillas-ruido')
  };
  const salidas = {
    demora: qs('#sillas-demora-valor'),
    fabricas: qs('#sillas-fabricas-valor'),
    ruido: qs('#sillas-ruido-valor')
  };
  const estado = qs('[data-sillas-estado]');
  const detalle = qs('[data-sillas-detalle]');
  const resultado = qs('[data-sillas-resultado]');
  const cuerpoTabla = qs('[data-sillas-cuerpo]');
  const svg = qs('#sillas-flujo');
  const etapasSvg = qsa('.etapa-sillas', raiz);
  const botonesPaso = qsa('.paso-btn', raiz);
  const botonRecorrer = qs('[data-sillas-recorrer]', raiz);
  const botonReiniciar = qs('[data-sillas-reiniciar]', raiz);
  let recorrido = null;
  let pasoActual = 0;
  let ultimoModelo = null;

  const leer = () => ({
    demora: Number(controles.demora.value),
    fabricas: Number(controles.fabricas.value),
    nivel: controles.nivel.value,
    participacion: controles.participacion.value,
    ruido: Number(controles.ruido.value)
  });

  const pintarSalidas = () => {
    salidas.demora.textContent = `${controles.demora.value} ${Number(controles.demora.value) === 1 ? 'día' : 'días'}`;
    salidas.fabricas.textContent = controles.fabricas.value;
    salidas.ruido.textContent = `${controles.ruido.value}%`;
  };

  const marcarPaso = (idx, { visitado = false } = {}) => {
    pasoActual = idx;
    botonesPaso.forEach((b, i) => {
      const activo = i === idx;
      b.classList.toggle('activo', activo);
      if (activo) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current');
      if (visitado && i < idx) b.classList.add('visitado');
    });
    etapasSvg.forEach((g, i) => {
      g.classList.toggle('activa', i === idx);
      if (visitado && i <= idx) g.classList.add('visitada');
    });
  };

  const detallePaso = (idx) => {
    const p = PASOS[idx];
    return [
      el('p', { class: 'etiqueta etiqueta--senal', text: `Paso 0${idx + 1} · ${p.titulo}` }),
      el('p', { text: p.detalle })
    ];
  };

  const detenerRecorrido = () => {
    if (recorrido) { clearTimeout(recorrido); recorrido = null; }
    if (botonRecorrer) {
      botonRecorrer.disabled = false;
      botonRecorrer.textContent = 'Recorrer la alerta';
    }
  };

  const pintarKpis = (m) => {
    if (!resultado) return;
    const tarjetas = [
      { etiqueta: 'Tiempo hasta la sala', valor: fmt(m.tiempoSala, 1), unidad: 'días', clase: m.tiempoSala > m.ventanaUtil ? ' sillas-kpi--alerta' : '' },
      { etiqueta: 'Alertas que llegan tarde', valor: pct(m.tarde * 100, 0), unidad: `después de ${m.ventanaUtil} días`, clase: m.tarde > 0.3 ? ' sillas-kpi--alerta' : '' },
      { etiqueta: 'Decisiones que vuelven', valor: fmt(m.decisiones, 0), unidad: 'en 30 días (modelo)' },
      { etiqueta: 'Exactitud del dato', valor: pct(m.exactitud * 100, 0), unidad: 'según participación y ruido' }
    ];
    resultado.replaceChildren(...tarjetas.map((t) => el('div', { class: `sillas-kpi${t.clase || ''}` },
      el('span', { class: 'sillas-kpi-etiqueta', text: t.etiqueta }),
      el('strong', { class: 'sillas-kpi-valor', text: t.valor }),
      el('span', { class: 'sillas-kpi-unidad', text: t.unidad })
    )));
  };

  const pintarTabla = (m, cfg) => {
    if (!cuerpoTabla) return;
    const filas = [
      ['Fábricas conectadas', fmt(cfg.fabricas, 0)],
      ['Nivel de alerta', cfg.nivel],
      ['Participación en indicadores', cfg.participacion],
      ['Ruido declarado', `${cfg.ruido}%`],
      ['Demora de los datos', `${fmt(m.demoraDatos, 1)} días`],
      ['Escalones de agregación', `${m.escalones} (${fmt(m.demoraEscalamiento, 1)} días)`],
      ['Alertas por día (modelo)', fmt(m.alertasPorDia, 2)],
      ['Capacidad de la sala (supuesto)', `${m.capacidad} por día`],
      ['Cola de espera', `${fmt(m.cola, 1)} días`],
      ['Tiempo hasta que la alerta llega a la sala', `${fmt(m.tiempoSala, 1)} días`],
      ['Ventana útil antes de que el problema cambie', `${m.ventanaUtil} días`],
      ['Alertas que llegan tarde', pct(m.tarde * 100, 1)],
      ['Exactitud estimada del dato', pct(m.exactitud * 100, 1)],
      ['Decisiones que vuelven a la fábrica (30 días)', fmt(m.decisiones, 0)]
    ];
    cuerpoTabla.replaceChildren(...filas.map(([k, v]) => el('tr', {},
      el('th', { scope: 'row', text: k }),
      el('td', { class: 'celda--der', text: v })
    )));
  };

  const actualizar = ({ conservarPaso = false } = {}) => {
    pintarSalidas();
    const cfg = leer();
    const m = modeloSillas(cfg);
    ultimoModelo = m;
    pintarKpis(m);
    pintarTabla(m, cfg);
    if (!conservarPaso) {
      detenerRecorrido();
      marcarPaso(0);
      pintarDetalle(detalle, [
        el('p', { class: 'etiqueta etiqueta--senal', text: 'Lectura del modelo' }),
        el('p', { text: textoLectura(m) })
      ]);
    }
    if (estado) anunciar(estado, `Modelo conceptual: la alerta llega en ${fmt(m.tiempoSala, 1)} días; ${pct(m.tarde * 100, 0)} de las alertas llegan tarde.`);
    return m;
  };

  Object.values(controles).forEach((control) => {
    control.addEventListener('input', () => {
      if (control.type === 'range') pintarSalidas();
    });
    control.addEventListener('change', () => actualizar());
  });

  botonesPaso.forEach((b) => b.addEventListener('click', () => {
    detenerRecorrido();
    const idx = Number(b.dataset.paso);
    marcarPaso(idx, { visitado: true });
    pintarDetalle(detalle, detallePaso(idx));
    if (estado) anunciar(estado, `Paso 0${idx + 1} de 6: ${PASOS[idx].titulo}.`);
  }));

  if (botonRecorrer) botonRecorrer.addEventListener('click', () => {
    if (recorrido) { detenerRecorrido(); marcarPaso(pasoActual, { visitado: true }); return; }
    if (prefiereMovimientoReducido()) {
      const idx = PASOS.length - 1;
      marcarPaso(idx, { visitado: true });
      pintarDetalle(detalle, detallePaso(idx));
      if (estado) anunciar(estado, 'Recorrido mostrado sin animación (preferencia de movimiento reducido).');
      return;
    }
    detenerRecorrido();
    if (botonRecorrer) { botonRecorrer.disabled = true; botonRecorrer.textContent = 'Recorriendo…'; }
    let idx = 0;
    const avanzar = () => {
      marcarPaso(idx, { visitado: true });
      pintarDetalle(detalle, detallePaso(idx));
      if (estado) anunciar(estado, `Paso 0${idx + 1} de 6: ${PASOS[idx].titulo}.`);
      idx += 1;
      if (idx < PASOS.length) {
        recorrido = setTimeout(avanzar, 1000);
      } else {
        recorrido = null;
        if (botonRecorrer) { botonRecorrer.disabled = false; botonRecorrer.textContent = 'Recorrer la alerta'; }
      }
    };
    avanzar();
  });

  if (botonReiniciar) botonReiniciar.addEventListener('click', () => {
    controles.demora.value = 5;
    controles.fabricas.value = 20;
    controles.nivel.value = 'sector';
    controles.participacion.value = 'media';
    controles.ruido.value = 10;
    actualizar();
    if (estado) anunciar(estado, 'Controles restablecidos a la configuración inicial.');
  });

  if (svg) {
    // El SVG es estático; solo se alternan clases para resaltar la etapa activa.
    svg.setAttribute('aria-label', 'Recorrido de una alerta en seis etapas, desde la fábrica hasta la respuesta en la sala de las siete sillas.');
  }
  actualizar();
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar);
  else iniciar();
}
