# Isotropía · Identidad visual y sistema de diseño

**Tipo:** especificación visual para el sitio.
**Versión:** 0.1 · 16 de diciembre de 2026 · ALC / Contrapensar.
**Estado:** propuesta de trabajo. No construida.

---

## 1. Principio

**La energía de un cartel de barricada. La disciplina de una publicación científica. La belleza de un mapa del cielo.**

Isotropía significa que no hay un punto privilegiado: el universo se ve igual en todas las direcciones a gran escala. La identidad visual traduce esa idea a una regla simple:

> **Ningún elemento puede ocupar el centro sin justificarlo.**

El rojo no marca el centro. Marca **una dirección entre muchas**. La retícula no encierra: conecta. El titular no impone: abre un expediente.

**Contundencia sin dogma.** El sitio tiene que golpear como un afiche y leerse como una fuente. Si una imagen no ayuda a entender, se saca. Si una animación no termina en una idea, se saca.

---

## 2. Paleta

La base viene de Contrapensar, para que Isotropía sea pariente y no copia.

| Token | Hex | Uso | Contraste sobre papel |
|---|---|---|---|
| `--papel` | `#F3EEE5` | Fondo principal | — |
| `--tinta` | `#12100E` | Texto, fondos oscuros | 15.8:1 aprox. |
| `--senal` | `#D6331F` | Acentos, alertas, objeción, datos destacados | 4.6:1 aprox. |
| `--gris` | `#8A8275` | Metadatos, líneas, texto terciario | 3.5:1 (solo textos grandes o gráficos) |
| `--suave` | `#6E6A5E` | Texto secundario | 5.0:1 aprox. |
| `--papel-2` | `#E7DFD2` | Bloques, tablas, fondo de tarjetas | — |
| `--tinta-2` | `#2A2621` | Fondos oscuros secundarios | — |

**Reglas:**

- El rojo `--senal` se usa con moderación: objeción, sello, cifra clave, enlace activo. Nunca como fondo de párrafos largos.
- Para texto pequeño sobre papel, usar `--tinta` o `--suave`; no `--senal` ni `--gris`.
- Sobre fondo tinta, el texto es `--papel`; el rojo funciona como acento.
- No introducir azules, verdes o degradados «cósmicos» sin una razón funcional. La paleta es de imprenta, no de videojuego.
- Los gráficos pueden usar una paleta categórica accesible derivada de la paleta principal (ver §9).

---

## 3. Tipografía

**Sin fuentes externas. Sin Google Fonts. Sin CDNs.** Se usan familias del sistema con fallback explícito y, si se autoaloja alguna, solo el subconjunto latino.

### Titulares

```css
--fuente-titular: "Nimbus Sans Narrow", "Liberation Sans Narrow", "Arial Narrow", "Helvetica Neue Condensed", sans-serif;
```

Uso: titulares de portada, nombres de sala, cifras grandes, sellos. Mayúsculas o caja alta con tracking ligeramente negativo. Peso 700/800. No usar para párrafos.

### Texto de lectura

```css
--fuente-texto: "C059", "Liberation Serif", Georgia, "Times New Roman", serif;
```

Uso: cuerpo, entradillas, citas, objeción. Tamaño base 18–20 px en escritorio; 17–18 px en móvil; interlineado 1.55–1.65. Ancho de medida 60–72 caracteres.

### Datos y metadatos

```css
--fuente-mono: "DejaVu Sans Mono", "Liberation Mono", "Courier New", monospace;
```

Uso: etiquetas, cifras de tablas, fuentes, sellos, notas metodológicas, botones pequeños. Mayúsculas con tracking amplio para etiquetas; nunca para párrafos largos.

### Escala

| Token | Escritorio | Móvil | Uso |
|---|---:|---:|---|
| `--t-hero` | 96 px / 0.92 | 48 px / 0.95 | Titular de portada |
| `--t-h1` | 64 px / 0.95 | 40 px / 1.0 | Sala |
| `--t-h2` | 40 px / 1.0 | 30 px / 1.05 | Secciones |
| `--t-h3` | 26 px / 1.1 | 22 px / 1.15 | Subsecciones |
| `--t-cuerpo` | 20 px / 1.6 | 18 px / 1.6 | Texto |
| `--t-menor` | 16 px / 1.5 | 15 px / 1.5 | Notas |
| `--t-mono` | 13 px / 1.4 | 12 px / 1.4 | Etiquetas |
| `--t-cifra` | 72 px / 0.9 | 48 px / 0.9 | Datos destacados |

**Regla de titular:** el titular debe poder leerse en miniatura, como un afiche reducido. Si al 25% no se entiende, no sirve.

