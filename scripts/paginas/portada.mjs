import {
  documento,
  SALAS,
  DOMINIOS,
  CINCO_PASOS,
  OBJECIONES_PORTADA,
  GABINETE_DESTACADOS,
  PREGUNTAS_ABIERTAS,
  diagramaIsotropia,
  diagramaDominios,
  selloDeSala
} from '../lib/site.mjs';
import { escapeHtml, parseSections, renderMarkdown } from '../lib/markdown.mjs';
import { DOC } from '../lib/contenido.mjs';
import { compilarFuentes } from '../lib/bibliografia.mjs';

function hero() {
  return `<section class="hero" aria-labelledby="hero-titulo">
  <div class="contenedor hero-grid">
    <div class="hero-texto">
      <p class="etiqueta etiqueta--hero">Expediente abierto · 7 salas · 1 hipótesis</p>
      <h1 id="hero-titulo" class="hero-titular">El anarquismo<br> tiene un <em>caso</em>.</h1>
      <p class="hero-sub">Este sitio presenta el expediente.</p>
      <p class="hero-bajada"><span>No hay centro.</span> <strong>Hay evidencia.</strong></p>
      <p class="hero-intro">La pregunta no es si el anarquismo suena bien. La pregunta es si los sistemas complejos pueden funcionar sin un centro de mando. La biología, la antropología, la economía, las redes y la historia tienen algo que decir. Acá están las pruebas, las objeciones y los huecos.</p>
      <div class="hero-acciones">
        <a class="boton boton--tinta boton--grande" href="#las-siete-salas">Entrar al expediente →</a>
        <a class="boton boton--contorno" href="/mapa/">Ver el mapa completo</a>
        <a class="enlace-flecha" href="/salas/naturaleza-coopera/">Empezar por la primera prueba →</a>
      </div>
    </div>
    <div class="hero-visual">
      <span class="sello-expediente" aria-hidden="true">Expediente abierto</span>
      ${diagramaIsotropia()}
    </div>
  </div>
</section>`;
}

function hipotesis() {
  const chips = DOMINIOS.map((d) => `<a class="dominio-chip" href="#sala-${d.sala}" data-punto="${d.sala}">
      <span class="dominio-num">${d.sala}</span>
      <span class="dominio-cuerpo"><strong>${escapeHtml(d.dominio)}</strong><span>${escapeHtml(d.pregunta)}</span></span>
    </a>`).join('\n');
  return `<section class="seccion" id="hipotesis" aria-labelledby="hipotesis-titulo">
  <div class="contenedor">
    <header class="seccion-cabecera">
      <p class="etiqueta">La hipótesis</p>
      <h2 id="hipotesis-titulo">Los sistemas complejos no necesitan un centro de mando para funcionar.</h2>
      <p class="seccion-sub">Muchas veces funcionan mejor sin él.</p>
    </header>
    <div class="hipotesis-grid">
      <div class="hipotesis-texto">
        <p>Esa es la hipótesis. No se pide por fe. Se examina por dominio: qué dice la evidencia, qué no dice, qué falta y qué nos haría cambiarla.</p>
        <div class="dominios-lista" role="list" aria-label="Siete dominios del expediente">
          ${chips}
        </div>
        <p class="nota-mono">Ninguna sala termina con una victoria total. Termina con un estado de la evidencia.</p>
      </div>
      <div class="dominios-mapa" data-dominios-mapa>
        <svg class="conector-dominios" data-conector-dominios aria-hidden="true" focusable="false"><line data-conector-linea x1="0" y1="0" x2="0" y2="0"></line></svg>
        ${diagramaDominios()}
      </div>
    </div>
  </div>
</section>`;
}

