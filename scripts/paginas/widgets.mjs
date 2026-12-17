import { escapeHtml } from '../lib/markdown.mjs';

const fmt = (n, dec = 1) => new Intl.NumberFormat('es-CL', { minimumFractionDigits: dec, maximumFractionDigits: dec }).format(n);

export function widgetTorneo() {
  return `<section class="widget widget--sim" id="dinamica" aria-labelledby="torneo-titulo">
  <header class="widget-cabecera">
    <p class="etiqueta etiqueta--senal">Dinámica · modelo ilustrativo</p>
    <h2 id="torneo-titulo">El torneo de la ayuda mutua</h2>
    <p class="widget-sub">Cinco estrategias. Un vecindario. Tú decides las reglas.</p>
    <p class="widget-bajada">Esto es un modelo de dilema del prisionero repetido. No predice sociedades. Muestra cómo cambian los incentivos.</p>
  </header>
  <div class="sim sim-torneo" data-sim="torneo">
    <fieldset class="sim-controles">
      <legend>Reglas del torneo</legend>
      <div class="campo">
        <span class="campo-etiqueta">Escenario</span>
        <div class="chips" role="group" aria-label="Escenarios del torneo">
          <button type="button" class="chip" data-escenario="larga" aria-pressed="true">Larga memoria</button>
          <button type="button" class="chip" data-escenario="corta" aria-pressed="false">Horizonte corto</button>
          <button type="button" class="chip" data-escenario="ruido" aria-pressed="false">Con ruido</button>
          <button type="button" class="chip" data-escenario="sin-vigilancia" aria-pressed="false">Sin vigilancia</button>
        </div>
      </div>
      <div class="campo">
        <div class="campo-cabecera"><label for="torneo-rondas">Rondas por pareja</label><output id="torneo-rondas-valor">100</output></div>
        <input type="range" id="torneo-rondas" min="5" max="200" step="5" value="100">
        <div class="campo-escala"><span>5</span><span>200</span></div>
      </div>
      <div class="campo">
        <div class="campo-cabecera"><label for="torneo-ruido">Ruido</label><output id="torneo-ruido-valor">1%</output></div>
        <input type="range" id="torneo-ruido" min="0" max="10" step="1" value="1">
        <div class="campo-escala"><span>0%</span><span>10%</span></div>
      </div>
      <div class="campo">
        <div class="campo-cabecera"><label for="torneo-reencuentro">Probabilidad de reencuentro</label><output id="torneo-reencuentro-valor">100%</output></div>
        <input type="range" id="torneo-reencuentro" min="0" max="100" step="5" value="100">
        <div class="campo-escala"><span>0%</span><span>100%</span></div>
      </div>
      <div class="campo">
        <div class="campo-cabecera"><label for="torneo-poblacion">Población</label><output id="torneo-poblacion-valor">40</output></div>
        <input type="range" id="torneo-poblacion" min="20" max="100" step="5" value="40">
        <div class="campo-escala"><span>20</span><span>100</span></div>
      </div>
      <div class="campo campo--interruptor">
        <input type="checkbox" id="torneo-memoria" class="interruptor">
        <label for="torneo-memoria">Memoria y reputación entre encuentros</label>
        <p class="campo-ayuda">Con memoria, las estrategias recíprocas recuerdan la fama del rival: si su tasa observada de defección supera el 50%, empiezan defendiéndose.</p>
      </div>
      <div class="sim-botones">
        <button type="button" class="boton boton--tinta" data-torneo-correr>Correr torneo</button>
        <button type="button" class="boton boton--contorno" data-torneo-reiniciar>Reiniciar</button>
      </div>
      <details class="sim-leyenda">
        <summary>Las cinco estrategias y los pagos</summary>
        <ul class="lista-simple">
          <li><strong>Siempre coopera.</strong> No se defiende nunca.</li>
          <li><strong>Siempre defecta.</strong> Nunca coopera.</li>
          <li><strong>Ojo por ojo.</strong> Empieza cooperando; después copia lo que hizo el otro en la ronda anterior.</li>
          <li><strong>Generoso.</strong> Como ojo por ojo, pero a veces perdona una defección (1 de cada 3).</li>
          <li><strong>Rencoroso.</strong> Coopera hasta que recibe una defección; después defecta para siempre.</li>
        </ul>
        <div class="tabla-envoltura">
          <table class="tabla tabla--pagos">
            <caption class="visualmente-oculto">Matriz de pagos del dilema del prisionero</caption>
            <thead><tr><th scope="col"><span class="visualmente-oculto">Tu acción</span></th><th scope="col">Otro coopera</th><th scope="col">Otro defecta</th></tr></thead>
            <tbody>
              <tr><th scope="row">Tú cooperas</th><td class="celda--centro">3 / 3</td><td class="celda--centro">0 / 5</td></tr>
              <tr><th scope="row">Tú defectas</th><td class="celda--centro">5 / 0</td><td class="celda--centro">1 / 1</td></tr>
            </tbody>
          </table>
        </div>
      </details>
    </fieldset>
    <div class="sim-panel">
      <p class="sim-estado" data-torneo-estado role="status">Cargando evidencia…</p>
      <figure class="sim-figura">
        <svg id="torneo-grafico" class="sim-grafico" viewBox="0 0 640 330" role="img" aria-labelledby="torneo-grafico-titulo torneo-grafico-desc">
          <title id="torneo-grafico-titulo">Puntaje promedio por estrategia</title>
          <desc id="torneo-grafico-desc">El gráfico se completa al correr el torneo.</desc>
        </svg>
        <figcaption>Puntaje promedio por partida. La línea de puntos marca el puntaje de «siempre defecta» como referencia.</figcaption>
      </figure>
      <div class="sim-resultado" data-torneo-resultado aria-live="polite"></div>
    </div>
  </div>
  <details class="tabla-datos">
    <summary>Ver tabla de datos</summary>
    <div class="tabla-envoltura">
      <table class="tabla" id="torneo-tabla">
        <caption data-torneo-caption>Resultados del torneo</caption>
        <thead><tr><th scope="col">Estrategia</th><th scope="col" class="celda--der">Partidas</th><th scope="col" class="celda--der">Rondas</th><th scope="col" class="celda--der">Puntaje total</th><th scope="col" class="celda--der">Puntaje por partida</th><th scope="col" class="celda--der">Cooperación</th></tr></thead>
        <tbody data-torneo-cuerpo><tr><td colspan="6">Corre el torneo para ver los datos.</td></tr></tbody>
      </table>
    </div>
  </details>
  <div class="sim-conclusion">
    <p class="etiqueta etiqueta--senal">Conclusión fija</p>
    <p>La cooperación no es un milagro ni una obligación moral. Es una estrategia que depende del futuro, de la información y de la memoria. Cuando esas condiciones se rompen, se rompe también la cooperación.</p>
  </div>
  <p class="sim-advertencia">Modelo ilustrativo basado en Axelrod (1984), Nowak (2006) y Nowak y Sigmund (1992, 1993). Los pagos y las estrategias son simplificaciones. No es una predicción empírica.</p>
  <div class="sim-acciones">
    <button type="button" class="boton boton--contorno" data-torneo-csv>Descargar CSV</button>
  </div>
</section>`;
}

