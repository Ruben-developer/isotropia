// Valida contenido, datos, sintaxis y reglas de seguridad antes de construir.
// Uso: node scripts/validar.mjs [--solo-js]
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const RAIZ = new URL('../', import.meta.url);
const SOLO_JS = process.argv.includes('--solo-js');
const errores = [];

const ruta = (rel) => fileURLToPath(new URL(rel, RAIZ));
const existe = (rel) => existsSync(ruta(rel));
const leer = (rel) => {
  try {
    return readFileSync(ruta(rel), 'utf8');
  } catch (error) {
    errores.push(`${rel}: no se pudo leer (${error.message})`);
    return '';
  }
};
const esTexto = (v) => typeof v === 'string' && v.trim().length > 0;

function recorrer(relDir) {
  const dir = ruta(relDir);
  if (!existsSync(dir)) return [];
  const salida = [];
  for (const entrada of readdirSync(dir)) {
    const rel = `${relDir}/${entrada}`;
    if (statSync(ruta(rel)).isDirectory()) salida.push(...recorrer(rel));
    else salida.push(rel);
  }
  return salida;
}

/* ------------------------------------------------------------
   Sintaxis JavaScript
   ------------------------------------------------------------ */

function validarJS() {
  const archivos = [
    ...recorrer('src/js').filter((f) => f.endsWith('.js')),
    ...recorrer('scripts').filter((f) => f.endsWith('.mjs'))
  ];
  if (!archivos.length) errores.push('No se encontraron módulos JavaScript para revisar.');
  for (const archivo of archivos) {
    const res = spawnSync(process.execPath, ['--check', ruta(archivo)], { encoding: 'utf8' });
    if (res.status !== 0) {
      const detalle = (res.stderr || 'error de sintaxis').trim().split('\n').slice(0, 3).join(' | ');
      errores.push(`${archivo}: ${detalle}`);
    }
  }
  return archivos.length;
}

const totalJS = validarJS();

if (SOLO_JS) {
  if (errores.length) {
    console.error(`\n✗ ${errores.length} problema(s):\n`);
    errores.forEach((e) => console.error(`  - ${e}`));
    process.exit(1);
  }
  console.log(`✓ Sintaxis JavaScript válida en ${totalJS} archivos.`);
  process.exit(0);
}

/* ------------------------------------------------------------
   Archivos fuente requeridos
   ------------------------------------------------------------ */

const requeridos = [
  'package.json',
  '_headers',
  'wrangler.jsonc',
  'wrangler.beta.jsonc',
  '.htmlvalidate.json',
  'src/assets/favicon.svg',
  'src/js/app.js',
  'src/js/util.js',
  'src/js/foda.js',
  'src/js/sim-torneo.js',
  'src/js/sim-redes.js',
  'src/js/sim-tablero.js',
  'src/js/sim-sillas.js',
  'src/css/tokens.css',
  'src/css/base.css',
  'src/css/componentes.css',
  'src/css/paginas.css',
  'src/css/simulaciones.css',
  'src/css/impresion.css',
  'contenido/portada-guion.md',
  'contenido/sala-01.md',
  'contenido/sala-04.md',
  'contenido/sala-06.md',
  'contenido/caso-cybersyn.md',
  'contenido/testigos.md',
  'contenido/objeciones.md',
  'contenido/mapa.md',
  'contenido/taller.md',
  'contenido/tablero.json',
  'scripts/build.mjs',
  'scripts/lib/site.mjs',
  'scripts/lib/markdown.mjs',
  'scripts/lib/contenido.mjs',
  'scripts/lib/bibliografia.mjs'
];
for (const rel of requeridos) {
  if (!existe(rel)) errores.push(`falta el archivo requerido «${rel}»`);
}

/* ------------------------------------------------------------
   Tablero: 33 indicadores y campos públicos
   ------------------------------------------------------------ */

