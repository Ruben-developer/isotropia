# AGENTS.md — Isotropía

## Qué es

**Isotropía** es un expediente divulgativo que presenta el caso científico del
anarquismo con evidencia, fuentes y formatos dinámicos. Lema: «No hay centro.
Hay evidencia.» Es un proyecto hermano de Contrapensar (ALC), no la revista.

- **Producción:** <https://isotropia.antarquia.cl/> (`main`) — no desplegar sin
  aprobación explícita.
- **Beta:** <https://isotropia-beta.antarquia.cl/> (`develop`) — `noindex`,
  tampoco desplegar sin aprobación explícita.
- **Estado actual:** beta local construida en `dist/`. Sin remoto configurado,
  sin commits remotos ni despliegues.

## Stack

HTML, CSS y JavaScript vanilla. Constructor estático propio en
`scripts/build.mjs` (Node 22, sin dependencias en tiempo de ejecución). Las
fuentes editoriales viven en `contenido/` y se convierten a HTML con el
Markdown propio de `scripts/lib/markdown.mjs`. Los datos del tablero salen de
`contenido/tablero.json` y se publican sanitizados en `dist/datos/`.

## Comandos

```bash
npm install
npm run validar      # contenido, datos, CSP, JS, sin HTML crudo ni terceros
npm run check:js     # solo sintaxis JavaScript
npm run build        # dist/ de producción
npm run build:beta   # dist/ con noindex y robots cerrado
npm run html         # html-validate sobre dist/**/*.html
npm test             # validar + build + html
npm run servir       # sirve dist/ en http://localhost:8000
npm run dev          # build beta + wrangler dev (beta)
# npm run deploy:beta / npm run deploy requieren aprobación explícita
```

## Rutas públicas

`/`, `/mapa/`, `/salas/naturaleza-coopera/`, `/salas/redes/`,
`/salas/producir/`, `/objeciones/`, `/gabinete/`, `/caso/cybersyn/`,
`/taller/`, `/fuentes/`, `/metodo/` y `404.html`.

Las salas 02, 03, 05 y 07 están pendientes: enlazan al fragmento
`/mapa/#sala-0X` y no deben inventarse rutas ni contenido para ellas.

## Reglas de contenido

- Tono directo, en español con registro chileno; datos con fuente, año y
  límites explícitos.
- **Línea roja:** nada operativo, ilegal, armamentista, de sabotaje, objetivos
  ni datos personales. Solo análisis, historia y evidencia.
- El FODA y las herramientas de gestión viven en `/taller/`, separados del
  expediente y marcados como herramienta de organización: nunca como prueba.
- No publicar notas editoriales internas ni el campo `verificar`. El build los
  elimina y falla si aparecen en `dist/`.
- Mantener las advertencias de método: Cybersyn no fue anarquista ni prueba del
  socialismo; las métricas de redes no miden legitimidad ni justicia; los datos
  del tablero tienen denominadores y alcances distintos.
- No hay fechas de calendario ni compromisos de entrega en el sitio.
- La licencia propuesta (contenido CC BY-SA 4.0, código MIT) se muestra como
  «propuesta en revisión» hasta aprobación explícita.

## Seguridad y build

- **CSP estricta**: sin `unsafe-inline`, sin `unsafe-eval`, sin CDNs, sin
  fuentes externas, sin analítica. No introducir atributos `style`, etiquetas
  `<style>`, manejadores `on*=` ni `innerHTML`.
- Los widgets y simulaciones usan DOM seguro (`createElement`, `textContent`) y
  SVG con atributos; el estado FODA vive solo en memoria.
- Si cambias la CSP en `_headers`, revisa la meta CSP de `scripts/lib/site.mjs`.
- La beta debe conservar `noindex, nofollow`, `X-Robots-Tag`, `robots.txt`
  cerrado y sin sitemap.
- No tocar `main`, no hacer push ni desplegar sin pedido explícito.

## Documentación

Actualiza `README.md`, `SECURITY.md` y `PENDIENTES.md` si cambia el modelo, las
rutas, los datos o la seguridad. El detalle editorial extendido está en
`contenido/` y en `/home/nbk/Documentos/ALC/Isotropía/`.