export function widgetRedes() {
  return `<section class="widget widget--sim" id="dinamica" aria-labelledby="redes-titulo">
  <header class="widget-cabecera">
    <p class="etiqueta etiqueta--senal">Dinámica · modelo ilustrativo</p>
    <h2 id="redes-titulo">El experimento de los nodos</h2>
    <p class="widget-sub">La misma red que resiste el accidente puede desarmarse ante un ataque dirigido.</p>
    <p class="widget-bajada">Cambia el modelo, el tamaño, la estrategia y la fracción removida. Mira cómo cambia la componente gigante.</p>
  </header>
  <div class="sim sim-redes" data-sim="redes">
    <fieldset class="sim-controles">
      <legend>Modelo y ataque</legend>
      <div class="campo">
        <span class="campo-etiqueta">Escenarios</span>
        <div class="chips" role="group" aria-label="Escenarios de red">
          <button type="button" class="chip" data-preset="francotirador">El francotirador</button>
          <button type="button" class="chip" data-preset="accidente">El accidente</button>
          <button type="button" class="chip" data-preset="estrella">La estrella</button>
          <button type="button" class="chip" data-preset="malla">La malla</button>
          <button type="button" class="chip" data-preset="mundo-chico">El mundo chico</button>
        </div>
      </div>
      <div class="campo">
        <label for="red-modelo">Modelo de red</label>
        <select id="red-modelo">
          <option value="erdos-renyi">Aleatoria (Erdős–Rényi)</option>
          <option value="watts-strogatz">Mundo pequeño (Watts–Strogatz)</option>
          <option value="barabasi-albert" selected>Libre de escala (Barabási–Albert)</option>
          <option value="star">Estrella</option>
          <option value="lattice">Malla regular</option>
        </select>
      </div>
      <div class="campo">
        <div class="campo-cabecera"><label for="red-n">Nodos</label><output id="red-n-valor">500</output></div>
        <input type="range" id="red-n" min="100" max="1000" step="50" value="500">
        <div class="campo-escala"><span>100</span><span>1000</span></div>
      </div>
      <div class="campo" id="red-campo-k">
        <div class="campo-cabecera"><label for="red-k">Grado medio (k)</label><output id="red-k-valor">4</output></div>
        <input type="range" id="red-k" min="2" max="12" step="2" value="4">
        <div class="campo-escala"><span>2</span><span>12</span></div>
      </div>
      <div class="campo" id="red-campo-m" hidden>
        <div class="campo-cabecera"><label for="red-m">Enlaces por nodo nuevo (m)</label><output id="red-m-valor">2</output></div>
        <input type="range" id="red-m" min="1" max="5" step="1" value="2">
        <div class="campo-escala"><span>1</span><span>5</span></div>
      </div>
      <div class="campo" id="red-campo-beta" hidden>
        <div class="campo-cabecera"><label for="red-beta">Reconexión (β)</label><output id="red-beta-valor">0,10</output></div>
        <input type="range" id="red-beta" min="0" max="1" step="0.01" value="0.10">
        <div class="campo-escala"><span>0</span><span>1</span></div>
      </div>
      <div class="campo">
        <span class="campo-etiqueta">Estrategia de remoción</span>
        <div class="radios">
          <label><input type="radio" name="red-estrategia" value="random"> Aleatoria</label>
          <label><input type="radio" name="red-estrategia" value="degree" checked> Por grado (adaptativo)</label>
          <label><input type="radio" name="red-estrategia" value="betweenness"> Por intermediación (aprox.)</label>
        </div>
      </div>
      <div class="campo">
        <div class="campo-cabecera"><label for="red-f">Fracción de nodos removidos (f)</label><output id="red-f-valor">0,20</output></div>
        <input type="range" id="red-f" min="0" max="0.9" step="0.01" value="0.20">
        <div class="campo-escala"><span>0</span><span>0,9</span></div>
      </div>
      <div class="campo campo--doble">
        <div>
          <label for="red-semilla">Semilla</label>
          <input type="number" id="red-semilla" min="1" max="99999" step="1" value="42" inputmode="numeric">
        </div>
        <div class="campo--check">
          <input type="checkbox" id="red-comparar" checked>
          <label for="red-comparar">Comparar con falla aleatoria</label>
        </div>
      </div>
      <div class="sim-botones">
        <button type="button" class="boton boton--contorno" data-redes-reiniciar>Reiniciar</button>
      </div>
      <p class="campo-ayuda">La intermediación usa una aproximación estática con 32 fuentes y se recalcula al cambiar la red. El ataque dirigido supone información completa de la red.</p>
    </fieldset>
    <div class="sim-panel">
      <p class="sim-estado" data-redes-estado role="status" aria-live="polite">Dibujando la red…</p>
      <figure class="sim-figura sim-figura--red">
        <svg id="red-grafo" class="sim-red" viewBox="0 0 600 400" role="img" aria-label="Diagrama de la red. Se completa al calcular el modelo."></svg>
        <figcaption data-redes-pie>Modelo ilustrativo. No es una predicción empírica.</figcaption>
      </figure>
      <figure class="sim-figura">
        <svg id="red-grafico" class="sim-grafico" viewBox="0 0 640 360" role="img" aria-labelledby="red-grafico-titulo red-grafico-desc">
          <title id="red-grafico-titulo">Robustez de la red</title>
          <desc id="red-grafico-desc">Curva de la componente gigante en función de la fracción de nodos removidos.</desc>
        </svg>
        <figcaption>Fracción de la componente gigante (LCC) según la fracción de nodos removidos. Modelo, no predicción.</figcaption>
      </figure>
      <div class="sim-resultado" data-redes-lectura aria-live="polite"></div>
    </div>
  </div>
  <details class="tabla-datos">
    <summary>Ver tabla de datos</summary>
    <div class="tabla-envoltura">
      <table class="tabla" id="red-tabla">
        <caption id="red-tabla-caption">Resultados de la simulación</caption>
        <thead><tr><th scope="col" class="celda--der">f</th><th scope="col" class="celda--der">LCC aleatoria</th><th scope="col" class="celda--der" id="red-th-dir">LCC por grado</th><th scope="col" class="celda--der">Componentes</th><th scope="col" class="celda--der">Camino medio</th></tr></thead>
        <tbody id="red-tabla-cuerpo"><tr><td colspan="5">La tabla se completa al calcular el modelo.</td></tr></tbody>
      </table>
    </div>
    <p class="campo-ayuda" data-redes-nota-metricas>Camino medio y eficiencia global se calculan sobre la estrategia seleccionada. Para redes grandes se usa una muestra determinista de fuentes BFS; la componente gigante y los componentes son exactos.</p>
  </details>
  <div class="sim-conclusion">
    <p class="etiqueta etiqueta--senal">Conclusión fija</p>
    <p><strong>La descentralización protege contra el error, no contra la inteligencia dirigida.</strong> Y la topología no es destino: la redundancia, la diversidad de rutas y la distribución del poder importan más que la etiqueta.</p>
  </div>
  <p class="sim-advertencia">Modelo ilustrativo basado en Barabási y Albert (1999), Albert, Jeong y Barabási (2000), Watts y Strogatz (1998) y Baran (1964). Las redes son abstractas; no representan instituciones, geografía ni poder. Quitar un nodo no es capturar, coaccionar ni convencer a una persona. No es una predicción empírica.</p>
  <div class="sim-acciones">
    <button type="button" class="boton boton--contorno" data-redes-csv>Descargar CSV</button>
  </div>
</section>`;
}

