import { qs, qsa, el, descargarCSV, descargarTexto, descargar, anunciar, prefiereMovimientoReducido } from './util.js';

const CUADRANTES = [
  { id: 'F', nombre: 'Fortalezas' },
  { id: 'D', nombre: 'Debilidades' },
  { id: 'O', nombre: 'Oportunidades' },
  { id: 'A', nombre: 'Amenazas' }
];
const TOWS = ['FO', 'FA', 'DO', 'DA'];
const MAX_PRIORIZADOS = 3;

const EJEMPLO = {
  meta: {
    org: 'Cooperativa de reciclaje «La Chispa» (ficticia)',
    objetivo: 'Decidir si abrir un segundo punto de acopio.',
    participantes: '',
    facilitador: ''
  },
  foda: {
    F: [
      { texto: 'Experiencia de tres años', tipo: 'dato', prioridad: true },
      { texto: 'Red de 40 hogares', tipo: 'dato', prioridad: false },
      { texto: 'Acuerdo con la municipalidad', tipo: 'dato', prioridad: false },
      { texto: 'Equipo estable', tipo: 'dato', prioridad: false }
    ],
    D: [
      { texto: 'Falta de bodega', tipo: 'dato', prioridad: true },
      { texto: 'Una sola camioneta', tipo: 'dato', prioridad: false },
      { texto: 'Comunicación interna informal', tipo: 'percepcion', prioridad: false },
      { texto: 'Dependencia de una persona para las planillas', tipo: 'dato', prioridad: false }
    ],
    O: [
      { texto: 'Nueva ordenanza de reciclaje', tipo: 'dato', prioridad: true },
      { texto: 'Demanda de talleres escolares', tipo: 'percepcion', prioridad: false },
      { texto: 'Posible fondo vecinal', tipo: 'percepcion', prioridad: false }
    ],
    A: [
      { texto: 'Aumento del precio del combustible', tipo: 'dato', prioridad: false },
      { texto: 'Competencia de una empresa privada', tipo: 'dato', prioridad: false },
      { texto: 'Riesgo de que el municipio cambie de autoridad', tipo: 'percepcion', prioridad: true }
    ]
  },
  tows: {
    FO: 'Ofrecer talleres escolares pagados para financiar el segundo punto.',
    FA: 'Diversificar proveedores y acordar precios con la municipalidad antes de invertir.',
    DO: 'Documentar las planillas y formar a dos personas para que no dependa de una.',
    DA: 'Postergar la apertura hasta tener bodega y un colchón de tres meses.'
  },
  plan: {
    objetivo: 'Abrir un segundo punto de acopio en el segundo semestre.',
    prioridad1: 'Bodega',
    responsable1: '',
    fecha1: '',
    accion1: 'Conseguir un espacio cedido y acondicionarlo antes de abrir.',
    exito1: 'Bodega habilitada y en uso.',
    prioridad2: 'Formación',
    responsable2: '',
    fecha2: '',
    accion2: 'Documentar las planillas y capacitar a dos personas.',
    exito2: 'Dos personas pueden cerrar el mes sin ayuda.',
    prioridad3: 'Convenio municipal',
    responsable3: '',
    fecha3: '',
    accion3: 'Renovar el acuerdo de acopio por escrito.',
    exito3: 'Convenio firmado.',
    riesgo: 'Que el municipio cambie de autoridad y retire el apoyo.',
    respuesta: 'Antes de invertir, conseguir un acuerdo firmado y diversificar los puntos de acopio.',
    revision: '2027-03-16'
  }
};

let secuencia = 0;
const nuevoId = () => { secuencia += 1; return `item-${secuencia}`; };

function estadoVacio() {
  return {
    meta: { org: '', objetivo: '', participantes: '', facilitador: '' },
    foda: { F: [], D: [], O: [], A: [] },
    tows: { FO: '', FA: '', DO: '', DA: '' },
    plan: {
      objetivo: '',
      prioridad1: '', responsable1: '', fecha1: '', accion1: '', exito1: '',
      prioridad2: '', responsable2: '', fecha2: '', accion2: '', exito2: '',
      prioridad3: '', responsable3: '', fecha3: '', accion3: '', exito3: '',
      riesgo: '', respuesta: '', revision: ''
    }
  };
}

function clonarEjemplo() {
  return {
    meta: { ...EJEMPLO.meta },
    foda: Object.fromEntries(CUADRANTES.map((c) => [c.id, EJEMPLO.foda[c.id].map((it) => ({ id: nuevoId(), texto: it.texto, tipo: it.tipo, prioridad: it.prioridad }))])),
    tows: { ...EJEMPLO.tows },
    plan: { ...EJEMPLO.plan }
  };
}