---

## 4. Retícula

### Escritorio

Retícula de 12 columnas con gutter de 24 px y margen de 48 px. La voz principal ocupa 8 columnas; la objeción o el contrapunto ocupa 4.

```
| 1  2  3  4  5  6  7  8 | 9 10 11 12 |
|      texto principal    |  objeción  |
```

La columna de objeción puede ser:

- Una cita destacada.
- Un bloque de «la crítica más fuerte».
- Una nota metodológica.
- Un dato que contradice el texto principal.

**No** es una barra lateral decorativa. Si no hay contrapunto, la columna se usa para respiro o se colapsa.

### Móvil

Una columna, márgenes de 20 px. La objeción se convierte en un bloque a ancho completo, con borde superior rojo. Los titulares se reducen; nunca se parte una palabra clave.

### Retícula de portada

El hero usa una retícula asimétrica: titular a la izquierda (7 columnas), diagrama a la derecha (5 columnas), con el diagrama sangrando hacia el borde. En móvil, el diagrama va detrás del titular al 20% de opacidad o se omite.

---

## 5. Familia visual

### 5.1 Isotropía

El motivo principal: **flechas en todas las direcciones** desde varios puntos, sin un centro privilegiado. Puede ser:

- Un diagrama de líneas finas, como un mapa de vectores.
- Un campo de puntos con direcciones.
- Una esfera con meridianos y flechas.

**Uso:** hero, separadores, fondo de portada, sello de marca. **No** usar como patrón repetido en todas las secciones: pierde fuerza.

### 5.2 Fondo cósmico

Mapas del fondo cósmico de microondas, campos de galaxias, diagramas de fase. Se usan como textura de baja intensidad, nunca como imagen decorativa a color. Preferir SVG o imágenes de dominio público con tratamiento de tinta.

### 5.3 Redes

Nodos y enlaces para las salas 03, 04 y 05. La red no debe verse «bonita»: debe mostrar estructura. Nodos grandes = hubs; enlaces finos = vínculos débiles. Cuando se ataca un hub, el gráfico debe mostrar el colapso, no solo animarse.

### 5.4 Grabados

Para los testigos, usar retratos o grabados de dominio público, en blanco y negro, con trama de imprenta. Si no hay imagen adecuada, usar una ficha tipográfica, no un retrato inventado.

### 5.5 Sellos

Los sellos A/B/C son timbres de archivo, no badges de videojuego:

- Forma rectangular con borde irregular.
- Tipografía mono, mayúsculas.
- Color tinta o rojo según el nivel.
- Rotación leve (±2°) solo en portada; en el cuerpo, alineados.

**Ejemplo:**

```
┌─────────────────────┐
│  B · EVIDENCIA      │
│      MEDIA          │
└─────────────────────┘
```

### 5.6 Lo que no se usa

- Martillos, hoces, estrellas, retratos de líderes, iconografía marxista-leninista.
- Puños alzados genéricos.
- Estética militar, camuflaje, armas.
- Degradados neón, glassmorphism, sombras difusas.
- Ilustraciones de «científico loco» o «revolucionario heroico».
- Iconos de bombilla para «idea» o de cohete para «progreso».
- Cualquier imagen generada por IA que simule una persona real o un documento histórico.

---

## 6. Componentes

### 6.1 Cabecera

- Fondo papel, borde inferior de 1 px tinta.
- Wordmark a la izquierda, en titular condensado; debajo, en mono, «El centro está en todas partes».
- Navegación a la derecha, en mono, mayúsculas, 13 px.
- Botón «Armá tu expediente» con borde tinta y fondo rojo; texto papel.
- En móvil, botón «Menú» y panel a pantalla completa.

### 6.2 Titular de sala

```
SALA 01 / BIOLOGÍA Y JUEGOS
[ titular grande ]
[ pregunta en serif italic ]
[ sello B · EVIDENCIA MEDIA ] [ estado: abierto ]
```

El número de sala va en mono, grande, como lomo de archivo. El titular puede ocupar dos o tres líneas; no centrar.

### 6.3 Bloque de cargo

Fondo `--papel-2`, borde izquierdo de 6 px rojo. Etiqueta «CARGO» en mono. Texto en serif, 24–28 px. Debe poder citarse solo.

### 6.4 Bloque de objeción

Fondo tinta, texto papel. Etiqueta «LA OBJECIÓN EN SERIO» en rojo. Título en titular condensado. Cuerpo en serif. Al final, una línea: «Qué responderíamos y qué queda abierto».

En escritorio, puede ocupar las 4 columnas de contrapunto; en móvil, va a ancho completo y se convierte en una pausa visual.