export function cadenasPorDefecto() {
  return calcularCadena(14, 5, 7, 12);
}

export function calcularCadena(p1, p2, p3, p4) {
  const nombres = [
    'Pérdidas en cosecha y logística',
    'Rechazo comercial por cosmética',
    'Desperdicio en comercio y servicios',
    'Desperdicio en hogares'
  ];
  const porcentajes = [p1, p2, p3, p4];
  let restante = 100;
  const etapas = porcentajes.map((pct, i) => {
    const perdida = restante * (pct / 100);
    restante -= perdida;
    return { nombre: nombres[i], pct, perdida, restante, acumulada: 100 - restante };
  });
  return { etapas, consumo: restante, perdidaTotal: 100 - restante };
}

function tablaCadenaHtml(cadena) {
  const filas = cadena.etapas.map((e) => `<tr><td data-label="Etapa">${escapeHtml(e.nombre)}</td><td class="celda--der" data-label="Palanca">${e.pct}%</td><td class="celda--der" data-label="Pérdida (u)">${fmt(e.perdida)}</td><td class="celda--der" data-label="Consumo restante (u)">${fmt(e.restante)}</td></tr>`).join('');
  return `${filas}<tr class="fila-total"><td data-label="Etapa"><strong>Consumo final</strong></td><td class="celda--der" data-label="Palanca">—</td><td class="celda--der" data-label="Pérdida total">${fmt(cadena.perdidaTotal)}</td><td class="celda--der" data-label="Consumo restante (u)"><strong>${fmt(cadena.consumo)}</strong></td></tr>`;
}

