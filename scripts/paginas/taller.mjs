import { documento, SITIO } from '../lib/site.mjs';
import { escapeHtml, parseSections, renderSeccion, renderMarkdown, slugify } from '../lib/markdown.mjs';
import { DOC } from '../lib/contenido.mjs';

const CUADRANTES = [
  { id: 'F', nombre: 'Fortalezas', pista: 'Interno · ayuda. Lo que sabemos hacer y sostiene el proyecto.', tipo: 'interno' },
  { id: 'D', nombre: 'Debilidades', pista: 'Interno · estorba. Lo que nos cuesta, falta o depende de una sola persona.', tipo: 'interno' },
  { id: 'O', nombre: 'Oportunidades', pista: 'Externo · ayuda. Lo que cambia afuera y nos favorece.', tipo: 'externo' },
  { id: 'A', nombre: 'Amenazas', pista: 'Externo · estorba. Lo que puede empeorar o quién puede oponerse.', tipo: 'externo' }
];

const TOWS = [
  { id: 'FO', titulo: 'FO · Fortalezas × Oportunidades', ayuda: 'Usar fortalezas para aprovechar oportunidades.' },
  { id: 'FA', titulo: 'FA · Fortalezas × Amenazas', ayuda: 'Usar fortalezas para enfrentar amenazas.' },
  { id: 'DO', titulo: 'DO · Debilidades × Oportunidades', ayuda: 'Superar debilidades para aprovechar oportunidades.' },
  { id: 'DA', titulo: 'DA · Debilidades × Amenazas', ayuda: 'Reducir debilidades y evitar amenazas.' }
];

const PRIORIDADES = [1, 2, 3];

function bloqueFoda() {
  const cuadrantes = CUADRANTES.map((c) => `<section class="foda-cuadrante foda-cuadrante--${c.id.toLowerCase()}" aria-labelledby="foda-titulo-${c.id}">
    <header class="foda-cuadrante-cabecera">
      <span class="foda-cuadrante-letra" aria-hidden="true">${c.id}</span>
      <div>
        <h3 id="foda-titulo-${c.id}">${escapeHtml(c.nombre)}</h3>
        <p class="foda-cuadrante-pista">${escapeHtml(c.pista)}</p>
      </div>
    </header>
    <form class="foda-alta" data-foda-alta="${c.id}">
      <label class="visualmente-oculto" for="foda-nuevo-${c.id}">Nuevo ítem en ${escapeHtml(c.nombre)}</label>
      <input id="foda-nuevo-${c.id}" type="text" maxlength="180" autocomplete="off" placeholder="Un hecho, no un juicio. Ej.: «No tenemos bodega».">
      <button type="submit" class="boton boton--papel boton--pequeno">Agregar</button>
    </form>
    <p class="foda-cuenta" data-foda-cuenta="${c.id}">0 ítems · 0 priorizados (máx. 3)</p>
    <ul class="foda-lista" data-foda-lista="${c.id}"></ul>
  </section>`).join('\n');

  const tows = TOWS.map((t) => `<div class="foda-tows-celda">
    <label for="foda-tows-${t.id.toLowerCase()}"><strong>${escapeHtml(t.titulo)}</strong><span>${escapeHtml(t.ayuda)}</span></label>
    <textarea id="foda-tows-${t.id.toLowerCase()}" data-foda-tows="${t.id}" rows="4" maxlength="600" placeholder="Una acción concreta. Si no tiene responsable, plazo y señal de éxito, es un deseo."></textarea>
  </div>`).join('\n');

  const prioridades = PRIORIDADES.map((n) => `<fieldset class="foda-prioridad">
    <legend>Prioridad ${n}</legend>
    <div class="foda-plan-grid">
      <label>Prioridad<input type="text" data-foda-plan="prioridad${n}" maxlength="120" placeholder="Ej.: Bodega"></label>
      <label>Responsable<input type="text" data-foda-plan="responsable${n}" maxlength="120" placeholder="Quién responde"></label>
      <label>Fecha<input type="date" data-foda-plan="fecha${n}"></label>
    </div>
    <label>Acción: qué, quién, cuándo<textarea data-foda-plan="accion${n}" rows="2" maxlength="400" placeholder="Una acción concreta por prioridad."></textarea></label>
    <label>Cómo se sabe si funcionó<input type="text" data-foda-plan="exito${n}" maxlength="240" placeholder="Una señal observable de éxito."></label>
  </fieldset>`).join('\n');

  return `<section class="seccion seccion--taller foda-app" id="foda" aria-labelledby="foda-titulo">
  <div class="taller-ancho">
    <header class="seccion-cabecera">
      <p class="etiqueta etiqueta--senal">Herramienta · FODA y TOWS</p>
      <h2 id="foda-titulo">FODA de la organización</h2>
      <p class="seccion-sub">No es un diagnóstico científico. Es una conversación ordenada.</p>
      <p class="foda-advertencia"><strong>Esta herramienta no prueba nada sobre el anarquismo.</strong> Sirve para organizarse.</p>
    </header>

    <p class="foda-estado" data-foda-estado role="status" aria-live="polite">Cargando el ejemplo ilustrativo…</p>

    <div class="foda-barra" role="group" aria-label="Acciones generales del taller">
      <button type="button" class="boton boton--papel boton--pequeno" data-foda-imprimir>PDF de la matriz y el plan</button>
      <button type="button" class="boton boton--contorno boton--pequeno" data-foda-csv>Exportar CSV</button>
      <button type="button" class="boton boton--contorno boton--pequeno" data-foda-json>Exportar JSON</button>
      <label class="boton boton--contorno boton--pequeno boton--archivo">Importar JSON<input type="file" accept="application/json,.json" data-foda-importar></label>
      <button type="button" class="boton boton--contorno boton--pequeno" data-foda-ejemplo>Cargar ejemplo</button>
      <button type="button" class="boton boton--texto boton--pequeno" data-foda-vaciar>Vaciar todo</button>
    </div>
    <p class="campo-ayuda campo-ayuda--clara">Todo se queda en tu navegador: no hay servidor, ni cuenta, ni guardado automático. Si cierras sin descargar, se pierde.</p>

    <div class="foda-meta">
      <label>Organización o proyecto<input type="text" id="foda-org" data-foda-meta="org" maxlength="100" autocomplete="off" placeholder="No «el anarquismo»: una olla común, una cooperativa, una campaña."></label>
      <label>Objetivo de la sesión<input type="text" id="foda-objetivo" data-foda-meta="objetivo" maxlength="160" autocomplete="off" placeholder="Un objetivo verificable para esta conversación."></label>
      <label>Participantes (opcional)<input type="text" id="foda-participantes" data-foda-meta="participantes" maxlength="120" autocomplete="off" placeholder="Solo nombres o roles. Nada sensible."></label>
      <label>Facilitador/a<input type="text" id="foda-facilitador" data-foda-meta="facilitador" maxlength="100" autocomplete="off" placeholder="Alguien que pueda separar su rol."></label>
    </div>

    <div class="foda-cuadrantes">
      ${cuadrantes}
    </div>

    <div class="foda-tows">
      <h3>TOWS: cruzar los cuadrantes</h3>
      <p>El FODA describe. El TOWS obliga a pensar estrategias. La herramienta no genera ideas: las escriben ustedes.</p>
      <div class="foda-tows-grid">
        ${tows}
      </div>
    </div>

    <div class="foda-plan">
      <h3>Plan de una página</h3>
      <label>Objetivo del plan (una frase)<input type="text" data-foda-plan="objetivo" maxlength="200" placeholder="Ej.: abrir un segundo punto de acopio en el segundo semestre."></label>
      ${prioridades}
      <div class="foda-plan-grid foda-plan-grid--dos">
        <label>Riesgo principal<textarea data-foda-plan="riesgo" rows="3" maxlength="400" placeholder="Qué puede salir mal."></textarea></label>
        <label>Qué se hará si ocurre<textarea data-foda-plan="respuesta" rows="3" maxlength="400" placeholder="La respuesta acordada, no la improvisación."></textarea></label>
      </div>
      <label>Fecha de revisión<input type="date" data-foda-plan="revision"></label>
    </div>

    <p class="foda-cierre"><strong>Un FODA no cambia una organización.</strong> Lo hace una decisión colectiva, con responsables y revisión.</p>
    <p class="foda-nota">Origen difuso, sin un padre único. Es una heurística de conversación, no una teoría. Críticas y límites en <a href="#limites">Límites y críticas</a>.</p>
  </div>
</section>
<div id="foda-impresion" class="foda-impresion" aria-hidden="true"></div>`;
}