function normalizarImportado(data) {
  if (!data || typeof data !== 'object' || Array.isArray(data)) throw new Error('El archivo no contiene un objeto JSON válido.');
  const base = estadoVacio();
  const salida = estadoVacio();
  const meta = data.meta && typeof data.meta === 'object' ? data.meta : {};
  for (const k of Object.keys(base.meta)) {
    if (meta[k] !== undefined && typeof meta[k] !== 'string') throw new Error(`El campo «${k}» debe ser texto.`);
    salida.meta[k] = (meta[k] || '').slice(0, 200);
  }
  const foda = data.foda && typeof data.foda === 'object' ? data.foda : {};
  for (const c of CUADRANTES) {
    const lista = foda[c.id];
    if (lista === undefined) continue;
    if (!Array.isArray(lista)) throw new Error(`El cuadrante ${c.id} debe ser una lista.`);
    salida.foda[c.id] = lista.slice(0, 200).map((it) => {
      if (!it || typeof it !== 'object' || typeof it.texto !== 'string' || !it.texto.trim()) {
        throw new Error(`Hay un ítem inválido en ${c.nombre}.`);
      }
      return {
        id: nuevoId(),
        texto: it.texto.trim().slice(0, 180),
        tipo: it.tipo === 'percepcion' ? 'percepcion' : 'dato',
        prioridad: Boolean(it.prioridad)
      };
    });
    while (salida.foda[c.id].filter((it) => it.prioridad).length > MAX_PRIORIZADOS) {
      const sobra = [...salida.foda[c.id]].reverse().find((it) => it.prioridad);
      if (sobra) sobra.prioridad = false; else break;
    }
  }
  const tows = data.tows && typeof data.tows === 'object' ? data.tows : {};
  for (const t of TOWS) {
    if (tows[t] !== undefined && typeof tows[t] !== 'string') throw new Error(`La estrategia ${t} debe ser texto.`);
    salida.tows[t] = (tows[t] || '').slice(0, 600);
  }
  const plan = data.plan && typeof data.plan === 'object' ? data.plan : {};
  for (const k of Object.keys(base.plan)) {
    if (plan[k] !== undefined && typeof plan[k] !== 'string') throw new Error(`El campo del plan «${k}» debe ser texto.`);
    salida.plan[k] = (plan[k] || '').slice(0, 600);
  }
  return salida;
}