### 6.5 Tarjeta de prueba

- Número o etiqueta.
- Afirmación en una línea.
- Dato o cita.
- Fuente en mono.
- Enlace «ver evidencia».

No usar tarjetas con sombra. Borde de 1 px o fondo `--papel-2`.

### 6.6 Matriz de evidencias

Tabla de 7 filas (salas) × 6 columnas. En móvil, se convierte en tarjetas apiladas, no en scroll horizontal infinito. Cada celda de veredicto usa el sello correspondiente. Los encabezados son mono.

### 6.7 Lista de fuentes

- Orden alfabético por autor.
- Sangría francesa.
- DOI o URL en mono, con `word-break: break-word`.
- Enlace «copiar cita» (opcional).
- Cada fuente tiene un ancla estable (`#kropotkin-1902`).
- Las fuentes dudosas o incompletas se marcan con «verificar» en el texto de edición, no en la versión pública.

### 6.8 Caja de dato

Para cifras destacadas:

```
┌────────────────────────────┐
│ 1.050 M T                  │
│ alimentos desperdiciados   │
│ 2022 · PNUMA               │
│ [ver metodología]          │
└────────────────────────────┘
```

La cifra en titular condensado; la unidad en mono; la fuente en mono pequeño. Siempre acompañada de año y fuente. Nunca una cifra sin contexto.

### 6.9 Simulación

Contenedor con:

- Título y bajada.
- Panel de controles a la izquierda (escritorio) o arriba (móvil).
- Visualización al centro.
- Conclusión fija debajo.
- Advertencia «modelo, no predicción».
- Tabla de datos equivalente, plegable.
- Botones «Reiniciar» y «Descargar CSV».

**Regla:** la simulación debe funcionar con teclado y tener una conclusión textual incluso si el usuario no interactúa. No puede ser un canvas inaccesible.

### 6.10 Máquina de objeciones

- Lista de objeciones en tarjetas.
- Al elegir una: versión fuerte, evidencia a favor, evidencia en contra, veredicto, pregunta abierta.
- Botón «Ver las fuentes».
- Botón «Volver a la lista».
- Estado vacío: «Elige una objeción. No hay preguntas tontas; hay preguntas sin evidencia.»

### 6.11 Taller

- Fondo tinta, texto papel.
- Etiqueta «CAJA DE HERRAMIENTAS · NO ES EVIDENCIA» siempre visible.
- Herramientas: FODA/TOWS, mapa de actores, teoría del cambio, premortem, matriz de decisiones.
- Cada herramienta tiene una introducción de 2 líneas que aclara qué no prueba.
- Exportación a PDF/CSV.
- Sin cuentas, sin guardado en servidor.

---

## 7. Plantillas de página

### 7.1 Portada

1. Cabecera.
2. Hero asimétrico.
3. Hipótesis + siete dominios.
4. Cómo se lee el expediente.
5. Siete salas.
6. Dinámicas destacadas.
7. Objeción en el centro.
8. Gabinete.
9. Taller (banda oscura).
10. Lo que no sabemos.
11. Armá tu expediente.
12. Pie.

### 7.2 Sala

1. Cabecera.
2. Título, pregunta, sellos, estado.
3. Entrada narrativa (2–4 párrafos).
4. Cargo.
5. Pruebas (secciones con datos y fuentes).
6. Objeción en serio.
7. Veredicto.
8. Dinámica.
9. Testigos.
10. Lo que no sabemos.
11. Fuentes.
12. Siguiente sala.

### 7.3 Objeción

1. Título en primera persona: «La gente es egoísta».
2. Versión fuerte (steel-man).
3. Qué dice la evidencia.
4. Qué no dice.
5. Veredicto y nivel de certeza.
6. Pregunta abierta.
7. Fuentes.
8. Salas relacionadas.

### 7.4 Dato / sala de datos

1. Título y pregunta.
2. Cifras clave.
3. Visualizaciones.
4. Metodología.
5. Limitaciones.
6. Descarga.
7. Fuentes.

### 7.5 Taller

1. Advertencia de separación.
2. Herramienta.
3. Instrucciones.
4. Formulario.
5. Resultado.
6. Exportación.
7. «Esto no es evidencia».

---

## 8. Voz y escritura visual