function tarjetaIndicador({ n, titulo, cifra, unidad, texto, fuente, url, nota, certeza }) {
  return `<article class="indicador">
    <div class="indicador-cabecera">
      <p class="etiqueta">${escapeHtml(n)} · ${escapeHtml(titulo)}</p>
      <span class="sello sello--mini sello--${certeza === 'A' ? 'a' : certeza === 'C' ? 'c' : 'b'}" role="img" aria-label="Certeza ${certeza}"><span class="sello-nivel">${certeza}</span></span>
    </div>
    <p class="indicador-cifra">${cifra}<span class="indicador-unidad">${escapeHtml(unidad)}</span></p>
    <p class="indicador-texto">${texto}</p>
    <p class="indicador-fuente">Fuente: ${escapeHtml(fuente)}</p>
    <div class="indicador-enlaces">
      <a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">Ver fuente ↗</a>
      <details class="indicador-nota"><summary>Advertencia metodológica</summary><p>${escapeHtml(nota)}</p></details>
    </div>
  </article>`;
}

function barraComparativa({ etiqueta, valor, max, texto, clase = '' }) {
  const ancho = Math.max(0, Math.min(100, (valor / max) * 100));
  return `<div class="barra-fila">
    <div class="barra-etiqueta"><span>${escapeHtml(etiqueta)}</span><strong>${escapeHtml(texto)}</strong></div>
    <svg class="barra-svg" viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <rect x="0" y="0" width="100" height="10" class="barra-pista"/>
      <rect x="0" y="0" width="${ancho.toFixed(1)}" height="10" class="barra-valor ${clase}"/>
    </svg>
  </div>`;
}

