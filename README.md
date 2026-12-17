# Isotropía

> **No hay centro. Hay evidencia.**

Isotropía es el expediente científico del anarquismo: siete salas, una hipótesis
y todas las objeciones sobre la mesa. Presenta el caso con evidencia, fuentes
citadas, límites explícitos y formatos que se pueden tocar: simulaciones,
tablero de datos, máquina de objeciones y taller FODA separado del expediente.

Proyecto de **ALC / Contrapensar**. Sitio estático pensado para Cloudflare
Workers, sin backend, sin cookies, sin rastreo y sin dependencias externas en
tiempo de ejecución.

**Estado:** **en producción** en <https://isotropia.antarquia.cl/> (Cloudflare
Workers, rama `main`). Beta en <https://isotropia-beta.antarquia.cl/> (rama
`develop`, `noindex, nofollow`).

## Qué contiene el sitio

Rutas públicas:

| Ruta | Contenido |
| --- | --- |
| `/` | Portada: hipótesis, las siete salas, simulaciones destacadas, objeciones, testigos, constructor de expediente |
| `/mapa/` | Mapa del argumento, matriz de evidencias y epílogo |
| `/salas/naturaleza-coopera/` | Sala 01 · La naturaleza coopera (torneo de la ayuda mutua) |
| `/salas/redes/` | Sala 04 · Las redes no necesitan centro (simulación de redes) |
| `/salas/producir/` | Sala 06 · Producir sin sobreproducir (tablero del exceso) |
| `/objeciones/` | Máquina de objeciones con las fichas en serio |
| `/gabinete/` | Gabinete de los saberes: testigos y qué tomar/dejar de cada uno |
| `/caso/cybersyn/` | Caso Cybersyn con sus alcances y límites (simulación de siete sillas) |
| `/taller/` | Taller FODA de una página, separado del expediente; estado en memoria y exportación local |
| `/fuentes/` | Bibliografía compilada con anclas estables |
| `/metodo/` | Método, sellos A/B/C, línea roja, correcciones, licencia propuesta y qué es Contrapensar |
| `404.html` | Página no encontrada |

Las salas 02, 03, 05 y 07 están pendientes y enlazan al fragmento
`/mapa/#sala-0X`.

## Formatos dinámicos

- **Torneo de la ayuda mutua** (Sala 01): dilema del prisionero repetido con
  escenario, rondas, ruido, reencuentro y estrategias. Es un modelo ilustrativo.
- **Redes sin centro** (Sala 04): red con fallas aleatorias y dirigidas; mide
  fragmentación y intermediación, no legitimidad ni justicia.
- **Tablero del exceso** (Sala 06): 33 indicadores con fuente, año, certeza y
  nota metodológica; flujo interactivo y comparativas. Descargas públicas en
  `/datos/tablero.json` y `/datos/tablero.csv` sin notas internas.
- **Siete sillas** (`/caso/cybersyn/`): recorrido por la alerta de Cybersyn con
  demoras, ruido y participación; aclara que fue un proyecto estatal y no
  anarquista.
- **Máquina de objeciones** (`/objeciones/`): selección de objeciones con
  objeción, versión más fuerte, respuesta, lo que queda abierto y fuentes.
- **Constructor de expediente** (portada): selección de salas, objeciones y
  fuentes; imprimible, descargable en HTML y TXT.
- **Taller FODA** (`/taller/`): cuatro cuadrantes, TOWS y plan de una página;
  exporta CSV/JSON, importa JSON validado e imprime. Carga un ejemplo ficticio
  («Cooperativa de reciclaje La Chispa») y no guarda nada en el navegador.

## Desarrollo local

Requiere Node 22+ y npm.

```bash
npm install
npm run validar      # contenido, datos, CSP, sintaxis JS y reglas de seguridad
npm run check:js     # solo sintaxis JavaScript
npm run build        # genera dist/ de producción
npm run build:beta   # genera dist/ con noindex, robots cerrado y sin sitemap
npm run html         # valida dist/**/*.html con html-validate
npm test             # validar + build + html
npm run servir       # sirve dist/ en http://localhost:8000
```

Estructura:

```
contenido/            fuentes editoriales (.md) y tablero.json
scripts/
  build.mjs           constructor estático -> dist/
  validar.mjs         validaciones previas
  lib/                markdown, sitio, contenido y bibliografía
  paginas/            plantillas por página y widgets
src/
  assets/             favicon SVG
  css/                tokens, base, componentes, páginas, simulaciones, impresión
  js/                 app, util, simulaciones y FODA
_headers              CSP y cabeceras para Workers Static Assets
wrangler.jsonc        producción (isotropia.antarquia.cl)
wrangler.beta.jsonc   beta (isotropia-beta.antarquia.cl)
```

El constructor no usa framework ni bundler: concatena CSS, copia los módulos JS
y genera el HTML. En beta reescribe `meta robots`, quita `canonical`, añade
`X-Robots-Tag: noindex, nofollow` y escribe `robots.txt` cerrado.

## Datos y método

`contenido/tablero.json` contiene 33 indicadores en cuatro categorías
(`alimentos`, `textiles`, `materiales`, `trabajo`). Cada fila incluye `valor`,
`unidad`, `anio`, `fuente`, `url`, `certeza` (A/B/C), `nota_metodologica` y
`fecha_consulta`. El build descarta el campo interno `verificar` y el estado
editorial, y publica JSON y CSV limpios.

Reglas de lectura del expediente:

- Los denominadores y años no siempre coinciden: cada dato trae su nota y no
  se deben sumar sin leerla.
- La certeza A/B/C es un sello editorial provisional, no una medición.
- El problema del cálculo económico y el debate sobre redes libres de escala
  quedan abiertos.
- El taller FODA no es evidencia: es una herramienta de organización.

## Seguridad

CSP estricta sin `unsafe-inline`, sin `unsafe-eval`, sin CDNs ni fuentes
externas; sin HTML crudo, `eval`, manejadores inline ni almacenamiento local.
El detalle está en [`SECURITY.md`](SECURITY.md).

## Licencia

**Propuesta en revisión.** Contenido CC BY-SA 4.0; código MIT; los datos de
terceros conservan su fuente y licencia. Ver [`LICENSE`](LICENSE) y
[`PENDIENTES.md`](PENDIENTES.md).
