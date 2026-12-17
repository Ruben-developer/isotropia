// Constructor estático de Isotropía.
// Genera dist/ sin dependencias en tiempo de ejecución.
// Uso: node scripts/build.mjs [--beta]
import fs from 'node:fs';
import path from 'node:path';
import { RAIZ, leer, DOC } from './lib/contenido.mjs';
import { SITIO, SALAS } from './lib/site.mjs';
import { paginaPortada } from './paginas/portada.mjs';
import { construirSala } from './paginas/salas.mjs';
import { paginaMapa } from './paginas/mapa.mjs';
import { paginaObjeciones } from './paginas/objeciones.mjs';
import { paginaGabinete } from './paginas/gabinete.mjs';
import { paginaCaso } from './paginas/caso.mjs';
import { paginaTaller } from './paginas/taller.mjs';
import { paginaFuentes } from './paginas/fuentes.mjs';
import { paginaMetodo } from './paginas/metodo.mjs';
import { pagina404 } from './paginas/no-encontrada.mjs';

const BETA = process.argv.includes('--beta');
const DIST = path.join(RAIZ, 'dist');

const CSS_ORDEN = ['tokens.css', 'base.css', 'componentes.css', 'paginas.css', 'simulaciones.css', 'impresion.css'];
const COLUMNAS_CSV = ['id', 'categoria', 'etiqueta', 'valor', 'unidad', 'anio', 'fuente', 'url', 'certeza', 'nota_metodologica', 'fecha_consulta'];

function escribir(rutaRelativa, contenido) {
  const destino = path.join(DIST, rutaRelativa);
  fs.mkdirSync(path.dirname(destino), { recursive: true });
  fs.writeFileSync(destino, contenido);
}

function copiar(origen, destinoRelativo) {
  const destino = path.join(DIST, destinoRelativo);
  fs.mkdirSync(path.dirname(destino), { recursive: true });
  fs.copyFileSync(origen, destino);
}

function rutasPaginas() {
  return [
    { ruta: 'index.html', html: paginaPortada({ beta: BETA }) },
    ...['01', '04', '06'].map((n) => {
      const sala = SALAS.find((s) => s.n === n);
      return { ruta: `${sala.ruta.replace(/^\//, '')}index.html`, html: construirSala(n) };
    }),
    { ruta: 'mapa/index.html', html: paginaMapa() },
    { ruta: 'objeciones/index.html', html: paginaObjeciones() },
    { ruta: 'gabinete/index.html', html: paginaGabinete() },
    { ruta: 'caso/cybersyn/index.html', html: paginaCaso() },
    { ruta: 'taller/index.html', html: paginaTaller() },
    { ruta: 'fuentes/index.html', html: paginaFuentes() },
    { ruta: 'metodo/index.html', html: paginaMetodo() },
    { ruta: '404.html', html: pagina404() }
  ];
}

function adaptarBeta(html) {
  if (!BETA) return html;
  return html
    .replace(/<meta name="robots" content="[^"]*">/g, '<meta name="robots" content="noindex, nofollow">')
    .replace(/\s*<link rel="canonical" href="[^"]*">/g, '');
}

function construirPaginas() {
  const paginas = rutasPaginas();
  for (const p of paginas) {
    escribir(p.ruta, adaptarBeta(p.html));
  }
  return paginas;
}