export function widgetTablero(datos) {
  const porId = Object.fromEntries(datos.map((d) => [d.id, d]));
  const cadena = cadenasPorDefecto();
  const cards = [
    tarjetaIndicador({
      n: '01',
      titulo: 'Comida desperdiciada',
      cifra: '1.050 <span class="indicador-mil">M t</span>',
      unidad: 'de alimentos en 2022',
      texto: 'El <strong>19%</strong> de los alimentos disponibles para consumo se desperdició. Son <strong>132 kg por persona</strong> al año.',
      fuente: 'PNUMA, Food Waste Index 2024',
      url: porId['alimentos-desperdicio-pnuma-2022'].url,
      nota: porId['alimentos-desperdicio-pnuma-2022'].nota_metodologica,
      certeza: 'B'
    }),
    tarjetaIndicador({
      n: '02',
      titulo: 'Ropa que se quema o entierra',
      cifra: '1 <span class="indicador-mil">camión</span>',
      unidad: 'de ropa por segundo',
      texto: 'Menos del <strong>1%</strong> de la ropa usada se recicla en ropa nueva. La producción mundial <strong>se duplicó entre 2000 y 2015</strong>.',
      fuente: 'Ellen MacArthur Foundation, A New Textiles Economy (2017)',
      url: porId['ropa-produccion-duplicada'].url,
      nota: porId['ropa-produccion-duplicada'].nota_metodologica,
      certeza: 'B'
    }),
    tarjetaIndicador({
      n: '03',
      titulo: 'Materiales extraídos',
      cifra: '106.600 <span class="indicador-mil">M t</span>',
      unidad: 'extraídas en 2024',
      texto: 'Más del <strong>55%</strong> de las emisiones globales se asocian a la extracción y procesamiento de materiales.',
      fuente: 'PNUMA-IRP, Global Resources Outlook 2024',
      url: porId['materiales-extraccion-2024'].url,
      nota: porId['materiales-extraccion-2024'].nota_metodologica,
      certeza: 'B'
    }),
    tarjetaIndicador({
      n: '04',
      titulo: 'Productividad sin reparto',
      cifra: '+95,9% <span class="indicador-mil">vs. +33,1%</span>',
      unidad: 'EE.UU., 1979–2026',
      texto: 'La productividad neta creció <strong>95,9%</strong>; el pago horario del <strong>80%</strong> de los trabajadores creció <strong>33,1%</strong>.',
      fuente: 'Economic Policy Institute, The Productivity–Pay Gap (2026)',
      url: porId['productividad-eeuu-1979-2026'].url,
      nota: porId['productividad-eeuu-1979-2026'].nota_metodologica,
      certeza: 'B'
    })
  ].join('\n');

  const diffKcal = Math.round(porId['alimentos-oferta-calorica-2024'].valor - porId['alimentos-requerimiento-referencia'].valor);
  const pctKcal = Math.round((diffKcal / porId['alimentos-requerimiento-referencia'].valor) * 100);

  return `<section class="widget widget--tablero" id="dinamica" aria-labelledby="tablero-titulo">
  <header class="widget-cabecera">
    <p class="etiqueta etiqueta--senal">Dinámica · tablero de datos y modelo</p>
    <h2 id="tablero-titulo">El tablero del exceso</h2>
    <p class="widget-sub">Cuatro cifras para entrar. Una cadena para tocar. Tres comparaciones para no confundir producción con necesidad.</p>
    <p class="widget-bajada">Ninguna suma total: cada dato mide cosas distintas, con años y denominadores distintos. Las cifras reales tienen fuente; el modelo de cadena es ilustrativo.</p>
  </header>

  <div class="indicadores" role="group" aria-label="Cuatro indicadores de entrada">
    ${cards}
  </div>

  <div class="tablero-bloque" id="cadena">
    <div class="tablero-bloque-cabecera">
      <p class="etiqueta">Modelo ilustrativo</p>
      <h3>Del campo al basurero: la cadena de la comida</h3>
      <p>Partimos de <strong>100 unidades</strong> de alimento cosechado. Mueve las cuatro palancas y mira cuánto llega al consumo.</p>
    </div>
    <div class="sim sim-tablero" data-sim="tablero">
      <fieldset class="sim-controles">
        <legend>Palancas de pérdida</legend>
        <div class="campo">
          <div class="campo-cabecera"><label for="tablero-cosecha">Pérdidas en cosecha y logística</label><output id="tablero-cosecha-valor">14%</output></div>
          <input type="range" id="tablero-cosecha" min="0" max="30" step="1" value="14">
          <div class="campo-escala"><span>0%</span><span>30%</span></div>
        </div>
        <div class="campo">
          <div class="campo-cabecera"><label for="tablero-rechazo">Rechazo comercial por cosmética</label><output id="tablero-rechazo-valor">5%</output></div>
          <input type="range" id="tablero-rechazo" min="0" max="15" step="1" value="5">
          <div class="campo-escala"><span>0%</span><span>15%</span></div>
        </div>
        <div class="campo">
          <div class="campo-cabecera"><label for="tablero-servicios">Desperdicio en comercio y servicios</label><output id="tablero-servicios-valor">7%</output></div>
          <input type="range" id="tablero-servicios" min="0" max="15" step="1" value="7">
          <div class="campo-escala"><span>0%</span><span>15%</span></div>
        </div>
        <div class="campo">
          <div class="campo-cabecera"><label for="tablero-hogares">Desperdicio en hogares</label><output id="tablero-hogares-valor">12%</output></div>
          <input type="range" id="tablero-hogares" min="0" max="20" step="1" value="12">
          <div class="campo-escala"><span>0%</span><span>20%</span></div>
        </div>
        <div class="sim-botones">
          <button type="button" class="boton boton--contorno" data-tablero-reset>Valores medios</button>
        </div>
        <p class="campo-ayuda">Las palancas son porcentajes secuenciales: cada pérdida se calcula sobre lo que queda. Son rangos de escenario, no estimaciones causales.</p>
      </fieldset>
      <div class="sim-panel">
        <p class="sim-estado" data-tablero-estado role="status">Modelo ilustrativo; no es una predicción.</p>
        <figure class="sim-figura">
          <svg id="tablero-flujo" class="sim-grafico sim-flujo" viewBox="0 0 700 280" role="img" aria-labelledby="tablero-flujo-titulo tablero-flujo-desc">
            <title id="tablero-flujo-titulo">Del campo al basurero</title>
            <desc id="tablero-flujo-desc">Cien unidades de alimento cosechado se reparten entre pérdidas en cuatro etapas y consumo final.</desc>
          </svg>
          <figcaption>100 unidades cosechadas = 1.050 millones de toneladas (escala ilustrativa basada en el desperdicio estimado por PNUMA 2024 para comercio, servicios y hogares; no incluye las mismas etapas que las palancas).</figcaption>
        </figure>
        <div class="tablero-cifras" data-tablero-resultado aria-live="polite"></div>
      </div>
    </div>
    <details class="tabla-datos">
      <summary>Ver tabla de datos del modelo</summary>
      <div class="tabla-envoltura">
        <table class="tabla tabla--apilable" id="tablero-tabla">
          <caption>Cadena ilustrativa de 100 unidades de alimento</caption>
          <thead><tr><th scope="col">Etapa</th><th scope="col" class="celda--der">Palanca</th><th scope="col" class="celda--der">Pérdida (u)</th><th scope="col" class="celda--der">Consumo restante (u)</th></tr></thead>
          <tbody data-tablero-cuerpo>${tablaCadenaHtml(cadena)}</tbody>
        </table>
      </div>
    </details>
    <div class="sim-conclusion">
      <p class="etiqueta etiqueta--senal">Conclusión fija</p>
      <p>No hay una sola palanca. La comida se pierde en toda la cadena. Mejorar una parte sin las otras mueve el problema de lugar.</p>
    </div>
  </div>

  <div class="tablero-bloque" id="comparaciones">
    <div class="tablero-bloque-cabecera">
      <p class="etiqueta">Datos reales, con su nota</p>
      <h3>¿Cuánto se produce y cuánto se necesita?</h3>
      <p>Tres comparaciones que no se suman. Cada una tiene su propia escala, su fuente y su advertencia.</p>
    </div>
    <div class="comparativas">
      <article class="comparativa">
        <div class="comparativa-cabecera">
          <p class="etiqueta">Alimentos · kcal por persona al día</p>
          <span class="sello sello--mini sello--b" role="img" aria-label="Certeza B para la oferta"><span class="sello-nivel">B</span></span>
        </div>
        <h4>Se ofrece más de lo que una referencia ilustrativa requiere.</h4>
        ${barraComparativa({ etiqueta: 'Oferta mundial 2024 (FAO vía OWID)', valor: 3013, max: 3200, texto: '3.013 kcal' })}
        ${barraComparativa({ etiqueta: 'Referencia ilustrativa (valor editorial, certeza C)', valor: 2100, max: 3200, texto: '2.100 kcal', clase: 'barra-valor--referencia' })}
        <p class="comparativa-dato">Diferencia: <strong>${fmt(diffKcal, 0)} kcal</strong> más, un <strong>${pctKcal}%</strong> por encima de la referencia.</p>
        <p class="comparativa-nota"><strong>Qué mide:</strong> calorías disponibles para consumo, no necesariamente consumidas. <strong>Qué no mide:</strong> desperdicio del consumidor, acceso real ni calidad nutricional. <strong>Ojo:</strong> 2.100 kcal es una referencia editorial ilustrativa, no un estándar oficial ni una prescripción nutricional.</p>
        <details><summary>Ver datos y fuentes</summary>
          <ul class="lista-simple">
            <li>Oferta alimentaria mundial: ${escapeHtml(porId['alimentos-oferta-calorica-2024'].fuente)}. <a href="${escapeHtml(porId['alimentos-oferta-calorica-2024'].url)}" target="_blank" rel="noopener noreferrer">Serie ↗</a></li>
            <li>Requerimiento de referencia: ${escapeHtml(porId['alimentos-requerimiento-referencia'].fuente)}.</li>
          </ul>
        </details>
      </article>
      <article class="comparativa">
        <div class="comparativa-cabecera">
          <p class="etiqueta">Materiales · toneladas por persona al año</p>
          <span class="sello sello--mini sello--b" role="img" aria-label="Certeza B"><span class="sello-nivel">B</span></span>
        </div>
        <h4>La huella material por persona creció de 8,4 a 13,2 toneladas.</h4>
        ${barraComparativa({ etiqueta: 'Demanda de materiales 1970', valor: 8.4, max: 14, texto: '8,4 t' })}
        ${barraComparativa({ etiqueta: 'Demanda de materiales 2024', valor: 13.2, max: 14, texto: '13,2 t' })}
        <p class="comparativa-dato">Aumento: <strong>+57%</strong> en 54 años. La extracción mundial pasó de 30,9 a 106,6 Gt (1970–2024).</p>
        <p class="comparativa-nota"><strong>Qué mide:</strong> demanda global de materiales por persona. <strong>Qué no mide:</strong> daños locales, distribución entre países ni si ese nivel es sostenible. No hay un umbral per cápita consensuado: por eso no dibujamos una línea que parezca dato.</p>
        <details><summary>Ver datos y fuentes</summary>
          <ul class="lista-simple">
            <li>${escapeHtml(porId['materiales-huella-1970'].fuente)}. <a href="${escapeHtml(porId['materiales-huella-1970'].url)}" target="_blank" rel="noopener noreferrer">Fuente ↗</a></li>
            <li>Extracción 1970: 30,9 Gt; 2020: 95,1 Gt; 2024: 106,6 Gt; proyección 2060: ~160 Gt (certeza C, proyección).</li>
          </ul>
        </details>
      </article>
      <article class="comparativa">
        <div class="comparativa-cabecera">
          <p class="etiqueta">Trabajo · horas por trabajador al año</p>
          <span class="sello sello--mini sello--b" role="img" aria-label="Certeza B"><span class="sello-nivel">B</span></span>
        </div>
        <h4>Chile trabaja 614 horas más al año que Alemania.</h4>
        ${barraComparativa({ etiqueta: 'Chile 2023', valor: 1950, max: 2000, texto: '1.950 h' })}
        ${barraComparativa({ etiqueta: 'Estados Unidos 2023', valor: 1789, max: 2000, texto: '1.789 h' })}
        ${barraComparativa({ etiqueta: 'Alemania 2023', valor: 1335, max: 2000, texto: '1.335 h' })}
        <p class="comparativa-dato">La diferencia entre Chile y Alemania es de <strong>614 horas</strong>: unas <strong>77 jornadas de 8 horas</strong>.</p>
        <p class="comparativa-nota"><strong>Qué mide:</strong> horas trabajadas por persona ocupada, promedio anual. <strong>Qué no mide:</strong> trabajo de cuidado no remunerado, productividad por hora ni calidad del empleo. Los datos de Penn World Table excluyen el trabajo no remunerado.</p>
        <details><summary>Ver datos y fuentes</summary>
          <ul class="lista-simple">
            <li>${escapeHtml(porId['horas-chile-2023'].fuente)}. <a href="${escapeHtml(porId['horas-chile-2023'].url)}" target="_blank" rel="noopener noreferrer">Serie ↗</a></li>
            <li>Chile: 1.950 h; EE.UU.: 1.789 h; Alemania: 1.335 h. Diferencia Chile–Alemania: 614 h.</li>
          </ul>
        </details>
      </article>
    </div>
  </div>

  <div class="tablero-bloque" id="fichas-datos">
    <div class="tablero-bloque-cabecera">
      <p class="etiqueta">Ficha del dato</p>
      <h3>Los 33 indicadores del tablero</h3>
      <p>Cada cifra tiene valor, año, unidad, fuente, nota metodológica y nivel de certeza. Ninguna suma total. Descarga los datos limpios, sin notas editoriales internas.</p>
      <p class="tablero-descargas">
        <a class="boton boton--contorno" href="/datos/tablero.csv" download>Descargar CSV</a>
        <a class="boton boton--contorno" href="/datos/tablero.json" download>Descargar JSON</a>
      </p>
    </div>
    <details class="tabla-datos tabla-datos--fichas">
      <summary>Ver tabla completa de los 33 indicadores</summary>
      <div class="tabla-envoltura">
        <table class="tabla tabla--apilable tabla--fichas">
          <caption>Tablero del exceso: 33 indicadores</caption>
          <thead><tr><th scope="col">Indicador</th><th scope="col" class="celda--der">Valor</th><th scope="col">Año</th><th scope="col">Fuente</th><th scope="col" class="celda--centro">Certeza</th></tr></thead>
          <tbody>
            ${datos.map((d) => `<tr>
              <td data-label="Indicador"><strong>${escapeHtml(d.etiqueta)}</strong><br><span class="dato-nota">${escapeHtml(d.nota_metodologica)}</span></td>
              <td class="celda--der" data-label="Valor">${escapeHtml(String(d.valor))} <span class="dato-unidad">${escapeHtml(d.unidad)}</span></td>
              <td data-label="Año">${escapeHtml(String(d.anio))}</td>
              <td data-label="Fuente">${escapeHtml(d.fuente)}${d.url ? ` <a href="${escapeHtml(d.url)}" target="_blank" rel="noopener noreferrer">↗</a>` : ''}</td>
              <td class="celda--centro" data-label="Certeza"><span class="sello sello--mini sello--${d.certeza === 'A' ? 'a' : d.certeza === 'C' ? 'c' : 'b'}"><span class="sello-nivel">${escapeHtml(d.certeza)}</span></span></td>
            </tr>`).join('\n')}
          </tbody>
        </table>
      </div>
      <p class="campo-ayuda">${escapeHtml(datos[0].nota_metodologica)} Cada fila conserva su propia advertencia metodológica en el JSON y el CSV.</p>
    </details>
  </div>
</section>`;
}