export function paginaTaller() {
  const secciones = parseSections(DOC.taller);
  const usadas = new Set(['foda', 'foda-impresion']);
  const buscar = (re) => secciones.find((s) => re.test(s.titulo.trim()));

  const paraQue = buscar(/^1\.\s*Para qué sirve/i);
  const guion = buscar(/^2\.\s*Guion de la herramienta/i);
  const facilitacion = buscar(/^4\.\s*Guion de facilitación/i);
  const limites = buscar(/^5\.\s*Límites y críticas/i);
  const otras = buscar(/^6\.\s*Otras herramientas/i);
  const fuentes = buscar(/^7\.\s*Fuentes y lecturas/i);

  const bloque = (sec, id, clases = 'seccion seccion--taller') => sec
    ? renderSeccion(sec, {
        id,
        clases,
        usedIds: usadas,
        stackTables: true,
        listPrefix: `${id}-item`
      })
    : '';

  const cuerpo = `<header class="hero-pagina hero-pagina--taller">
  <div class="contenedor">
    <p class="etiqueta etiqueta--hero">Taller · Caja de herramientas</p>
    <h1>Herramientas para organizarse, <em>no para probar</em>.</h1>
    <p class="hero-pagina-bajada">El FODA, el mapeo de actores y la teoría del cambio ordenan una conversación. No son evidencia científica ni reemplazan el expediente.</p>
    <p class="hero-pagina-regla"><strong>Esto no prueba que el anarquismo funcione.</strong> Sirve para que un grupo piense mejor; no para demostrar una tesis política.</p>
  </div>
</header>

${bloque(paraQue, 'para-que-sirve')}
${bloqueFoda()}
${bloque(guion, 'guion')}
${bloque(facilitacion, 'facilitacion')}
${bloque(limites, 'limites')}
${bloque(otras, 'otras-herramientas')}
${bloque(fuentes, 'fuentes-taller')}

<section class="seccion seccion--taller seccion--taller-cierre">
  <div class="contenedor">
    <p class="etiqueta etiqueta--senal">Fuera del expediente</p>
    <p class="foda-nota">Esta herramienta se mantiene fuera del expediente. Si alguna vez se usa como evidencia, se saca del taller y se somete al estándar A/B/C. Dudas o correcciones: <a href="mailto:${SITIO.contacto}">${SITIO.contacto}</a>.</p>
  </div>
</section>`;

  return documento({
    titulo: 'Taller · FODA y otras herramientas',
    descripcion: 'Taller de Isotropía: FODA y TOWS interactivo, guion de facilitación y otras herramientas para organizarse. No es evidencia científica ni prueba que el anarquismo funcione.',
    ruta: '/taller/',
    cuerpo,
    scripts: ['/js/foda.js'],
    bodyClass: 'pagina-taller'
  });
}