const columnas = ['id', 'categoria', 'etiqueta', 'valor', 'unidad', 'anio', 'fuente', 'url', 'certeza', 'nota_metodologica', 'fecha_consulta'];
let tablero = null;
try {
  tablero = JSON.parse(leer('contenido/tablero.json'));
} catch (error) {
  errores.push(`contenido/tablero.json: JSON inválido (${error.message})`);
}

if (tablero) {
  if (!tablero.meta || typeof tablero.meta !== 'object') errores.push('tablero.json: falta el objeto «meta»');
  if (!Array.isArray(tablero.datos)) errores.push('tablero.json: «datos» debe ser una lista');
  else {
    if (tablero.datos.length !== 33) {
      errores.push(`tablero.json: se esperaban 33 indicadores y hay ${tablero.datos.length}`);
    }
    const ids = new Set();
    tablero.datos.forEach((fila, i) => {
      const donde = `tablero.json[${i}]${esTexto(fila?.id) ? ` (${fila.id})` : ''}`;
      if (!fila || typeof fila !== 'object' || Array.isArray(fila)) {
        errores.push(`${donde}: debe ser un objeto`);
        return;
      }
      for (const col of columnas) {
        const urlOpcional = col === 'url' && fila.id === 'alimentos-requerimiento-referencia';
        if (fila[col] === undefined || fila[col] === null || (!urlOpcional && String(fila[col]).trim() === '')) {
          errores.push(`${donde}: falta «${col}»`);
        }
      }
      if (esTexto(fila.id)) {
        if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(fila.id)) {
          errores.push(`${donde}: «id» debe ser un slug en minúsculas`);
        }
        if (ids.has(fila.id)) errores.push(`${donde}: «id» repetido`);
        ids.add(fila.id);
      }
      if (esTexto(fila.categoria) && !['alimentos', 'textiles', 'materiales', 'trabajo'].includes(fila.categoria)) {
        errores.push(`${donde}: categoría desconocida «${fila.categoria}»`);
      }
      if (esTexto(fila.certeza) && !['A', 'B', 'C'].includes(fila.certeza)) {
        errores.push(`${donde}: certeza debe ser A, B o C`);
      }
      if (typeof fila.valor !== 'number' && !esTexto(fila.valor)) {
        errores.push(`${donde}: «valor» debe ser número o texto`);
      }
      if (esTexto(fila.url)) {
        try {
          const u = new URL(fila.url);
          if (u.protocol !== 'https:') errores.push(`${donde}: «url» debe usar https`);
        } catch {
          errores.push(`${donde}: «url» inválida`);
        }
      }
      if (esTexto(fila.fecha_consulta) && !/^\d{4}-\d{2}-\d{2}$/.test(fila.fecha_consulta)) {
        errores.push(`${donde}: «fecha_consulta» debe ser YYYY-MM-DD`);
      }
    });
  }
}

/* ------------------------------------------------------------
   Cabeceras y CSP
   ------------------------------------------------------------ */

const headers = leer('_headers');
const cspMatch = headers.match(/Content-Security-Policy:\s*(.+)/i);
if (!cspMatch) errores.push('_headers: falta Content-Security-Policy');
else {
  const csp = cspMatch[1];
  for (const directiva of ["default-src 'self'", "script-src 'self'", "style-src 'self'", "object-src 'none'", "frame-ancestors 'none'", "form-action 'none'", 'upgrade-insecure-requests']) {
    if (!csp.includes(directiva)) errores.push(`_headers: CSP sin «${directiva}»`);
  }
  if (/unsafe-inline|unsafe-eval|\*/.test(csp)) errores.push('_headers: la CSP no debe permitir unsafe-inline, unsafe-eval ni comodines');
}
for (const cabecera of ['X-Content-Type-Options: nosniff', 'X-Frame-Options: DENY', 'Referrer-Policy: strict-origin-when-cross-origin', 'Permissions-Policy:', 'Cross-Origin-Opener-Policy: same-origin', 'Cross-Origin-Resource-Policy: same-origin', 'Strict-Transport-Security:']) {
  if (!headers.includes(cabecera)) errores.push(`_headers: falta «${cabecera}»`);
}