- **Titulares:** afirman o preguntan, no gritan. Ejemplo: «La naturaleza coopera» / «¿La jerarquía es eficiente?».
- **Etiquetas:** mono, mayúsculas, sin emojis.
- **Cifras:** siempre con año, unidad y fuente. Si la cifra es una estimación, decirlo en la misma línea.
- **Citas:** en serif italic, con raya roja a la izquierda; fuente en mono.
- **Negritas:** solo para la afirmación que el lector debe retener. No negrear párrafos enteros.
- **Enlaces:** subrayado de 1 px, no azul. El rojo se reserva para el estado activo.
- **Botones:** verbo + objeto. «Abrir la sala», «Ver las fuentes», «Descargar CSV». No «Click aquí».

---

## 9. Visualización de datos

### 9.1 Reglas

- Un gráfico = una idea. Si necesita tres párrafos para explicarse, no es un buen gráfico.
- Título interpretativo, no descriptivo: «La cooperación se derrumba sin futuro compartido» en vez de «Puntajes por estrategia».
- Subtítulo con la fuente y el año.
- Eje Y desde cero cuando se comparan magnitudes; si se recorta, decirlo.
- Anotar el dato clave directamente en el gráfico, no solo en la leyenda.
- Mostrar incertidumbre cuando exista: bandas, intervalos o notas.
- Nunca usar gráficos de torta para más de tres categorías.
- No usar 3D, sombras, degradados ni animaciones que distorsionen.
- Cada gráfico tiene tabla equivalente y texto alternativo.
- Cada gráfico tiene una nota «qué no mide».

### 9.2 Paleta de datos

Para hasta cinco series, usar:

| Serie | Color | Estilo |
|---|---|---|
| 1 | `--tinta` | Línea sólida |
| 2 | `--senal` | Línea sólida |
| 3 | `#1F4B7A` (azul profundo) | Línea discontinua |
| 4 | `#B07A2A` (ocre) | Puntos |
| 5 | `--gris` | Línea punteada |

No depender solo del color: usar forma, patrón o etiqueta directa. Verificar con simulador de daltonismo.

### 9.3 Tipos de gráfico

- **Barras:** comparar categorías.
- **Líneas:** cambio en el tiempo.
- **Dispersión:** relación entre dos variables; siempre con advertencia de correlación.
- **Diagrama de flujo / Sankey:** cadenas de suministro y desperdicio.
- **Mapa de red:** estructura, no geografía.
- **Matriz:** evidencias, objeciones, decisiones.
- **Small multiples:** comparar países o casos sin saturar.

### 9.4 Sellos de certeza en datos

Cada visualización lleva un sello:

- **A:** dato consolidado, metodología estándar.
- **B:** estimación robusta con incertidumbre.
- **C:** modelo o escenario ilustrativo.

El sello va en la esquina superior derecha, en mono, tamaño 12 px.

---

## 10. Movimiento

- **Duración:** 150–300 ms para interacciones; 600–900 ms para dibujos de entrada.
- **Easing:** `cubic-bezier(0.2, 0.7, 0.2, 1)`.
- **Nunca en bucle:** nada de partículas infinitas, estrellas titilando o redes que respiran.
- **Propósito:** el movimiento debe revelar una relación (una flecha que conecta, un nodo que cae, una barra que crece). Si no, se elimina.
- **Reduced motion:** `@media (prefers-reduced-motion: reduce)` desactiva transformaciones y animaciones; el contenido aparece completo.
- **Carga:** el contenido principal no depende de JS. Las simulaciones se cargan bajo demanda con `loading="lazy"` o intersección.

---

## 11. Accesibilidad

- Contraste mínimo AA: 4.5:1 para texto normal, 3:1 para texto grande y gráficos.
- HTML semántico: `header`, `nav`, `main`, `section`, `article`, `footer`; un solo `h1` por página.
- Foco visible: contorno de 2 px rojo con offset de 2 px.
- Navegación completa por teclado; orden de tabulación lógico.
- Enlaces con texto descriptivo; no «leer más».
- Imágenes con `alt`; decorativas con `alt=""` y `aria-hidden="true"`.
- Formularios con `<label>`; errores anunciados con `aria-live`.
- Tablas con `<caption>`, `<th scope>` y resumen.
- Videos con subtítulos; audio con transcripción.
- Sin texto dentro de imágenes.
- Sin parpadeos ni movimiento automático.
- Modo de alto contraste del sistema respetado.
- Impresión: fondo blanco, texto negro, URLs visibles, saltos de página antes de cada sala.

---

## 12. Rendimiento y reglas técnicas

