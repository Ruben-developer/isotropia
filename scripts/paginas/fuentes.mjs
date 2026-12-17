import { documento } from '../lib/site.mjs';
import { escapeHtml } from '../lib/markdown.mjs';
import { compilarFuentes, totalFuentes, bibliografiaHtml } from '../lib/bibliografia.mjs';

export function paginaFuentes() {
  const grupos = compilarFuentes();
  const total = totalFuentes(grupos);
  const fichas = grupos.reduce((n, g) => n + g.items.length, 0);

  const indice = grupos.map((g) => `<a class="chip-indice" href="#${g.id}">${escapeHtml(g.titulo)} <span class="chip-cuenta">${g.items.length}</span></a>`).join('\n');

  const cuerpo = `<header class="hero-pagina">
  <div class="contenedor">
    <p class="etiqueta etiqueta--hero">Fuentes y bibliografía</p>
    <h1>Todo lo que el expediente <em>cita</em>.</h1>
    <p class="hero-pagina-bajada">${total} fuentes compiladas en ${grupos.length} grupos, con ancla estable para enlazarlas. Los datos del tablero se descargan limpios, sin notas editoriales internas.</p>
    <p class="hero-pagina-regla">Los enlaces externos se abren en una pestaña nueva. Este sitio no carga nada desde esos dominios ni los consulta al abrir la página.</p>
  </div>
</header>

<div class="contenedor fuentes-layout">
  <nav class="fuentes-indice" aria-label="Grupos de fuentes">
    <p class="etiqueta">Grupos · ${fichas} entradas</p>
    <div class="mapa-indice-chips">
      ${indice}
    </div>
  </nav>
  <div class="fuentes-lista" id="bibliografia">
    ${bibliografiaHtml(grupos)}
  </div>
  <p class="nota-cierre">Cada referencia conserva su fuente original. Donde hay discrepancia entre estimaciones, el expediente lo dice en la ficha o en el dato, no la esconde. ¿Falta una fuente o hay un enlace roto? Escribe a <a href="mailto:antarquia@riseup.net">antarquia@riseup.net</a>: las correcciones son públicas.</p>
</div>`;

  return documento({
    titulo: 'Fuentes y bibliografía',
    descripcion: 'Fuentes y bibliografía de Isotropía: referencias de las salas, el caso Cybersyn, el gabinete, las objeciones, el taller y los datos abiertos del tablero.',
    ruta: '/fuentes/',
    cuerpo,
    bodyClass: 'pagina-fuentes'
  });
}