function comoSeLee() {
  const pasos = CINCO_PASOS.map((p) => `<li class="paso-lectura">
      <span class="paso-num" aria-hidden="true">${p.n}</span>
      <h3>${escapeHtml(p.titulo)}</h3>
      <p>${escapeHtml(p.texto)}</p>
    </li>`).join('\n');
  return `<section class="seccion seccion--papel-2" id="como-se-lee" aria-labelledby="como-titulo">
  <div class="contenedor">
    <header class="seccion-cabecera">
      <p class="etiqueta">Cómo leer esto</p>
      <h2 id="como-titulo">Cinco pasos. Ninguno es opcional.</h2>
      <p class="seccion-sub">Cada sala tiene la misma estructura para que puedas revisarla sin confiar en nosotros.</p>
    </header>
    <ol class="pasos-lectura">
      ${pasos}
    </ol>
    <div class="sellos-explicados" role="group" aria-label="Sellos de certeza">
      <div class="sello-card">
        <p class="sello-card-sello"><span class="sello sello--a"><span class="sello-nivel">A</span><span class="sello-texto">Evidencia fuerte</span></span></p>
        <p>Consenso empírico amplio, replicado, con límites conocidos.</p>
      </div>
      <div class="sello-card">
        <p class="sello-card-sello"><span class="sello sello--b"><span class="sello-nivel">B</span><span class="sello-texto">Evidencia media</span></span></p>
        <p>Estudios sólidos, pero contestados o dependientes del contexto.</p>
      </div>
      <div class="sello-card">
        <p class="sello-card-sello"><span class="sello sello--c"><span class="sello-nivel">C</span><span class="sello-texto">Hipótesis</span></span></p>
        <p>Sugerente, sin base suficiente. Se publica para pensar, no para afirmar.</p>
      </div>
    </div>
    <div class="tres-columnas">
      <div class="tres-columna">
        <p class="etiqueta">Dato</p>
        <p>Lo que se observó, con su incertidumbre.</p>
      </div>
      <div class="tres-columna">
        <p class="etiqueta">Interpretación</p>
        <p>Lo que creemos que significa.</p>
      </div>
      <div class="tres-columna">
        <p class="etiqueta">Valor</p>
        <p>Lo que elegimos como bueno. La ciencia no decide esto por nosotros.</p>
      </div>
    </div>
    <p class="nota-cierre">La ciencia puede mostrar que algo es posible, qué cuesta y qué condiciones necesita. No puede probar que la libertad sea mejor. Eso lo firmas tú.</p>
  </div>
</section>`;
}