function iniciar() {
  const raiz = qs('#foda');
  if (!raiz) return;
  let estado = clonarEjemplo();
  const estadoEl = qs('[data-foda-estado]', raiz);
  const impresion = qs('#foda-impresion');
  const controlesMeta = qsa('[data-foda-meta]', raiz);
  const controlesTows = qsa('[data-foda-tows]', raiz);
  const controlesPlan = qsa('[data-foda-plan]', raiz);

  const decir = (texto) => anunciar(estadoEl, texto);
  const nombreCuadrante = (id) => CUADRANTES.find((c) => c.id === id)?.nombre || id;

  const sincronizarFormularios = () => {
    controlesMeta.forEach((n) => { n.value = estado.meta[n.dataset.fodaMeta] || ''; });
    controlesTows.forEach((n) => { n.value = estado.tows[n.dataset.fodaTows] || ''; });
    controlesPlan.forEach((n) => { n.value = estado.plan[n.dataset.fodaPlan] || ''; });
  };

  const contar = (id) => {
    const items = estado.foda[id];
    const prio = items.filter((it) => it.prioridad).length;
    const cuenta = qs(`[data-foda-cuenta="${id}"]`, raiz);
    if (cuenta) cuenta.textContent = `${items.length} ${items.length === 1 ? 'ítem' : 'ítems'} · ${prio} priorizado${prio === 1 ? '' : 's'} (máx. ${MAX_PRIORIZADOS})`;
  };

  const pintarLista = (id) => {
    const ul = qs(`[data-foda-lista="${id}"]`, raiz);
    if (!ul) return;
    ul.replaceChildren(...estado.foda[id].map((item) => {
      const li = el('li', { class: `foda-item${item.prioridad ? ' foda-item--prioridad' : ''}`, dataset: { id: item.id } });

      const estrella = el('button', {
        type: 'button',
        class: 'foda-accion foda-accion--estrella',
        'aria-pressed': item.prioridad ? 'true' : 'false',
        'aria-label': item.prioridad ? `Quitar prioridad a: ${item.texto}` : `Priorizar (máx. ${MAX_PRIORIZADOS}): ${item.texto}`,
        title: item.prioridad ? 'Quitar prioridad' : 'Priorizar'
      }, item.prioridad ? '★' : '☆');

      const texto = el('span', { class: 'foda-item-texto', text: item.texto });

      const tipo = el('button', {
        type: 'button',
        class: `foda-tipo foda-tipo--${item.tipo}`,
        'aria-label': `Cambiar tipo de: ${item.texto}. Actual: ${item.tipo === 'dato' ? 'dato' : 'percepción'}`,
        title: 'Cambiar entre dato y percepción'
      }, item.tipo === 'dato' ? 'Dato' : 'Percepción');

      const mover = el('select', { class: 'foda-mover', 'aria-label': `Mover a otro cuadrante: ${item.texto}` },
        el('option', { value: '', text: 'Mover…' }),
        ...CUADRANTES.filter((c) => c.id !== id).map((c) => el('option', { value: c.id, text: c.nombre }))
      );

      const editar = el('button', { type: 'button', class: 'foda-accion', 'aria-label': `Editar: ${item.texto}`, title: 'Editar' }, 'Editar');
      const borrar = el('button', { type: 'button', class: 'foda-accion foda-accion--borrar', 'aria-label': `Eliminar: ${item.texto}`, title: 'Eliminar' }, 'Eliminar');

      estrella.addEventListener('click', () => {
        if (!item.prioridad && estado.foda[id].filter((it) => it.prioridad).length >= MAX_PRIORIZADOS) {
          decir(`Máximo ${MAX_PRIORIZADOS} priorizados en ${nombreCuadrante(id)}. Quita uno antes de priorizar otro.`);
          return;
        }
        item.prioridad = !item.prioridad;
        pintarLista(id);
        decir(item.prioridad ? `Priorizado: «${item.texto}».` : `Se quitó de prioridades: «${item.texto}».`);
      });

      tipo.addEventListener('click', () => {
        item.tipo = item.tipo === 'dato' ? 'percepcion' : 'dato';
        pintarLista(id);
        decir(`«${item.texto}» marcado como ${item.tipo === 'dato' ? 'dato' : 'percepción'}.`);
      });

      mover.addEventListener('change', () => {
        const destino = mover.value;
        if (!destino) return;
        const ok = window.confirm(`¿Mover «${item.texto}» de ${nombreCuadrante(id)} a ${nombreCuadrante(destino)}?`);
        if (!ok) { mover.value = ''; return; }
        estado.foda[id] = estado.foda[id].filter((it) => it.id !== item.id);
        if (item.prioridad && estado.foda[destino].filter((it) => it.prioridad).length >= MAX_PRIORIZADOS) {
          item.prioridad = false;
        }
        estado.foda[destino].push(item);
        pintarLista(id); pintarLista(destino);
        decir(`«${item.texto}» movido a ${nombreCuadrante(destino)}.`);
      });

      editar.addEventListener('click', () => {
        const input = el('input', { type: 'text', value: item.texto, maxlength: 180, class: 'foda-editor', 'aria-label': `Editar texto de ${item.texto}` });
        const guardar = el('button', { type: 'button', class: 'foda-accion' }, 'Guardar');
        const cancelar = el('button', { type: 'button', class: 'foda-accion' }, 'Cancelar');
        const cerrar = (nuevoTexto) => {
          if (typeof nuevoTexto === 'string' && nuevoTexto.trim()) item.texto = nuevoTexto.trim();
          pintarLista(id);
          decir(typeof nuevoTexto === 'string' && nuevoTexto.trim() ? `Ítem actualizado: «${item.texto}».` : 'Edición cancelada.');
        };
        guardar.addEventListener('click', () => cerrar(input.value));
        cancelar.addEventListener('click', () => cerrar());
        input.addEventListener('keydown', (e) => {
          if (e.key === 'Enter') { e.preventDefault(); cerrar(input.value); }
          if (e.key === 'Escape') { e.preventDefault(); cerrar(); }
        });
        li.replaceChildren(input, guardar, cancelar);
        input.focus();
        input.select();
      });

      borrar.addEventListener('click', () => {
        if (!window.confirm(`¿Eliminar «${item.texto}» de ${nombreCuadrante(id)}?`)) return;
        estado.foda[id] = estado.foda[id].filter((it) => it.id !== item.id);
        pintarLista(id);
        decir(`Eliminado: «${item.texto}».`);
      });

      li.append(estrella, texto, el('span', { class: 'foda-item-acciones' }, tipo, mover, editar, borrar));
      return li;
    }));
    contar(id);
  };

  const pintarTodo = () => {
    sincronizarFormularios();
    for (const c of CUADRANTES) pintarLista(c.id);
  };

  qsa('[data-foda-alta]', raiz).forEach((form) => {
    const id = form.dataset.fodaAlta;
    const input = qs('input[type="text"]', form);
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const texto = input.value.trim();
      if (!texto) { decir('Escribe un ítem antes de agregarlo.'); input.focus(); return; }
      if (estado.foda[id].length >= 200) { decir('Se alcanzó el máximo de 200 ítems en este cuadrante.'); return; }
      estado.foda[id].push({ id: nuevoId(), texto: texto.slice(0, 180), tipo: 'percepcion', prioridad: false });
      input.value = '';
      pintarLista(id);
      decir(`Agregado en ${nombreCuadrante(id)}: «${texto.slice(0, 180)}». Márcalo como dato si lo es.`);
      input.focus();
    });
  });

  controlesMeta.forEach((n) => n.addEventListener('input', () => { estado.meta[n.dataset.fodaMeta] = n.value; }));
  controlesTows.forEach((n) => n.addEventListener('input', () => { estado.tows[n.dataset.fodaTows] = n.value; }));
  controlesPlan.forEach((n) => n.addEventListener('input', () => { estado.plan[n.dataset.fodaPlan] = n.value; }));

  const listo = () => {
    const n = CUADRANTES.reduce((s, c) => s + estado.foda[c.id].length, 0);
    decir(`Ejemplo ilustrativo cargado: ${n} ítems. Es un caso inventado; bórralo y escribe el tuyo.`);
  };

  const cargarEstado = (nuevo, mensaje) => {
    estado = nuevo;
    pintarTodo();
    if (mensaje) decir(mensaje);
  };

  const botonEjemplo = qs('[data-foda-ejemplo]', raiz);
  if (botonEjemplo) botonEjemplo.addEventListener('click', () => {
    if (!window.confirm('¿Reemplazar el contenido actual por el ejemplo ilustrativo? Se perderá lo que hayas escrito.')) return;
    cargarEstado(clonarEjemplo(), '');
    listo();
  });

  const botonVaciar = qs('[data-foda-vaciar]', raiz);
  if (botonVaciar) botonVaciar.addEventListener('click', () => {
    if (!window.confirm('¿Vaciar todo el taller? Se perderán el diagnóstico, las estrategias y el plan.')) return;
    cargarEstado(estadoVacio(), 'Taller vacío. Empieza por definir la organización y el objetivo.');
  });

  const botonCsv = qs('[data-foda-csv]', raiz);
  if (botonCsv) botonCsv.addEventListener('click', () => {
    const filas = [['seccion', 'clave', 'tipo', 'texto', 'prioridad']];
    for (const [k, v] of Object.entries(estado.meta)) filas.push(['meta', k, '', v, '']);
    for (const c of CUADRANTES) {
      for (const it of estado.foda[c.id]) filas.push(['foda', c.id, it.tipo, it.texto, it.prioridad ? 'si' : 'no']);
    }
    for (const t of TOWS) filas.push(['tows', t, '', estado.tows[t], '']);
    for (const [k, v] of Object.entries(estado.plan)) filas.push(['plan', k, '', v, '']);
    descargarCSV('isotropia-foda.csv', filas);
    decir('CSV descargado. Se generó en tu navegador.');
  });

  const exportar = () => ({
    version: 1,
    exportado: new Date().toISOString(),
    meta: { ...estado.meta },
    foda: Object.fromEntries(CUADRANTES.map((c) => [c.id, estado.foda[c.id].map(({ texto, tipo, prioridad }) => ({ texto, tipo, prioridad }))])),
    tows: { ...estado.tows },
    plan: { ...estado.plan }
  });

  const botonJson = qs('[data-foda-json]', raiz);
  if (botonJson) botonJson.addEventListener('click', () => {
    descargarTexto('isotropia-foda.json', `${JSON.stringify(exportar(), null, 2)}\n`, 'application/json;charset=utf-8');
    decir('JSON descargado. Puedes importarlo después en este mismo taller.');
  });

  const inputImportar = qs('[data-foda-importar]', raiz);
  if (inputImportar) inputImportar.addEventListener('change', async () => {
    const archivo = inputImportar.files && inputImportar.files[0];
    inputImportar.value = '';
    if (!archivo) return;
    if (archivo.size > 300000) { decir('El archivo es demasiado grande (máximo 300 KB).'); return; }
    try {
      const texto = await archivo.text();
      const data = JSON.parse(texto);
      const nuevo = normalizarImportado(data);
      cargarEstado(nuevo, `Archivo importado: ${archivo.name}. Revisa los cuadrantes y el plan.`);
    } catch (err) {
      decir(`No se pudo importar: ${err.message || 'JSON inválido.'} El contenido actual no se tocó.`);
    }
  });

  const construirImpresion = () => {
    const nodos = [];
    const titulo = (t) => el('h2', { text: t });
    const parrafo = (t) => el('p', { text: t });
    nodos.push(el('p', { class: 'foda-imp-etiqueta', text: 'Isotropía · Taller fuera del expediente' }));
    nodos.push(el('h1', { text: 'FODA y plan de una página' }));
    nodos.push(parrafo('Herramienta de organización. No es evidencia científica ni prueba que el anarquismo funcione.'));
    nodos.push(titulo('Organización y objetivo'));
    const dl = el('dl', { class: 'foda-imp-meta' });
    const agregarMeta = (k, v) => { if (v) { dl.append(el('dt', { text: k }), el('dd', { text: v })); } };
    agregarMeta('Organización o proyecto', estado.meta.org);
    agregarMeta('Objetivo de la sesión', estado.meta.objetivo);
    agregarMeta('Participantes', estado.meta.participantes);
    agregarMeta('Facilitador/a', estado.meta.facilitador);
    nodos.push(dl);

    for (const c of CUADRANTES) {
      nodos.push(titulo(c.nombre));
      const items = estado.foda[c.id];
      if (!items.length) { nodos.push(parrafo('Sin ítems.')); continue; }
      nodos.push(el('ul', { class: 'foda-imp-lista' }, ...items.map((it) => el('li', { text: `${it.prioridad ? '★ ' : ''}${it.texto} [${it.tipo === 'dato' ? 'dato' : 'percepción'}]` }))));
    }

    nodos.push(titulo('TOWS: estrategias'));
    for (const t of TOWS) {
      nodos.push(el('p', {}, el('strong', { text: `${t}: ` }), document.createTextNode(estado.tows[t] || '—')));
    }

    nodos.push(titulo('Plan de una página'));
    const plan = estado.plan;
    const dlPlan = el('dl', { class: 'foda-imp-meta' });
    const addPlan = (k, v) => { if (v) { dlPlan.append(el('dt', { text: k }), el('dd', { text: v })); } };
    addPlan('Objetivo del plan', plan.objetivo);
    for (const n of [1, 2, 3]) {
      const pri = plan[`prioridad${n}`];
      const resp = plan[`responsable${n}`];
      const fecha = plan[`fecha${n}`];
      const acc = plan[`accion${n}`];
      const exito = plan[`exito${n}`];
      if (!pri && !resp && !fecha && !acc && !exito) continue;
      addPlan(`Prioridad ${n}`, [pri && `Prioridad: ${pri}`, resp && `Responsable: ${resp}`, fecha && `Fecha: ${fecha}`, acc && `Acción: ${acc}`, exito && `Señal de éxito: ${exito}`].filter(Boolean).join(' · '));
    }
    addPlan('Riesgo principal', plan.riesgo);
    addPlan('Respuesta acordada', plan.respuesta);
    addPlan('Fecha de revisión', plan.revision);
    nodos.push(dlPlan);
    nodos.push(parrafo('Un FODA no cambia una organización. Lo hace una decisión colectiva, con responsables y revisión.'));
    return nodos;
  };

  const imprimir = () => {
    if (!impresion) return;
    impresion.replaceChildren(...construirImpresion());
    impresion.setAttribute('aria-hidden', 'false');
    document.body.classList.add('imprimiendo');
    let limpio = false;
    const limpiar = () => {
      if (limpio) return;
      limpio = true;
      document.body.classList.remove('imprimiendo');
      impresion.setAttribute('aria-hidden', 'true');
      window.removeEventListener('afterprint', limpiar);
    };
    window.addEventListener('afterprint', limpiar);
    window.print();
    setTimeout(limpiar, 1200);
    decir('Vista de impresión lista: elige «Guardar como PDF».');
  };

  const botonImprimir = qs('[data-foda-imprimir]', raiz);
  if (botonImprimir) botonImprimir.addEventListener('click', imprimir);

  // Cargar ejemplo al iniciar (sin diálogo).
  estado = clonarEjemplo();
  pintarTodo();
  listo();
  void prefiereMovimientoReducido;
  void descargar;
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar);
  else iniciar();
}