function construirDatos() {
  const meta = { ...DOC.tablero.meta };
  delete meta.estado;
  const datos = DOC.tablero.datos.map((fila) => {
    const limpia = {};
    for (const col of COLUMNAS_CSV) {
      if (fila[col] !== undefined) limpia[col] = fila[col];
    }
    return limpia;
  });
  const publico = { meta, datos };
  escribir('datos/tablero.json', `${JSON.stringify(publico, null, 2)}\n`);

  const escaparCSV = (valor) => {
    const s = valor === null || valor === undefined ? '' : String(valor);
    return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  const lineas = [COLUMNAS_CSV.join(',')];
  for (const fila of datos) {
    lineas.push(COLUMNAS_CSV.map((col) => escaparCSV(fila[col])).join(','));
  }
  escribir('datos/tablero.csv', `${lineas.join('\r\n')}\r\n`);
  return datos.length;
}

function construirCSS() {
  const partes = [];
  for (const archivo of CSS_ORDEN) {
    const ruta = path.join(RAIZ, 'src/css', archivo);
    if (!fs.existsSync(ruta)) throw new Error(`Falta hoja de estilos: src/css/${archivo}`);
    partes.push(`/* ${archivo} */\n${fs.readFileSync(ruta, 'utf8').trim()}`);
  }
  escribir('css/isotropia.css', `${partes.join('\n\n')}\n`);
}

function construirJS() {
  const dir = path.join(RAIZ, 'src/js');
  const archivos = fs.readdirSync(dir).filter((f) => f.endsWith('.js')).sort();
  for (const f of archivos) copiar(path.join(dir, f), `js/${f}`);
  return archivos;
}

function construirCabeceras() {
  const base = leer('_headers').trimEnd();
  const contenido = BETA ? `${base}\n  X-Robots-Tag: noindex, nofollow\n` : `${base}\n`;
  escribir('_headers', contenido);
}

function construirRobots() {
  if (BETA) {
    escribir('robots.txt', 'User-agent: *\nDisallow: /\n');
    return;
  }
  escribir('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITIO.url}/sitemap.xml\n`);
  const rutas = [
    '/', '/mapa/', '/salas/naturaleza-coopera/', '/salas/redes/', '/salas/producir/',
    '/objeciones/', '/gabinete/', '/caso/cybersyn/', '/taller/', '/fuentes/', '/metodo/'
  ];
  const urls = rutas.map((r) => `  <url>\n    <loc>${SITIO.url}${r}</loc>\n    <lastmod>2026-12-16</lastmod>\n  </url>`).join('\n');
  escribir('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
}

function recorrer(dir) {
  const salida = [];
  for (const entrada of fs.readdirSync(dir, { withFileTypes: true })) {
    const ruta = path.join(dir, entrada.name);
    if (entrada.isDirectory()) salida.push(...recorrer(ruta));
    else salida.push(ruta);
  }
  return salida;
}

function comprobarFugas() {
  const problemas = [];
  const patrones = [
    [/Notas de verificación/i, 'nota editorial de verificación'],
    [/deben verificarse antes de publicar/i, 'nota editorial pendiente'],
    [/"verificar"\s*:/i, 'campo verificar en JSON público'],
    [/borrador para verificación editorial/i, 'estado editorial interno'],
    [/<style\b/i, 'etiqueta <style> en HTML'],
    [/\sstyle="/i, 'atributo style en línea'],
    [/\son[a-z]+\s*=\s*"/i, 'manejador en línea']
  ];
  for (const archivo of recorrer(DIST)) {
    if (/\.(png|jpg|jpeg|svg|woff2?)$/i.test(archivo)) continue;
    const texto = fs.readFileSync(archivo, 'utf8');
    for (const [re, nombre] of patrones) {
      if (re.test(texto)) problemas.push(`${path.relative(DIST, archivo)}: ${nombre}`);
    }
  }
  // El SVG del favicon y los diagramas son estáticos; se excluye el chequeo de style para SVG de datos.
  const filtrados = problemas.filter((p) => !p.endsWith('atributo style en línea') || /\.html$/.test(p));
  if (filtrados.length) {
    throw new Error(`Fuga o patrón prohibido detectado:\n- ${filtrados.join('\n- ')}`);
  }
}

function principal() {
  fs.rmSync(DIST, { recursive: true, force: true });
  fs.mkdirSync(DIST, { recursive: true });
  const paginas = construirPaginas();
  const filas = construirDatos();
  construirCSS();
  const scripts = construirJS();
  copiar(path.join(RAIZ, 'src/assets/favicon.svg'), 'assets/favicon.svg');
  construirCabeceras();
  construirRobots();
  comprobarFugas();
  const kb = (f) => `${(fs.statSync(path.join(DIST, f)).size / 1024).toFixed(1)} KB`;
  console.log(`Isotropía · build ${BETA ? 'BETA (noindex)' : 'producción'}`);
  console.log(`  ${paginas.length} páginas · ${filas} indicadores · ${scripts.length} módulos JS`);
  console.log(`  css ${kb('css/isotropia.css')} · app ${kb('js/app.js')}`);
  console.log(`  salida: dist/`);
}

principal();