function tarjetasSalas() {
  const cards = SALAS.map((sala) => `<article class="tarjeta-sala${sala.disponible ? '' : ' tarjeta-sala--preparacion'}" id="sala-${sala.n}">
      <div class="tarjeta-sala-top">
        <span class="tarjeta-num" aria-hidden="true">${sala.n}</span>
        ${selloDeSala(sala, { extra: 'sello--mini' })}
      </div>
      <p class="etiqueta">${escapeHtml(sala.dominio)}</p>
      <h3>${escapeHtml(sala.titulo)}</h3>
      <p class="tarjeta-pregunta">${escapeHtml(sala.pregunta)}</p>
      <p class="tarjeta-resumen">${escapeHtml(sala.resumen)}</p>
      <p class="tarjeta-estado">${sala.disponible ? 'Abierta' : 'En preparación'}</p>
      <a class="boton ${sala.disponible ? 'boton--tinta' : 'boton--contorno'} boton--pequeno" href="${sala.disponible ? sala.ruta : `/mapa/#sala-${sala.n}`}">${sala.cta}</a>
    </article>`).join('\n');
  return `<section class="seccion" id="las-siete-salas" aria-labelledby="salas-titulo">
  <div class="contenedor">
    <header class="seccion-cabecera">
      <p class="etiqueta">El expediente</p>
      <h2 id="salas-titulo">Siete salas.</h2>
      <p class="seccion-sub">Un mismo cargo de fondo.</p>
      <p>Cada sala examina un pedazo de la hipótesis. Algunas ya están abiertas; las demás tienen el expediente en preparación y muestran su cargo, su objeción y sus fuentes en el mapa.</p>
    </header>
    <div class="grilla-salas">
      ${cards}
    </div>
    <p class="nota-cierre">Una sala sin objeción no está lista. Una sala con veredicto A no es una victoria: es una afirmación que todavía resiste.</p>
  </div>
</section>`;
}

function dinamicas() {
  return `<section class="seccion" id="dinamicas" aria-labelledby="dinamicas-titulo">
  <div class="contenedor">
    <header class="seccion-cabecera">
      <p class="etiqueta">Prueba tú</p>
      <h2 id="dinamicas-titulo">No te pido que me creas.</h2>
      <p class="seccion-sub">Te doy las herramientas.</p>
      <p>Una idea se entiende mejor cuando la haces funcionar, la rompes y ves qué la sostiene. Estas son las dinámicas del expediente. Todas son modelos, no profecías.</p>
    </header>
    <div class="grilla-dinamicas">
      <article class="tarjeta-dinamica">
        <p class="etiqueta etiqueta--senal">Sala 01 · Teoría de juegos</p>
        <h3>El torneo de la ayuda mutua</h3>
        <p>Cinco estrategias. Un vecindario. Cambia el horizonte, el ruido y la memoria. Mira quién coopera cuando nadie vigila.</p>
        <a class="boton boton--tinta" href="/salas/naturaleza-coopera/#dinamica">Jugar el torneo →</a>
      </article>
      <article class="tarjeta-dinamica">
        <p class="etiqueta etiqueta--senal">Sala 06 · Tablero de datos</p>
        <h3>El tablero del exceso</h3>
        <p>Un tercio de la comida se pierde. La ropa dura cada vez menos. Los materiales extraídos se triplicaron. Toca las cifras y mira dónde se rompe la cadena.</p>
        <a class="boton boton--tinta" href="/salas/producir/#dinamica">Abrir el tablero →</a>
      </article>
      <article class="tarjeta-dinamica tarjeta-dinamica--preparacion">
        <p class="etiqueta">Sala 03 · En preparación</p>
        <h3>Gestiona un común</h3>
        <p>Define límites, monitorea, sanciona y da voz. ¿Cuántas reglas necesitas para que el pozo no se seque?</p>
        <a class="boton boton--contorno" href="/mapa/#sala-03">Probar el común → <span class="nota-mini">(en preparación)</span></a>
      </article>
    </div>
    <p class="nota-mono">Los modelos son ilustrativos. Las cifras reales están en la sala de datos.</p>
  </div>
</section>`;
}

function objeciones() {
  const cards = OBJECIONES_PORTADA.map((o) => `<article class="objecion-portada">
      <p class="etiqueta etiqueta--senal">Objeción ${o.n}</p>
      <h3>${escapeHtml(o.titulo)}</h3>
      <p class="objecion-fuerte"><span>Versión fuerte</span>${escapeHtml(o.fuerte)}</p>
      <p class="objecion-respuesta"><span>Qué responde el expediente</span>${escapeHtml(o.respuesta)}</p>
      <p class="objecion-veredicto">Veredicto: <strong>${escapeHtml(o.veredicto)}</strong></p>
      <a class="enlace-flecha enlace-flecha--clara" href="/objeciones/#ficha-${o.n}">Ver la objeción completa →</a>
    </article>`).join('\n');
  return `<section class="seccion seccion--tinta" id="objeciones" aria-labelledby="objeciones-titulo">
  <div class="contenedor">
    <header class="seccion-cabecera">
      <p class="etiqueta etiqueta--senal">La objeción no es un adorno</p>
      <h2 id="objeciones-titulo">Si tu idea no aguanta la mejor crítica, no aguanta nada.</h2>
      <p>Ponemos la objeción al centro porque un expediente sin contradicción es propaganda. Estas son las tres que más nos complican.</p>
    </header>
    <div class="grilla-objeciones-portada">
      ${cards}
    </div>
    <div class="seccion-acciones">
      <a class="boton boton--senal" href="/objeciones/">Entrar a la máquina de objeciones →</a>
      <p class="nota-clara">Elige una objeción. Te mostramos la versión más fuerte, la evidencia y lo que queda abierto.</p>
    </div>
  </div>
</section>`;
}

function gabinete() {
  const cards = GABINETE_DESTACADOS.map((t) => `<article class="tarjeta-testigo">
      <p class="etiqueta">${escapeHtml(t.campo)}</p>
      <h3><a href="/gabinete/#${t.id}">${escapeHtml(t.nombre)}</a></h3>
      <p class="testigo-idea">${escapeHtml(t.idea)}</p>
      <dl class="testigo-tomar-dejar">
        <dt>Qué tomar</dt>
        <dd>${escapeHtml(t.tomar)}</dd>
        <dt>Qué dejar</dt>
        <dd>${escapeHtml(t.dejar)}</dd>
      </dl>
    </article>`).join('\n');
  return `<section class="seccion" id="gabinete" aria-labelledby="gabinete-titulo">
  <div class="contenedor">
    <header class="seccion-cabecera">
      <p class="etiqueta">Testigos</p>
      <h2 id="gabinete-titulo">Nadie entra entero al expediente.</h2>
      <p>De cada pensador o disciplina tomamos lo que sirve y dejamos lo que no. No hay santos ni antepasados intocables.</p>
    </header>
    <div class="grilla-testigos">
      ${cards}
    </div>
    <div class="seccion-acciones">
      <a class="boton boton--tinta" href="/gabinete/">Ver el gabinete completo →</a>
    </div>
  </div>
</section>`;
}

function taller() {
  return `<section class="seccion seccion--tinta seccion--taller" id="taller" aria-labelledby="taller-titulo">
  <div class="contenedor taller-portada">
    <div class="taller-portada-texto">
      <p class="etiqueta etiqueta--senal">Caja de herramientas · No es evidencia</p>
      <h2 id="taller-titulo">Para organizarse también hacen falta herramientas.</h2>
      <p>El FODA, el mapeo de actores y la teoría del cambio no prueban que el anarquismo funcione. Sirven para ordenar una asamblea, una cooperativa, una campaña o una olla común. Por eso viven en el taller, no en las salas.</p>
    </div>
    <div class="taller-portada-tarjeta">
      <p class="etiqueta etiqueta--senal">Herramienta</p>
      <h3>FODA interactivo</h3>
      <p>Hagan el diagnóstico de su organización. Cárguenlo, discútanlo, expórtenlo. La app no decide por ustedes.</p>
      <a class="boton boton--papel" href="/taller/">Abrir el taller →</a>
      <p class="nota-clara">Ninguna herramienta de gestión se usa como prueba en el expediente.</p>
    </div>
  </div>
</section>`;
}

function noSabemos() {
  const lista = PREGUNTAS_ABIERTAS.map((p) => `<li>${escapeHtml(p)}</li>`).join('\n');
  return `<section class="seccion" id="no-sabemos" aria-labelledby="sabemos-titulo">
  <div class="contenedor">
    <header class="seccion-cabecera">
      <p class="etiqueta">El hueco también es parte del expediente</p>
      <h2 id="sabemos-titulo">Lo que no sabemos.</h2>
      <p>La ciencia no solo se define por lo que afirma. También por lo que todavía no puede responder.</p>
    </header>
    <ol class="preguntas-abiertas">
      ${lista}
    </ol>
    <p class="nota-cierre">Si tienes evidencia que responda alguna de estas preguntas, el expediente se actualiza. Las correcciones son públicas.</p>
  </div>
</section>`;
}

function plantillasExpediente() {
  const portada = `<template id="tpl-portada">
  <section class="exp-bloque exp-portada">
    <p class="exp-etiqueta">Expediente Isotropía · ALC / Contrapensar</p>
    <h1>El anarquismo tiene un caso.</h1>
    <p class="exp-grande">No hay centro. Hay evidencia.</p>
    <p><strong>Hipótesis:</strong> los sistemas complejos no necesitan un centro de mando para funcionar; muchas veces funcionan mejor sin él. Este expediente la examina por dominio: qué dice la evidencia, qué no dice, qué falta y qué nos haría cambiarla.</p>
    <h2>Cómo se lee</h2>
    <ol>
      <li><strong>Cargo.</strong> La afirmación que se somete a prueba.</li>
      <li><strong>Pruebas.</strong> Datos, estudios, casos y modelos.</li>
      <li><strong>Objeción.</strong> La mejor versión de la crítica.</li>
      <li><strong>Veredicto provisional.</strong> A, B o C: qué se puede afirmar hoy y qué no.</li>
      <li><strong>Dinámica.</strong> Una simulación o un tablero para tocar la idea con las manos.</li>
    </ol>
    <h2>Regla de tres columnas</h2>
    <p><strong>Dato:</strong> lo que se observó, con su incertidumbre. <strong>Interpretación:</strong> lo que creemos que significa. <strong>Valor:</strong> lo que elegimos como bueno. La ciencia no decide esto último por nosotros.</p>
    <p class="exp-nota">Sellos de certeza: A · Evidencia fuerte · B · Evidencia media · C · Hipótesis. Ninguna sala termina con una victoria total. Termina con un estado de la evidencia.</p>
    <p class="exp-nota">Contenido CC BY-SA 4.0 (propuesta en revisión). Código MIT. Datos según su fuente. Sitio sin cookies ni rastreo.</p>
  </section>
  </template>`;

  const salas = SALAS.map((s) => `<template id="tpl-sala-${s.n}">
  <section class="exp-bloque exp-sala">
    <p class="exp-etiqueta">Sala ${s.n} · ${escapeHtml(s.dominio)} · ${s.disponible ? 'Abierta' : 'En preparación'}</p>
    <h2>${escapeHtml(s.titulo)}</h2>
    <p class="exp-pregunta">${escapeHtml(s.pregunta)}</p>
    <p><strong>Cargo:</strong> ${escapeHtml(s.cargo)}</p>
    <p>${escapeHtml(s.resumenMapa)}</p>
    <p><strong>Veredicto provisional:</strong> ${escapeHtml(s.veredictoCompleto)}.</p>
    <p class="exp-nota">${s.disponible ? `Texto completo en isotropia.antarquia.cl${s.ruta}` : 'Sala en preparación: esta es su ficha del mapa del argumento.'}</p>
  </section>
  </template>`).join('\n');

  const seccionesObj = parseSections(DOC.objeciones);
  const objeciones = seccionesObj
    .filter((s) => /^Ficha\s+\d+/i.test(s.titulo))
    .map((sec) => {
      const num = sec.titulo.match(/Ficha\s+(\d+)/i)[1];
      const titulo = sec.titulo.replace(/^Ficha\s+\d+\s*·\s*/i, '');
      const fuerte = sec.subsecciones.find((s) => /versión fuerte/i.test(s.titulo));
      const respuesta = sec.subsecciones.find((s) => /^La respuesta/i.test(s.titulo));
      const abierto = sec.subsecciones.find((s) => /^Lo que queda abierto/i.test(s.titulo));
      return `<template id="tpl-objecion-${num}">
  <section class="exp-bloque exp-objecion">
    <p class="exp-etiqueta">Objeción ${num} · Máquina de objeciones</p>
    <h3>${escapeHtml(titulo)}</h3>
    ${renderMarkdown(sec.cuerpo)}
    ${fuerte ? `<h4>La versión fuerte</h4>${renderMarkdown(fuerte.cuerpo)}` : ''}
    ${respuesta ? `<h4>La respuesta</h4>${renderMarkdown(respuesta.cuerpo)}` : ''}
    ${abierto ? `<h4>Lo que queda abierto</h4>${renderMarkdown(abierto.cuerpo)}` : ''}
  </section>
  </template>`;
    }).join('\n');

  const grupos = compilarFuentes();
  const bibliografia = `<template id="tpl-bibliografia">
  <section class="exp-bloque exp-bib">
    <h2>Bibliografía completa</h2>
    <p class="exp-nota">Fuentes citadas en las salas, el caso, el gabinete, las objeciones y el taller. Listado con enlaces en isotropia.antarquia.cl/fuentes/.</p>
    ${grupos.map((g) => `<div class="exp-bib-grupo">
      <h4>${escapeHtml(g.contexto)} · ${escapeHtml(g.titulo)}</h4>
      <ul>${g.items.map((it) => `<li>${it.html}</li>`).join('')}</ul>
    </div>`).join('\n')}
  </section>
  </template>`;

  const notas = `<template id="tpl-notas">
  <section class="exp-bloque exp-notas">
    <h2>Hoja de notas</h2>
    <p class="exp-nota">Para discutir en asamblea, en el grupo o en clase.</p>
    <div class="lineas-notas" aria-hidden="true">${'<span></span>'.repeat(26)}</div>
  </section>
  </template>`;

  return `${portada}\n${salas}\n${objeciones}\n${bibliografia}\n${notas}`;
}

function expediente() {
  const salasChecks = SALAS.map((s) => `<label class="check"><input type="checkbox" data-expediente value="sala-${s.n}"${s.n === '01' || s.n === '06' ? ' checked' : ''}> <span><strong>Sala ${s.n}</strong> · ${escapeHtml(s.titulo)}${s.disponible ? '' : ' <em class="nota-mini">(en preparación)</em>'}</span></label>`).join('\n');
  const objecionesSub = [1, 2, 3, 4].map((n) => `<label class="check"><input type="checkbox" data-expediente-objecion value="ficha-0${n}" checked> <span>Ficha 0${n}</span></label>`).join('\n');
  return `<section class="seccion seccion--expediente" id="armar" aria-labelledby="armar-titulo">
  <div class="contenedor">
    <header class="seccion-cabecera">
      <p class="etiqueta">Para llevar</p>
      <h2 id="armar-titulo">Armá tu expediente.</h2>
      <p>Elige las salas, las objeciones y los datos que te sirvan. Descarga un PDF para leer en asamblea, compartir en el grupo o discutir en clase. Sin cuenta, sin correo, sin rastreo: todo se arma en tu navegador.</p>
    </header>
    <div class="expediente-constructor" data-expediente-constructor>
      <form class="expediente-form" id="expediente-form" novalidate>
        <fieldset class="expediente-grupo">
          <legend>Qué incluir</legend>
          <div class="expediente-check-grid">
            <label class="check"><input type="checkbox" data-expediente value="portada" checked> <span><strong>Portada y método</strong> · hipótesis, cinco pasos y regla de tres columnas</span></label>
            ${salasChecks}
            <label class="check"><input type="checkbox" data-expediente value="objeciones"> <span><strong>Objeciones seleccionadas</strong> · versión fuerte, respuesta y preguntas abiertas</span></label>
          </div>
          <fieldset class="expediente-sub" data-expediente-objeciones hidden>
            <legend>Cuáles objeciones</legend>
            <div class="expediente-check-grid expediente-check-grid--sub">
              ${objecionesSub}
            </div>
          </fieldset>
          <div class="expediente-check-grid expediente-check-grid--final">
            <label class="check"><input type="checkbox" data-expediente value="bibliografia" checked> <span><strong>Bibliografía completa</strong> · fuentes compiladas de todo el sitio</span></label>
            <label class="check"><input type="checkbox" data-expediente value="notas"> <span><strong>Hoja de notas en blanco</strong> · para escribir a mano</span></label>
          </div>
        </fieldset>
        <div class="expediente-acciones">
          <button type="submit" class="boton boton--senal">Generar PDF del expediente</button>
          <button type="button" class="boton boton--contorno" data-expediente-png>Descargar solo portada (PNG)</button>
          <button type="button" class="boton boton--texto" data-expediente-sugerida>Usar selección sugerida</button>
          <button type="button" class="boton boton--texto" data-expediente-limpiar>Limpiar selección</button>
        </div>
        <p class="expediente-estado" data-expediente-estado role="status" aria-live="polite">Selección sugerida: Portada y método + Sala 01 + Sala 06 + Bibliografía.</p>
      </form>
      <aside class="expediente-nota">
        <p class="etiqueta">Cómo funciona</p>
        <ul class="lista-simple">
          <li>El PDF se arma con el contenido público del sitio. Se abre el diálogo de impresión: elige «Guardar como PDF».</li>
          <li>La portada PNG es un afiche de 1200 × 1600 px.</li>
          <li>Nada sale de tu navegador. No hay cuentas, ni correo, ni cookies, ni servidor de por medio.</li>
          <li>Las salas 02, 03, 05 y 07 están en preparación: su ficha resume el cargo y el veredicto del mapa.</li>
        </ul>
        <p class="nota-mini">Contenido CC BY-SA 4.0 (propuesta en revisión). Código MIT. Los datos, según su fuente.</p>
      </aside>
    </div>
  </div>
</section>
<div id="expediente-impresion" class="expediente-impresion" aria-hidden="true"></div>
${plantillasExpediente()}`;
}

export function paginaPortada({ beta = false } = {}) {
  const cuerpo = `${hero()}
${hipotesis()}
${comoSeLee()}
${tarjetasSalas()}
${dinamicas()}
${objeciones()}
${gabinete()}
${taller()}
${noSabemos()}
${expediente()}`;
  return documento({
    titulo: 'Isotropía',
    descripcion: 'Isotropía: el expediente científico del anarquismo. Siete salas, una hipótesis y todas las objeciones sobre la mesa. No hay centro. Hay evidencia.',
    ruta: '/',
    cuerpo,
    beta,
    bodyClass: 'pagina-portada'
  });
}
