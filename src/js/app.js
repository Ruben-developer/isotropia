import { qs, qsa, descargar, descargarTexto, textoLimpio, prefiereMovimientoReducido, anunciar } from './util.js';

/* ---------- Menú móvil ---------- */
function initMenu() {
  const menu = qs('.menu-movil');
  if (!menu) return;
  const summary = qs('summary', menu);
  const textoOriginal = summary.textContent.trim();
  const sincronizar = () => {
    summary.textContent = menu.open ? 'Cerrar' : textoOriginal;
    document.body.classList.toggle('menu-abierto', menu.open);
  };
  menu.addEventListener('toggle', sincronizar);
  menu.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.open) {
      menu.open = false;
      summary.focus();
    }
  });
  qsa('a', menu).forEach((a) => a.addEventListener('click', () => { menu.open = false; }));
  document.addEventListener('click', (e) => {
    if (menu.open && !menu.contains(e.target)) menu.open = false;
  });
}

/* ---------- Portada: conector de dominios ---------- */
function initDominios() {
  const mapa = qs('[data-dominios-mapa]');
  if (!mapa) return;
  const svg = qs('[data-conector-dominios]', mapa);
  const linea = qs('[data-conector-linea]', mapa);
  const chips = qsa('.dominio-chip');
  const puntos = qsa('.punto-dominio', mapa);
  const limpiar = () => {
    mapa.classList.remove('conectando');
    linea.setAttribute('y1', '0'); linea.setAttribute('y2', '0');
    linea.setAttribute('x1', '0'); linea.setAttribute('x2', '0');
    puntos.forEach((p) => p.classList.remove('activo'));
    chips.forEach((c) => c.classList.remove('activo'));
  };
  const conectar = (chip) => {
    const punto = puntos.find((p) => p.dataset.punto === chip.dataset.punto);
    if (!punto) return;
    const rChip = chip.getBoundingClientRect();
    const rMapa = mapa.getBoundingClientRect();
    const circulo = punto.querySelector('.punto-circulo');
    const rCirc = circulo.getBoundingClientRect();
    mapa.classList.add('conectando');
    chips.forEach((c) => c.classList.toggle('activo', c === chip));
    puntos.forEach((p) => p.classList.toggle('activo', p === punto));
    linea.setAttribute('x1', (rChip.right - rMapa.left).toFixed(1));
    linea.setAttribute('y1', (rChip.top + rChip.height / 2 - rMapa.top).toFixed(1));
    linea.setAttribute('x2', (rCirc.left + rCirc.width / 2 - rMapa.left).toFixed(1));
    linea.setAttribute('y2', (rCirc.top + rCirc.height / 2 - rMapa.top).toFixed(1));
  };
  chips.forEach((chip) => {
    chip.addEventListener('mouseenter', () => conectar(chip));
    chip.addEventListener('focus', () => conectar(chip));
    chip.addEventListener('mouseleave', limpiar);
    chip.addEventListener('blur', limpiar);
  });
}

