// Utilidades compartidas por las dinámicas de Isotropía.
// Sin dependencias externas, sin red, sin almacenamiento persistente.

export const qs = (sel, root = document) => root.querySelector(sel);
export const qsa = (sel, root = document) => Array.from(root.querySelectorAll(sel));

/** Crea un elemento HTML o SVG con atributos y hijos. */
export function el(tag, attrs = {}, ...hijos) {
  const svg = /^(svg|g|path|rect|circle|line|text|title|desc|defs|pattern|polyline|polygon|use)$/.test(tag);
  const nodo = svg ? document.createElementNS('http://www.w3.org/2000/svg', tag) : document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v === null || v === undefined || v === false) continue;
    if (k === 'text') nodo.textContent = v;
    else if (k === 'class') nodo.setAttribute('class', v);
    else if (k === 'dataset') Object.assign(nodo.dataset, v);
    else if (k === 'style') continue;
    else if (k === 'aria' || k === 'data') {
      for (const [ak, av] of Object.entries(v)) {
        if (av === null || av === undefined || av === false) continue;
        nodo.setAttribute(`${k === 'aria' ? 'aria' : 'data'}-${ak}`, av === true ? '' : String(av));
      }
    } else if (v === true) nodo.setAttribute(k, '');
    else nodo.setAttribute(k, String(v));
  }
  for (const h of hijos.flat()) {
    if (h === null || h === undefined || h === false) continue;
    nodo.append(h instanceof Node ? h : document.createTextNode(String(h)));
  }
  return nodo;
}

export function fmt(n, dec = 1) {
  if (!Number.isFinite(n)) return '—';
  return new Intl.NumberFormat('es-CL', { minimumFractionDigits: dec, maximumFractionDigits: dec }).format(n);
}

export function pct(n, dec = 0) {
  return `${fmt(n, dec)}%`;
}

/** Número para CSV: punto decimal, sin separador de miles. */
export function csvNum(n, dec = 4) {
  if (!Number.isFinite(n)) return '';
  return Number(n).toFixed(dec);
}

/** Descarga un contenido generado en el navegador. */
export function descargar(nombre, contenido, tipo = 'text/plain;charset=utf-8') {
  const blob = contenido instanceof Blob ? contenido : new Blob([contenido], { type: tipo });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = nombre;
  a.rel = 'noopener';
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}

export function descargarTexto(nombre, texto, tipo = 'text/plain;charset=utf-8') {
  descargar(nombre, texto, tipo);
}

export function aCSV(filas) {
  return filas.map((fila) => fila.map((celda) => {
    const s = celda === null || celda === undefined ? '' : String(celda);
    return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  }).join(',')).join('\r\n');
}

export function descargarCSV(nombre, filas) {
  descargarTexto(nombre, `${aCSV(filas)}\r\n`, 'text/csv;charset=utf-8');
}

/** PRNG reproducible mulberry32. */
export function mulberry32(seed) {
  let a = seed >>> 0;
  return function next() {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function prefiereMovimientoReducido() {
  return typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/** Anuncia texto en una región aria-live. */
export function anunciar(nodo, texto) {
  if (!nodo) return;
  nodo.textContent = texto;
}

/** Número entero seguro dentro de un rango. */
export function limitar(n, min, max, porDefecto) {
  const x = Number.parseInt(n, 10);
  if (!Number.isFinite(x)) return porDefecto;
  return Math.min(max, Math.max(min, x));
}

/** Enlaza el botón de una ficha con su panel y su texto. */
export function textoLimpio(nodo) {
  return String(nodo?.innerText || nodo?.textContent || '')
    .replace(/\u00a0/g, ' ')
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}