/* ------------------------------------------------------------
   Reglas de código: sin HTML crudo, sin eval, sin terceros
   ------------------------------------------------------------ */

const jsFuente = recorrer('src/js').filter((f) => f.endsWith('.js'));
for (const archivo of jsFuente) {
  const texto = leer(archivo);
  const reglas = [
    [/\binnerHTML\b|\bouterHTML\b|\binsertAdjacentHTML\b/, 'no usar innerHTML/outerHTML/insertAdjacentHTML'],
    [/\beval\s*\(|\bnew\s+Function\b|\bdocument\.write\s*\(/, 'no usar eval, new Function ni document.write'],
    [/\blocalStorage\b|\bsessionStorage\b|\bindexedDB\b|\bdocument\.cookie\b/, 'no usar almacenamiento local ni cookies'],
    [/\bfetch\s*\(\s*['"`]https?:\/\//, 'no hacer fetch a dominios externos'],
    [/import\s+[^;]*from\s+['"]https?:\/\//, 'no importar módulos externos']
  ];
  for (const [re, msg] of reglas) {
    if (re.test(texto)) errores.push(`${archivo}: ${msg}`);
  }
}

const cssFuente = recorrer('src/css').filter((f) => f.endsWith('.css'));
for (const archivo of cssFuente) {
  const texto = leer(archivo);
  if (/@import\b/i.test(texto)) errores.push(`${archivo}: no usar @import`);
  if (/url\(\s*['"]?https?:\/\//i.test(texto)) errores.push(`${archivo}: no cargar recursos externos`);
  if (/expression\s*\(|(?:^|[;{\s])behavior\s*:/im.test(texto)) errores.push(`${archivo}: práctica CSS prohibida`);
}

const plantillas = recorrer('scripts/paginas').concat(recorrer('scripts/lib')).filter((f) => f.endsWith('.mjs'));
for (const archivo of plantillas) {
  const texto = leer(archivo);
  if (/<style\b/i.test(texto)) errores.push(`${archivo}: no emitir etiquetas <style>`);
  if (/\sstyle\s*=\s*["'`]/i.test(texto)) errores.push(`${archivo}: no emitir atributos style en línea`);
  if (/<script\b[^>]*\bsrc\s*=\s*["'`]https?:/i.test(texto)) errores.push(`${archivo}: no cargar scripts externos`);
  if (/\son(?:click|load|error|change|submit|input|keydown|keyup|mouseover|focus|blur)\s*=\s*["'`]/i.test(texto)) {
    errores.push(`${archivo}: no emitir manejadores de eventos en línea`);
  }
}

const prohibidosTerceros = /fonts\.googleapis|fonts\.gstatic|cdnjs|unpkg|jsdelivr|google-analytics|googletagmanager/i;
for (const archivo of [...jsFuente, ...cssFuente, ...plantillas, '_headers']) {
  if (prohibidosTerceros.test(leer(archivo))) errores.push(`${archivo}: referencia a un servicio de terceros`);
}

/* ------------------------------------------------------------
   Resultado
   ------------------------------------------------------------ */

if (errores.length) {
  console.error(`\n✗ ${errores.length} problema(s):\n`);
  errores.forEach((e) => console.error(`  - ${e}`));
  process.exit(1);
}

const filas = tablero?.datos?.length ?? 0;
console.log(
  `✓ Isotropía válida: ${totalJS} módulos JS, ${filas} indicadores, `
  + `${cssFuente.length} hojas CSS y ${plantillas.length} plantillas. `
  + 'CSP estricta, sin HTML crudo ni terceros en tiempo de ejecución.'
);