- **Sin fuentes externas.** Solo sistema o autoalojadas con `font-display: swap`.
- **Sin CDNs.** Nada de React, Tailwind, D3, Chart.js ni Google Analytics.
- **SVG en línea** para diagramas; imágenes raster solo cuando aporten.
- **JS por simulación:** menos de 25 KB minificado y gzip.
- **CSS crítico** en línea; el resto en un archivo.
- **Imágenes:** AVIF/WebP con fallback; `width` y `height` explícitos; `loading="lazy"` salvo hero.
- **Caché:** assets con hash; HTML con `no-cache` o revalidación.
- **CSP estricta:** sin `unsafe-eval`, sin `unsafe-inline` para scripts; estilos inline permitidos solo con nonce/hash si es necesario.
- **Sin cookies, sin localStorage** salvo preferencias explícitas (tema, reduced motion) y con consentimiento si corresponde.
- **Beta:** `X-Robots-Tag: noindex, nofollow`; producción indexable.

---

## 13. Ejemplos de aplicación

### Hero

```
┌────────────────────────────────────────────────────────────┐
│ ISOTROPÍA                            LAS SALAS  MAPA  ... │
│ El centro está en todas partes.                            │
├────────────────────────────────────────────────────────────┤
│ EXPEDIENTE ABIERTO · 7 SALAS · 1 HIPÓTESIS                 │
│                                                            │
│ EL ANARQUISMO           [diagrama de flechas              │
│ TIENE UN CASO.            en todas direcciones]            │
│                                                            │
│ Este sitio presenta                                       │
│ el expediente.                                             │
│                                                            │
│ [Entrar al expediente →]  [Ver el mapa]                    │
└────────────────────────────────────────────────────────────┘
```

### Sala

```
┌────────────────────────────────────────────────────────────┐
│ SALA 01 / BIOLOGÍA Y JUEGOS              B · EVIDENCIA MEDIA│
│                                                            │
│ La naturaleza                                              │
│ coopera.                                                   │
│                                                            │
│ ¿La naturaleza es solo competencia?                        │
│                                                            │
│ [texto principal 8 col]              [objeción 4 col]      │
│                                     ┌──────────────────┐   │
│                                     │ LA OBJECIÓN      │   │
│                                     │ EN SERIO         │   │
│                                     │ La naturaleza    │   │
│                                     │ también es un    │   │
│                                     │ matadero.        │   │
│                                     └──────────────────┘   │
└────────────────────────────────────────────────────────────┘
```

### Objeción

```
┌────────────────────────────────────────────────────────────┐
│ OBJECIÓN 03                                                │
│                                                            │
│ «No escala.»                                               │
│                                                            │
│ La versión fuerte: los comunes funcionan en pueblos        │
│ chicos; en una sociedad compleja, no.                      │
│                                                            │
│ [Qué dice la evidencia] [Qué no dice] [Veredicto]          │
│                                                            │
│ B · Evidencia media                                        │
└────────────────────────────────────────────────────────────┘
```

---

## 14. Lista de verificación antes de publicar una página

- [ ] ¿El titular se lee en miniatura?
- [ ] ¿Hay una sola idea principal?
- [ ] ¿Cada cifra tiene año, unidad y fuente?
- [ ] ¿La objeción está en su versión más fuerte?
- [ ] ¿El veredicto tiene nivel de certeza?
- [ ] ¿Se distingue dato, interpretación y valor?
- [ ] ¿Hay tabla equivalente para cada gráfico?
- [ ] ¿Funciona sin JS?
- [ ] ¿Funciona con teclado?
- [ ] ¿Tiene `prefers-reduced-motion`?
- [ ] ¿El contraste pasa AA?
- [ ] ¿La página pesa menos de 500 KB sin imágenes?
- [ ] ¿No hay fuentes, scripts ni cookies externas?
- [ ] ¿La versión impresa es legible?
- [ ] ¿El enlace a fuentes funciona?
- [ ] ¿La línea roja se respeta?

---

## 15. Notas de implementación

- Definir los tokens en `src/css/tokens.css` y no hardcodear colores.
- Usar `clamp()` para tipografía fluida; evitar media queries para cada tamaño.
- Crear componentes web nativos solo si simplifican; no introducir un framework.
- Las simulaciones deben ser módulos independientes con una API mínima (`mount(el, data)`), para poder cargarlas solo en su sala.
- Los diagramas SVG deben generarse en build cuando sean estáticos; en el cliente solo cuando dependan de interacción.
- Las imágenes de testigos deben tener licencia verificada y crédito visible.
- El modo impresión debe ocultar navegación, controles y animaciones; mostrar URLs y notas.
- La identidad se prueba primero en la portada y en la Sala 01; no se escala a todo el sitio hasta validar legibilidad y peso.

---

*Esta especificación se apoya en `PLAN — Isotropía.md` §9 y en los tokens de Contrapensar (`Revista/_base.css`). Cualquier desviación se documenta acá antes de implementarse.*