/* ---------- Máquina de objeciones ---------- */
function initMaquina() {
  const maquina = qs('[data-maquina]');
  if (!maquina) return;
  const botones = qsa('[data-ficha-btn]', maquina);
  const paneles = qsa('[data-ficha-panel]', maquina);
  const vacio = qs('[data-maquina-vacio]', maquina);
  let ultimo = null;

  const abrir = (num, { focus = true, hash = true, scroll = false } = {}) => {
    const panel = paneles.find((p) => p.dataset.ficha === num);
    if (!panel) return false;
    paneles.forEach((p) => { p.hidden = p !== panel; });
    vacio.hidden = true;
    maquina.dataset.maquina = 'activa';
    botones.forEach((b) => b.setAttribute('aria-pressed', b.dataset.fichaBtn === num ? 'true' : 'false'));
    ultimo = num;
    if (hash) history.replaceState(null, '', `${location.pathname}${location.search}#ficha-${num}`);
    if (focus) panel.focus({ preventScroll: true });
    if (scroll) {
      const destino = panel.querySelector('h2') || panel;
      const mover = () => destino.scrollIntoView({ behavior: prefiereMovimientoReducido() ? 'auto' : 'smooth', block: 'start' });
      if (prefiereMovimientoReducido()) mover(); else requestAnimationFrame(mover);
    }
    return true;
  };

  const cerrar = ({ focus = true, hash = true } = {}) => {
    paneles.forEach((p) => { p.hidden = true; });
    vacio.hidden = false;
    maquina.dataset.maquina = 'inactiva';
    botones.forEach((b) => b.setAttribute('aria-pressed', 'false'));
    if (hash) history.replaceState(null, '', `${location.pathname}${location.search}`);
    if (focus) {
      const b = botones.find((x) => x.dataset.fichaBtn === ultimo) || botones[0];
      if (b) b.focus({ preventScroll: true });
    }
  };

  botones.forEach((b) => b.addEventListener('click', () => abrir(b.dataset.fichaBtn, { scroll: true })));

  qsa('[data-maquina-volver]', maquina).forEach((b) => b.addEventListener('click', () => {
    cerrar();
    maquina.scrollIntoView({ behavior: prefiereMovimientoReducido() ? 'auto' : 'smooth', block: 'start' });
  }));

  qsa('[data-maquina-descargar]', maquina).forEach((b) => b.addEventListener('click', () => {
    const panel = b.closest('[data-ficha-panel]');
    const contenido = qs('[data-ficha-contenido]', panel);
    const num = panel.dataset.ficha;
    const titulo = qs('h2', contenido)?.textContent?.trim() || 'Objeción';
    const texto = `Isotropía · Máquina de objeciones
Ficha ${num} · ${titulo}
https://isotropia.antarquia.cl/objeciones/#ficha-${num}

${textoLimpio(contenido)}

—
Isotropía · No hay centro. Hay evidencia.
Contenido CC BY-SA 4.0 (propuesta en revisión). Código MIT.
`;
    descargarTexto(`isotropia-objecion-${num}.txt`, texto);
  }));

  const desdeHash = () => {
    const m = location.hash.match(/^#ficha-(\d{2})/);
    if (m) abrir(m[1], { focus: false, hash: false, scroll: true });
    else if (maquina.dataset.maquina === 'activa') cerrar({ focus: false, hash: false });
  };

  cerrar({ focus: false, hash: false });
  desdeHash();
  window.addEventListener('hashchange', desdeHash);
}

/* ---------- Portada: Armá tu expediente ---------- */
function initExpediente() {
  const form = qs('#expediente-form');
  if (!form) return;
  const salida = qs('#expediente-impresion');
  const estado = qs('[data-expediente-estado]', form);
  const subcampo = qs('[data-expediente-objeciones]', form);
  const checks = () => qsa('[data-expediente]', form);
  const objecionChecks = () => qsa('[data-expediente-objecion]', form);
  const salas = ['01', '02', '03', '04', '05', '06', '07'];

  const seleccion = () => {
    const activos = new Set(checks().filter((c) => c.checked).map((c) => c.value));
    return activos;
  };

  const actualizarEstado = (mensaje = '') => {
    const activos = seleccion();
    const campos = qsa('[data-expediente]', form);
    const objecionesActivas = activos.has('objeciones');
    if (subcampo) subcampo.hidden = !objecionesActivas;
    const fichas = objecionChecks().filter((c) => c.checked).map((c) => c.value.replace('ficha-', ''));
    if (mensaje) {
      anunciar(estado, mensaje);
    } else if (!activos.size) {
      anunciar(estado, 'Selección vacía. Elige al menos un bloque para armar tu expediente.');
    } else {
      const partes = [];
      if (activos.has('portada')) partes.push('portada y método');
      const salasSel = salas.filter((n) => activos.has(`sala-${n}`));
      if (salasSel.length) partes.push(`Sala${salasSel.length > 1 ? 's' : ''} ${salasSel.join(', ')}`);
      if (objecionesActivas) partes.push(fichas.length ? `objeciones (${fichas.join(', ')})` : 'objeciones (sin fichas marcadas)');
      if (activos.has('bibliografia')) partes.push('bibliografía');
      if (activos.has('notas')) partes.push('hoja de notas');
      let bloques = 0;
      if (activos.has('portada')) bloques += 1;
      bloques += salasSel.length;
      if (objecionesActivas) bloques += fichas.length;
      if (activos.has('bibliografia')) bloques += 1;
      if (activos.has('notas')) bloques += 1;
      anunciar(estado, `Selección: ${partes.join(' + ')}. Se ${bloques === 1 ? 'generará 1 bloque' : `generarán ${bloques} bloques`}.`);
    }
    void campos;
  };

  const aplicarSeleccion = (valores) => {
    const deseados = new Set(valores);
    checks().forEach((c) => { c.checked = deseados.has(c.value); });
    objecionChecks().forEach((c) => { c.checked = false; });
  };

  form.addEventListener('change', (e) => {
    const t = e.target;
    if (t.matches('[data-expediente][value="objeciones"]')) {
      if (t.checked && !objecionChecks().some((c) => c.checked)) {
        objecionChecks().forEach((c) => { c.checked = true; });
      }
      if (!t.checked) objecionChecks().forEach((c) => { c.checked = false; });
    }
    actualizarEstado();
  });

  const sugerida = qs('[data-expediente-sugerida]', form);
  if (sugerida) sugerida.addEventListener('click', () => {
    aplicarSeleccion(['portada', 'sala-01', 'sala-06', 'bibliografia']);
    actualizarEstado('Selección sugerida aplicada: portada y método + Sala 01 + Sala 06 + bibliografía.');
  });

  const limpiarBtn = qs('[data-expediente-limpiar]', form);
  if (limpiarBtn) limpiarBtn.addEventListener('click', () => {
    aplicarSeleccion([]);
    actualizarEstado('Selección vacía. Elige al menos un bloque para armar tu expediente.');
  });

  const plantar = (id) => {
    const tpl = document.getElementById(id);
    return tpl ? tpl.content.cloneNode(true) : null;
  };

  const imprimir = () => {
    let limpio = false;
    const limpiar = () => {
      if (limpio) return;
      limpio = true;
      document.body.classList.remove('imprimiendo');
      salida.setAttribute('aria-hidden', 'true');
      window.removeEventListener('afterprint', limpiar);
    };
    window.addEventListener('afterprint', limpiar);
    window.print();
    setTimeout(limpiar, 1200);
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const activos = seleccion();
    if (!activos.size) {
      anunciar(estado, 'No hay nada seleccionado. Marca al menos un bloque antes de generar el PDF.');
      const primero = checks()[0];
      if (primero) primero.focus();
      return;
    }
    const fichas = objecionChecks().filter((c) => c.checked).map((c) => c.value);
    if (activos.has('objeciones') && !fichas.length) {
      anunciar(estado, 'Marcaste «Objeciones seleccionadas» pero ninguna ficha. Elige al menos una ficha (01–04).');
      const primera = objecionChecks()[0];
      if (primera) primera.focus();
      return;
    }
    const frag = document.createDocumentFragment();
    const agregar = (id) => {
      const nodo = plantar(id);
      if (nodo) { frag.append(nodo); return true; }
      return false;
    };
    let bloques = 0;
    if (activos.has('portada')) bloques += agregar('tpl-portada') ? 1 : 0;
    for (const n of salas) {
      if (activos.has(`sala-${n}`)) bloques += agregar(`tpl-sala-${n}`) ? 1 : 0;
    }
    if (activos.has('objeciones')) {
      for (const f of ['ficha-01', 'ficha-02', 'ficha-03', 'ficha-04']) {
        if (fichas.includes(f)) bloques += agregar(`tpl-objecion-0${f.slice(-1)}`) ? 1 : 0;
      }
    }
    if (activos.has('bibliografia')) bloques += agregar('tpl-bibliografia') ? 1 : 0;
    if (activos.has('notas')) bloques += agregar('tpl-notas') ? 1 : 0;

    salida.replaceChildren(frag);
    salida.setAttribute('aria-hidden', 'false');
    document.body.classList.add('imprimiendo');
    anunciar(estado, `Expediente listo: ${bloques} ${bloques === 1 ? 'bloque' : 'bloques'}. Se abrió el diálogo de impresión: elige «Guardar como PDF».`);
    imprimir();
  });

  /* Portada PNG 1200 × 1600 dibujada en canvas, sin recursos externos. */
  const pngBtn = qs('[data-expediente-png]', form);
  if (pngBtn) pngBtn.addEventListener('click', () => {
    const canvas = document.createElement('canvas');
    canvas.width = 1200; canvas.height = 1600;
    const ctx = canvas.getContext('2d');
    if (!ctx) { anunciar(estado, 'Tu navegador no permite generar la portada PNG.'); return; }
    const tinta = '#12100E', papel = '#F3EEE5', senal = '#D6331F', senalTinta = '#A32617';
    ctx.fillStyle = papel; ctx.fillRect(0, 0, 1200, 1600);
    // retícula
    ctx.strokeStyle = 'rgba(18,16,14,0.10)'; ctx.lineWidth = 2;
    for (let x = 40; x <= 1160; x += 112) { ctx.beginPath(); ctx.moveTo(x, 40); ctx.lineTo(x, 1560); ctx.stroke(); }
    for (let y = 40; y <= 1560; y += 112) { ctx.beginPath(); ctx.moveTo(40, y); ctx.lineTo(1160, y); ctx.stroke(); }
    // marco
    ctx.strokeStyle = tinta; ctx.lineWidth = 6; ctx.strokeRect(36, 36, 1128, 1528);
    // campo de isotropía: flechas en todas las direcciones desde varios orígenes
    const origenes = [[250, 1105], [470, 1210], [700, 1075], [900, 1215], [1005, 1010], [330, 1375], [640, 1350]];
    origenes.forEach(([ox, oy], oi) => {
      for (let k = 0; k < 12; k += 1) {
        const ang = (Math.PI * 2 * k) / 12 + oi * 0.37;
        const largo = 46 + ((oi * 13 + k * 17) % 38);
        const x2 = ox + Math.cos(ang) * largo;
        const y2 = oy + Math.sin(ang) * largo;
        ctx.strokeStyle = (oi + k) % 5 === 0 ? senal : tinta;
        ctx.fillStyle = ctx.strokeStyle;
        ctx.lineWidth = (oi + k) % 5 === 0 ? 4 : 2.2;
        ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(x2, y2); ctx.stroke();
        const ah = 9;
        ctx.beginPath();
        ctx.moveTo(x2, y2);
        ctx.lineTo(x2 - Math.cos(ang - 0.5) * ah, y2 - Math.sin(ang - 0.5) * ah);
        ctx.lineTo(x2 - Math.cos(ang + 0.5) * ah, y2 - Math.sin(ang + 0.5) * ah);
        ctx.closePath(); ctx.fill();
      }
      ctx.fillStyle = papel; ctx.strokeStyle = tinta; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(ox, oy, 8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    });
    // textos
    ctx.fillStyle = tinta;
    ctx.font = '700 27px "DejaVu Sans Mono", "Liberation Mono", monospace';
    ctx.fillText('EXPEDIENTE ABIERTO · 7 SALAS · 1 HIPÓTESIS', 86, 126);
    ctx.fillStyle = senal; ctx.fillRect(86, 148, 260, 10);
    ctx.fillStyle = tinta;
    ctx.font = '800 194px "Nimbus Sans Narrow", "Liberation Sans Narrow", "Arial Narrow", sans-serif';
    ctx.fillText('EL ANARQUISMO', 80, 384);
    ctx.fillText('TIENE UN', 80, 560);
    ctx.fillStyle = senalTinta;
    ctx.fillText('CASO.', 80, 736);
    ctx.strokeStyle = tinta; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(84, 802); ctx.lineTo(1116, 802); ctx.stroke();
    ctx.fillStyle = tinta;
    ctx.font = '800 96px "Nimbus Sans Narrow", "Liberation Sans Narrow", "Arial Narrow", sans-serif';
    ctx.fillText('NO HAY CENTRO.', 80, 912);
    ctx.fillStyle = senalTinta;
    ctx.fillText('HAY EVIDENCIA.', 80, 1014);
    // pie
    ctx.strokeStyle = tinta; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(84, 1442); ctx.lineTo(1116, 1442); ctx.stroke();
    ctx.fillStyle = tinta;
    ctx.font = '700 30px "DejaVu Sans Mono", "Liberation Mono", monospace';
    ctx.fillText('ISOTROPIA.ANTARQUIA.CL', 84, 1492);
    ctx.font = '500 23px "DejaVu Sans Mono", "Liberation Mono", monospace';
    ctx.fillText('ALC / CONTRAPENSAR · SIN COOKIES · SIN RASTREO', 84, 1528);
    // descarga
    if (canvas.toBlob) {
      canvas.toBlob((blob) => {
        if (!blob) { anunciar(estado, 'No se pudo generar la portada PNG.'); return; }
        descargar('isotropia-portada.png', blob);
        anunciar(estado, 'Portada PNG generada (1200 × 1600 px). Tu navegador inició la descarga.');
      }, 'image/png');
    }
  });

  actualizarEstado();
}

if (typeof document !== 'undefined') {
  const iniciar = () => {
    initMenu();
    initDominios();
    initMaquina();
    initExpediente();
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar);
  else iniciar();
}