const PASOS_SILLAS = [
  { titulo: 'La fábrica', detalle: 'Un nodo envía datos: insumos, producción, ausentismo. Si quienes trabajan participan en definir qué se mide, el dato es más confiable.' },
  { titulo: 'El teletipo', detalle: 'La información se codifica y viaja. Puede llegar tarde, incompleta o con ruido. Es el cuello de botella físico del modelo.' },
  { titulo: 'El mainframe', detalle: 'Un modelo estadístico compara lo observado con rangos esperados y detecta una desviación. No “piensa”: filtra señal y ruido.' },
  { titulo: 'La alerta', detalle: 'Si el problema no se resuelve en un nivel, sube: empresa, rama, sector, total. Cada salto agrega demora y pierde contexto local.' },
  { titulo: 'La sala', detalle: 'Siete sillas, pantallas y botones. Quienes deciden reciben una versión resumida del problema; la pregunta es quién interpreta y quién responde.' },
  { titulo: 'La respuesta', detalle: 'La decisión vuelve a la fábrica. Puede llegar después de que el problema cambió. Coordinar sin centro omnisciente es posible; sin responsabilidad, no.' }
];

export function widgetSillas() {
  const cajas = PASOS_SILLAS.map((p, i) => {
    const x = 10 + i * 116;
    const ultimo = i === PASOS_SILLAS.length - 1;
    const flecha = ultimo ? '' : `<path class="flujo-flecha" d="M${x + 100} 58h10M${x + 106} 54l4 4-4 4"/>`;
    return `<g class="etapa-sillas" data-etapa="${i}">
      <rect class="flujo-caja" x="${x}" y="30" width="100" height="56" rx="2"/>
      <text class="flujo-num" x="${x + 10}" y="50">0${i + 1}</text>
      <text class="flujo-texto" x="${x + 10}" y="70">${escapeHtml(p.titulo)}</text>
    </g>${flecha}`;
  }).join('');

  return `<section class="widget widget--sim widget--sillas" id="dinamica" aria-labelledby="sillas-titulo">
  <header class="widget-cabecera">
    <p class="etiqueta etiqueta--senal">Dinámica · caso Cybersyn</p>
    <h2 id="sillas-titulo">La sala de las siete sillas</h2>
    <p class="widget-sub">Cómo viaja una alerta y dónde se pierde información.</p>
    <p class="widget-bajada">Un recorrido conceptual por la arquitectura descrita por Beer y Medina. No es una reconstrucción histórica exacta ni una predicción.</p>
  </header>
  <div class="sim sim-sillas" data-sim="sillas">
    <fieldset class="sim-controles">
      <legend>Condiciones del sistema</legend>
      <div class="campo">
        <div class="campo-cabecera"><label for="sillas-demora">Demora de los datos</label><output id="sillas-demora-valor">5 días</output></div>
        <input type="range" id="sillas-demora" min="1" max="14" step="1" value="5">
        <div class="campo-escala"><span>1 día</span><span>14 días</span></div>
      </div>
      <div class="campo">
        <div class="campo-cabecera"><label for="sillas-fabricas">Fábricas conectadas</label><output id="sillas-fabricas-valor">20</output></div>
        <input type="range" id="sillas-fabricas" min="5" max="100" step="5" value="20">
        <div class="campo-escala"><span>5</span><span>100</span></div>
      </div>
      <div class="campo">
        <label for="sillas-nivel">Nivel de alerta</label>
        <select id="sillas-nivel">
          <option value="empresa">Empresa</option>
          <option value="rama">Rama</option>
          <option value="sector" selected>Sector</option>
          <option value="total">Total</option>
        </select>
      </div>
      <div class="campo">
        <label for="sillas-participacion">Participación de trabajadores en los indicadores</label>
        <select id="sillas-participacion">
          <option value="baja">Baja</option>
          <option value="media" selected>Media</option>
          <option value="alta">Alta</option>
        </select>
      </div>
      <div class="campo">
        <div class="campo-cabecera"><label for="sillas-ruido">Ruido</label><output id="sillas-ruido-valor">10%</output></div>
        <input type="range" id="sillas-ruido" min="0" max="30" step="5" value="10">
        <div class="campo-escala"><span>0%</span><span>30%</span></div>
      </div>
      <div class="sim-botones">
        <button type="button" class="boton boton--tinta" data-sillas-recorrer>Recorrer la alerta</button>
        <button type="button" class="boton boton--contorno" data-sillas-reiniciar>Reiniciar</button>
      </div>
    </fieldset>
    <div class="sim-panel">
      <p class="sim-estado" data-sillas-estado role="status">Modelo conceptual · no es una reconstrucción histórica</p>
      <figure class="sim-figura">
        <svg id="sillas-flujo" class="sim-grafico sim-sillas-svg" viewBox="0 0 700 130" role="img" aria-labelledby="sillas-flujo-titulo sillas-flujo-desc">
          <title id="sillas-flujo-titulo">Recorrido de una alerta en Cybersyn</title>
          <desc id="sillas-flujo-desc">Seis etapas: la fábrica, el teletipo, el mainframe, la alerta, la sala de siete sillas y la respuesta.</desc>
          ${cajas}
        </svg>
      </figure>
      <div class="sillas-detalle" data-sillas-detalle aria-live="polite">
        <p class="etiqueta">Paso 01 · La fábrica</p>
        <p>${escapeHtml(PASOS_SILLAS[0].detalle)}</p>
      </div>
      <div role="group" aria-label="Etapas de la alerta"><ol class="sillas-pasos">
        ${PASOS_SILLAS.map((p, i) => `<li><button type="button" class="paso-btn" data-paso="${i}"${i === 0 ? ' aria-current="step"' : ''}><span class="paso-num">0${i + 1}</span><span>${escapeHtml(p.titulo)}</span></button></li>`).join('\n')}
      </ol></div>
      <div class="sillas-kpis" data-sillas-resultado aria-live="polite"></div>
    </div>
  </div>
  <details class="tabla-datos">
    <summary>Ver tabla de datos del modelo</summary>
    <div class="tabla-envoltura">
      <table class="tabla tabla--apilable" id="sillas-tabla">
        <caption>Resultados del modelo conceptual de la sala de las siete sillas</caption>
        <thead><tr><th scope="col">Indicador</th><th scope="col" class="celda--der">Valor</th></tr></thead>
        <tbody data-sillas-cuerpo></tbody>
      </table>
    </div>
  </details>
  <div class="sim-conclusion">
    <p class="etiqueta etiqueta--senal">Conclusión fija</p>
    <p>La información no viaja sola: viaja con demoras, ruido y jerarquías. La participación de quienes producen mejora la calidad del dato, pero no elimina la demora ni decide por sí sola quién tiene derecho a decidir.</p>
  </div>
  <p class="sim-advertencia">Modelo conceptual inspirado en la arquitectura descrita por Stafford Beer y Eden Medina. Los valores históricos están en la ficha del caso. No es una reconstrucción histórica exacta ni una predicción empírica.</p>
</section>`;
}

export { PASOS_SILLAS };
