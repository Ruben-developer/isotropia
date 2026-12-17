# Seguridad — Isotropía

Sitio estático (HTML, CSS y JavaScript) que corre entero en el navegador. No
hay backend, cuentas, base de datos, formularios ni analítica.

## Cómo reportar

Escribe a **antarquia@riseup.net** con la URL, qué ocurre y cómo reproducirlo.

Si el fallo permite ejecutar código en el navegador de otra persona, no abras un
issue público: manda el correo primero.

## Medidas vigentes

- **Sin terceros en tiempo de ejecución.** No se carga ninguna CDN, fuente
  externa, analítica ni script remoto. Los estilos, el JavaScript y el favicon
  son archivos locales. Las fuentes tipográficas se resuelven con fuentes del
  sistema.
- **CSP estricta** en la cabecera HTTP (`_headers`) y como meta de respaldo en
  cada página: `default-src 'self'`, `base-uri 'self'`, `object-src 'none'`,
  `script-src 'self'`, `style-src 'self'`, `img-src 'self' data:`,
  `font-src 'self'`, `connect-src 'self'`, `frame-src 'none'`,
  `form-action 'none'`, `frame-ancestors 'none'` y
  `upgrade-insecure-requests`. Sin `unsafe-inline` ni `unsafe-eval`.
- **Cabeceras HTTP de endurecimiento** (`_headers`): `X-Content-Type-Options:
  nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy:
  strict-origin-when-cross-origin`, `Permissions-Policy` sin cámara, micrófono,
  geolocalización ni USB, `Cross-Origin-Opener-Policy: same-origin`,
  `Cross-Origin-Resource-Policy: same-origin` y HSTS de un año.
- **Sin HTML crudo, `eval`, `new Function`, `document.write` ni manejadores
  `on*=` inline.** Los módulos construyen DOM con `createElement` y
  `textContent`; los estilos variables usan atributos SVG y clases, no
  atributos `style`.
- **Sin almacenamiento local.** No hay `localStorage`, cookies ni
  identificadores. El taller FODA mantiene su estado solo en memoria y las
  descargas se generan en el navegador.
- **Enlaces externos** con `target="_blank"` y `rel="noopener noreferrer"`.
- **Sin filtraciones editoriales.** El build elimina notas de verificación y el
  campo interno `verificar` de los datos públicos; falla si detecta fugas,
  etiquetas `<style>`, atributos `style` o manejadores inline.
- **Beta fuera de buscadores**: `npm run build:beta` escribe `noindex, nofollow`
  en cada página, añade `X-Robots-Tag: noindex, nofollow` y un `robots.txt`
  cerrado, y omite el sitemap.
- **CI** (`.github/workflows/ci.yml`): valida datos y recursos, sintaxis de
  JavaScript, HTML y cabeceras, comprueba que no se reintroduzcan CDNs y escanea
  secretos con gitleaks. **CodeQL** analiza el JavaScript en cada push y
  semanalmente. Los despliegues son manuales (`workflow_dispatch`) y requieren
  aprobación explícita.

## Red

La página no hace peticiones de red salvo:

1. La carga de sus propios archivos estáticos desde el mismo origen
   (HTML, CSS, JavaScript, `datos/tablero.json`).
2. Los enlaces externos que la persona decida abrir o las descargas de datos
   públicos (`/datos/tablero.csv`, `/datos/tablero.json`) que pulse.

## Alcance

Entra: XSS, inyección de datos en tablas o fichas, manipulación de archivos
locales, fugas de datos por red.

No entra: disponibilidad o exactitud de las fuentes externas, enlaces caídos,
disputas sobre licencias de obras citadas ni ataques que requieran control del
dispositivo de la víctima.
