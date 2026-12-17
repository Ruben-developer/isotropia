# Pendientes

## Contenido editorial

- [ ] **Licencia definitiva:** confirmar la propuesta (contenido CC BY-SA 4.0,
      código MIT). Mientras tanto el sitio la muestra como «propuesta en
      revisión».
- [ ] **Enlace de Contrapensar:** el pie enlaza a `/metodo/#casa` porque no hay
      una URL oficial verificada de Contrapensar. Confirmar la URL y decidir si
      se actualiza el enlace del pie.
- [ ] **Salas pendientes:** 02, 03, 05 y 07 solo tienen ficha en `/mapa/`
      (`#sala-02`, `#sala-03`, `#sala-05`, `#sala-07`) y enlaces a esos
      fragmentos. Faltan textos, dinámicas y páginas propias.
- [ ] **Dato de referencia ilustrativo:** `alimentos-requerimiento-referencia`
      (2100 kcal/persona/día) es una referencia editorial sin fuente externa.
      Sustituir por una referencia FAO/OMS/UNU concreta o retirarlo de la
      comparación.
- [ ] **Revisión de fuentes y enlaces:** comprobar URLs externas y fechas de
      consulta antes de publicar; el campo `verificar` de `tablero.json` y las
      notas editoriales de `contenido/` listan los puntos abiertos.
- [ ] **Citas de testigos y objetores:** revisar que las frases editoriales no
      se lean como citas textuales y que las fuentes estén completas.

## Calidad y accesibilidad

- [x] **Prueba en navegador real (beta local):** recorridas las 12 rutas y
      dinámicas con Playwright/Chromium a 1280×900, 360×800 y 320×800; sin
      errores de consola/página, sin peticiones externas ni desbordes
      horizontales (salvo la decoración del hero recortada a propósito y los
      encabezados ocultos de tablas apiladas). Incluye menú móvil, foco/Escape,
      `prefers-reduced-motion`, impresión simulada, exportaciones y taller FODA.
      Falta revisar impresión/PDF en un navegador real y lector de pantalla.
- [ ] **Auditoría con lector de pantalla** (NVDA o VoiceOver) en escritorio y
      móvil.
- [ ] **Contraste WCAG AA** en textos pequeños, sellos, tablas y taller oscuro.
- [ ] **Pruebas de exportación:** CSV, JSON, TXT y HTML del constructor de
      expediente; CSV, JSON e importación del taller FODA; PNG si se mantiene
      la exportación raster.
- [x] **Tamaño de `sim-redes.js`:** 10,1 KB gzip (bajo el objetivo de 25 KB);
      app 4,7 KB gzip; CSS completo ≈15,4 KB gzip. El resto de módulos se
      mantiene liviano.
- [ ] **Pruebas automatizadas de extremo a extremo** para simulaciones,
      máquina de objeciones, constructor de expediente y FODA.
- [ ] **Navegadores antiguos:** comprobar `dialog`, `details`, `:has` si se
      usa, y el comportamiento de `<svg>` con `prefers-reduced-motion`.

## Operación

- [x] **Producción:** `isotropia.antarquia.cl` desplegado el 2026-12-17 desde
      `main` con `deploy-workers.yml` (Cloudflare Workers). Verificados DNS,
      HTTPS, CSP/cabeceras, 12 rutas, 404 real, `robots.txt` y `sitemap.xml`.
- [x] **Secretos de GitHub:** `CLOUDFLARE_API_TOKEN` y
      `CLOUDFLARE_ACCOUNT_ID` configurados en `Ruben-developer/isotropia`.
- [ ] **Beta:** desplegar `isotropia-beta.antarquia.cl` solo con aprobación
      explícita (`workflow_dispatch` en `deploy-beta.yml` o
      `npm run deploy:beta`).
- [ ] **Beacon de Cloudflare:** la zona tiene RUM activo e inyecta
      `static.cloudflareinsights.com/beacon.min.js`; la CSP lo bloquea y no
      carga, pero deja un error de consola por página. Decidir si se desactiva
      RUM en la zona (afecta a todos los subdominios) o se mantiene bloqueado.
- [ ] **Robots de Cloudflare:** el *Managed robots.txt* de la zona antepone
      reglas de Cloudflare al `robots.txt` del sitio; permite búsqueda y
      bloquea entrenamiento de IA. Revisar si ese comportamiento es el
      deseado.
- [ ] **Protección de ramas y CI:** exigir CI en `develop` y revisar permisos
      antes de abrir el repositorio.
- [ ] **Rotar tokens** si se comparten con otros proyectos de Antarquia.
