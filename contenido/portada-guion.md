# Isotropía · Guion de portada

**Tipo:** guion de contenido y jerarquía para la página de entrada.
**Versión:** 0.1 · 16 de diciembre de 2026 · Isotropía.
**Estado:** borrador editorial. No construido.

---

## 0. Idea de la página

La portada no vende una conclusión: **abre un expediente**.

El visitante tiene que entender tres cosas en menos de un minuto:

1. Que el anarquismo puede discutirse como una hipótesis sobre sistemas complejos, no solo como una moral o una utopía.
2. Que este sitio trae pruebas, no consignas: datos, estudios, casos, modelos y fuentes.
3. Que las objeciones están invitadas al centro, no escondidas al final.

**Promesa:** «No te pido que me creas. Te doy el expediente para que lo revises».

**Tono:** español directo, sobrio, con cadencia chilena; sin academicismo innecesario, sin consignismo, sin humor forzado.

---

## 1. Cabecera

**Marca:** ISOTROPÍA
**Bajada de marca:** El centro está en todas partes.
**Tagline de campaña:** No hay centro. Hay evidencia.

**Navegación principal (escritorio):**

- Las salas
- Mapa del argumento
- Objeciones
- Gabinete
- Taller
- Fuentes
- [Armá tu expediente] *(botón)*

**Navegación móvil:** botón «Menú»; panel a pantalla completa con los mismos destinos y una línea de estado: «Sitio sin cookies. Sin rastreo. Sin publicidad.»

**Nota:** el enlace «Taller» lleva a la caja de herramientas y se presenta siempre como algo distinto del expediente. No compite visualmente con «Las salas».

---

## 2. Hero

**Etiqueta superior (mono, mayúsculas):**
`EXPEDIENTE ABIERTO · 7 SALAS · 1 HIPÓTESIS`

**Titular:**
# El anarquismo tiene un caso.
## Este sitio presenta el expediente.

**Bajada:**
No hay centro. Hay evidencia.

**Texto de entrada (máx. 45 palabras):**
> La pregunta no es si el anarquismo suena bien. La pregunta es si los sistemas complejos pueden funcionar sin un centro de mando. La biología, la antropología, la economía, las redes y la historia tienen algo que decir. Acá están las pruebas, las objeciones y los huecos.

**Llamados a la acción:**

- Primario: **[Entrar al expediente →]** → ancla #las-siete-salas
- Secundario: **[Ver el mapa completo]** → `/mapa/`
- Terciario: **[Empezar por la primera prueba]** → `/salas/naturaleza-coopera/`

**Visual del hero:**
Fondo papel. Un diagrama de isotropía: muchas flechas rojas y negras saliendo de puntos distintos, ninguna claramente privilegiada; una retícula tenue de mapa cósmico; una mancha de tinta. El titular va montado como afiche, con la tipografía condensada ocupando el ancho. El sello «EXPEDIENTE ABIERTO» puede ir rotado levemente, como timbre de archivo.

**Movimiento:** las flechas se dibujan una vez al cargar (800 ms) y se detienen. Con `prefers-reduced-motion`, aparecen completas. Ningún bucle.

**Accesibilidad:** el diagrama es decorativo (`aria-hidden="true"`); el mensaje está todo en el texto. El contraste del rojo señal sobre papel se usa solo en cuerpos grandes o elementos gráficos; para texto chico, tinta.

---

## 3. La hipótesis

**Etiqueta:** `LA HIPÓTESIS`

**Titular:**
# Los sistemas complejos no necesitan un centro de mando para funcionar.
## Muchas veces funcionan mejor sin él.

**Cuerpo:**
> Esa es la hipótesis. No se pide por fe. Se examina por dominio: qué dice la evidencia, qué no dice, qué falta y qué nos haría cambiarla.

**Siete fichas de dominio (chips interactivos, no enlaces obligatorios):**

| Dominio | Pregunta | Sala |
|---|---|---|
| Biología | ¿La cooperación existe sin coordinador? | 01 |
| Antropología | ¿Se puede vivir sin Estado? | 02 |
| Economía | ¿Quién cuida lo común? | 03 |
| Redes | ¿Puede una red vivir sin centro? | 04 |
| Organización | ¿Cuánto cuesta mandar? | 05 |
| Ecología | ¿Por qué se produce de más? | 06 |
| Psicología | ¿Se puede medir la libertad? | 07 |

**Interacción:** al pasar o enfocar un dominio, una línea fina lo conecta con un punto en el diagrama de isotropía; al hacer clic, baja a la tarjeta de esa sala. En móvil, los chips se apilan en dos columnas y el clic lleva a la sala.

**Bajo las fichas, una nota en mono:**
`Ninguna sala termina con una victoria total. Termina con un estado de la evidencia.`

---

## 4. Cómo se lee el expediente

**Etiqueta:** `CÓMO LEER ESTO`

**Titular:**
# Cinco pasos. Ninguno es opcional.

**Cuerpo:**
> Cada sala tiene la misma estructura para que puedas revisarla sin confiar en nosotros.

**Cinco bloques horizontales, numerados:**

1. **Cargo.** La afirmación que se somete a prueba. Se escribe para poder ser refutada.
2. **Pruebas.** Datos, estudios, casos y modelos. Cada afirmación tiene fuente o se declara como hipótesis.
3. **Objeción.** La mejor versión de la crítica. No un muñeco de paja: el argumento que nos obliga a pensar.
4. **Veredicto provisional.** A, B o C. Qué se puede afirmar hoy y qué no.
5. **Dinámica.** Una simulación, un tablero o un mapa para tocar la idea con las manos. No es adorno: termina en una conclusión.

**Sellos de certeza (tres timbres):**

- **A · Evidencia fuerte.** Consenso empírico amplio, replicado, con límites conocidos.
- **B · Evidencia media.** Estudios sólidos, pero contestados o dependientes del contexto.
- **C · Hipótesis.** Sugerente, sin base suficiente. Se publica para pensar, no para afirmar.

**Regla de tres columnas (mini diagrama):**

`DATO` — lo que se observó, con su incertidumbre.
`INTERPRETACIÓN` — lo que creemos que significa.
`VALOR` — lo que elegimos como bueno. La ciencia no decide esto por nosotros.

**Microcopy al pie:**
> La ciencia puede mostrar que algo es posible, qué cuesta y qué condiciones necesita. No puede probar que la libertad sea mejor. Eso lo firmas tú.

---

## 5. Las siete salas

**Etiqueta:** `EL EXPEDIENTE`

**Titular:**
# Siete salas.
## Un mismo cargo de fondo.

**Bajada:**
> Cada sala examina un pedazo de la hipótesis. Algunas ya están abiertas; las demás tienen el expediente en preparación y muestran quién lo está armando.

**Tarjetas de sala (orden):**

### 01 · La naturaleza coopera
**Dominio:** Biología y juegos.
**Pregunta:** ¿La naturaleza es solo competencia?
**Resumen:** La cooperación no es una excepción ni una ingenuidad: es una fuerza evolutiva. Pero no prueba que la naturaleza sea buena.
**Veredicto:** B · Evidencia media.
**Estado:** disponible.
**CTA:** Abrir la sala →

### 02 · Sin Estado se vivió
**Dominio:** Antropología e historia.
**Pregunta:** ¿Se puede vivir sin Estado?
**Resumen:** Existen y existieron sociedades sin Estado, con instituciones para impedir la concentración de poder. No todas eran igualitarias.
**Veredicto:** B · Evidencia media.
**Estado:** en preparación.
**CTA:** Ver el mapa de la sala →

### 03 · Los comunes funcionan
**Dominio:** Economía institucional.
**Pregunta:** ¿Quién decide lo que es de todos?
**Resumen:** Los recursos comunes se pueden gobernar sin privatización ni control estatal. La escala y el diseño institucional lo cambian todo.
**Veredicto:** A/B · Evidencia fuerte a escala media.
**Estado:** en preparación.
**CTA:** Ver el mapa de la sala →

### 04 · Las redes no necesitan centro
**Dominio:** Ciencia de redes y cibernética.
**Pregunta:** ¿Puede una red funcionar sin centro?
**Resumen:** Las redes descentralizadas son robustas ante fallos al azar y frágiles ante ataques dirigidos. La topología no es destino.
**Veredicto:** B · Evidencia media.
**Estado:** disponible.
**CTA:** Abrir la sala →

### 05 · La jerarquía tiene costos
**Dominio:** Organización y psicología.
**Pregunta:** ¿La jerarquía es eficiente?
**Resumen:** Mandar no es gratis: se pierde información, se apaga la motivación y se concentra el poder. A veces sigue siendo útil. Depende de la tarea.
**Veredicto:** B · Evidencia media.
**Estado:** en preparación.
**CTA:** Ver el mapa de la sala →

### 06 · Producir sin sobreproducir
**Dominio:** Ecología y economía política.
**Pregunta:** ¿Por qué se produce tanto y se desperdicia tanto?
**Resumen:** El sistema actual produce escasez y desperdicio al mismo tiempo. Se puede organizar la producción de otra forma; no hay una sola, ni es automática.
**Veredicto:** B · Evidencia media.
**Estado:** disponible.
**CTA:** Abrir la sala →

### 07 · La libertad se puede medir
**Dominio:** Psicología y política.
**Pregunta:** ¿Se puede medir la libertad?
**Resumen:** La autonomía, la confianza y la participación se asocian con bienestar. Los indicadores son contestados; la libertad no cabe en un solo índice.
**Veredicto:** B · Evidencia media.
**Estado:** en preparación.
**CTA:** Ver el mapa de la sala →

**Microcopy al final de la grilla:**
> Una sala sin objeción no está lista. Una sala con veredicto A no es una victoria: es una afirmación que todavía resiste.

**Interacción:** las tarjetas disponibles tienen borde de tinta y el veredicto visible; las que están en preparación usan trama de puntos y etiqueta «EN PREPARACIÓN». No se ocultan: el visitante ve el mapa completo.

---

## 6. «No te pido que me creas»

**Etiqueta:** `PRUEBA TÚ`

**Titular:**
# No te pido que me creas.
## Te doy las herramientas.

**Bajada:**
> Una idea se entiende mejor cuando la haces funcionar, la rompes y ves qué la sostiene. Estas son las dinámicas del expediente. Todas son modelos, no profecías.

**Tres dinámicas destacadas (núcleo inicial):**

1. **El torneo de la ayuda mutua** — Sala 01.
   - Texto: «Cinco estrategias. Un vecindario. Cambia el horizonte, el ruido y la memoria. Mira quién coopera cuando nadie vigila.»
   - Botón: `Jugar el torneo →`
2. **El tablero del exceso** — Sala 06.
   - Texto: «Un tercio de la comida se pierde. La ropa dura cada vez menos. Los materiales extraídos se triplicaron. Toca las cifras y mira dónde se rompe la cadena.»
   - Botón: `Abrir el tablero →`
3. **Gestiona un común** — Sala 03.
   - Texto: «Define límites, monitorea, sanciona y da voz. ¿Cuántas reglas necesitas para que el pozo no se seque?»
   - Botón: `Probar el común →` *(en preparación)*

**Nota metodológica visible (mono, pequeño):**
`Los modelos son ilustrativos. Las cifras reales están en la sala de datos.`

---

## 7. La objeción en el centro

**Etiqueta:** `LA OBJECIÓN NO ES UN ADORNO`

**Titular:**
# Si tu idea no aguanta la mejor crítica, no aguanta nada.

**Cuerpo:**
> Ponemos la objeción al centro porque un expediente sin contradicción es propaganda. Estas son las tres que más nos complican.

**Tres tarjetas de objeción (extracto):**

1. **«La gente es egoísta.»**
   - Versión fuerte: «La cooperación es frágil; en cuanto hay un aprovechador, se desmorona.»
   - Respuesta breve: «La evidencia muestra que la cooperación se sostiene bajo condiciones: futuro compartido, sanción, reputación, instituciones. No es automática.»
   - Veredicto: B · Parcialmente cierto.
   - Enlace: `Ver la objeción completa →` (máquina de objeciones)
2. **«No escala.»**
   - Versión fuerte: «Los comunes y las asambleas funcionan en pueblos chicos, no en sociedades complejas.»
   - Respuesta breve: «La escala es un problema real. Hay mecanismos de federación y coordinación, pero no hay prueba de que funcionen en todo.»
   - Veredicto: B · Evidencia media.
3. **«El problema del cálculo es real.»**
   - Versión fuerte: «Sin precios, nadie sabe qué producir ni cuánto cuesta realmente.»
   - Respuesta breve: «Cierto para la planificación central. El anarquismo no tiene por qué ser un plan central; pero tampoco escapa al problema de coordinar información dispersa.»
   - Veredicto: B · Evidencia media.

**CTA:** `Entrar a la máquina de objeciones →`
**Microcopy:** `Elige una objeción. Te mostramos la versión más fuerte, la evidencia y lo que queda abierto.`

---

## 8. El gabinete de los saberes

**Etiqueta:** `TESTIGOS`

**Titular:**
# Nadie entra entero al expediente.

**Bajada:**
> De cada pensador o disciplina tomamos lo que sirve y dejamos lo que no. No hay santos ni antepasados intocables.

**Tres fichas destacadas (núcleo):**

- **Kropotkin** · Biología y geografía.
  - Idea central: la ayuda mutua como factor de evolución.
  - Qué tomar: la cooperación como pregunta científica.
  - Qué dejar: la idealización de la naturaleza y la prueba anecdótica.
- **Elinor Ostrom** · Economía política.
  - Idea central: los comunes se gobiernan con reglas, no con buenas intenciones.
  - Qué tomar: diseño institucional, monitoreo, sanción gradual.
  - Qué dejar: la escala media como si fuera toda la escala.
- **Stafford Beer** · Cibernética.
  - Idea central: organizar como un sistema viable que se regula a sí mismo.
  - Qué tomar: variedad, retroalimentación, diseño de coordinación.
  - Qué dejar: la tentación tecnocrática y la ilusión de un cerebro central.

**CTA:** `Ver el gabinete completo →`

---

## 9. El taller (separado del expediente)

**Etiqueta:** `CAJA DE HERRAMIENTAS · NO ES EVIDENCIA`

**Titular:**
# Para organizarse también hacen falta herramientas.

**Cuerpo:**
> El FODA, el mapeo de actores y la teoría del cambio no prueban que el anarquismo funcione. Sirven para ordenar una asamblea, una cooperativa, una campaña o una olla común. Por eso viven en el taller, no en las salas.

**Tarjeta:
`FODA interactivo`**
> Hagan el diagnóstico de su organización. Cárguenlo, discútanlo, expórtenlo. La app no decide por ustedes.

- Botón: `Abrir el taller →`
- Nota: `Ninguna herramienta de gestión se usa como prueba en el expediente.`

**Diseño:** esta sección va en una banda visual distinta del resto, con fondo tinta y texto papel, para que nadie confunda el taller con una sala.

---

## 10. Lo que no sabemos

**Etiqueta:** `EL HUECO TAMBIÉN ES PARTE DEL EXPEDIENTE`

**Titular:**
# Lo que no sabemos.

**Cuerpo:**
> La ciencia no solo se define por lo que afirma. También por lo que todavía no puede responder.

**Lista visible (diez preguntas):**

1. ¿Cómo escalar comunes más allá de la escala media?
2. ¿Cómo coordinar la producción sin señales de precio? ¿Con qué instituciones?
3. ¿Cómo evitar el poder informal en organizaciones planas?
4. ¿Cómo sostener la seguridad bajo represión?
5. ¿Puede la tecnología descentralizada resistir la concentración del cómputo?
6. ¿Cuáles son los costos de transición y quién los paga?
7. ¿Cuánto de la evidencia es WEIRD y cuánto es universal?
8. ¿Se puede medir la libertad sin reducirla a un índice?
9. ¿Qué pasa con la escala de los casos contemporáneos?
10. ¿Qué evidencia nos haría abandonar la hipótesis?

**Microcopy:**
> Si tienes evidencia que responda alguna de estas preguntas, el expediente se actualiza. Las correcciones son públicas.

---

## 11. Armá tu expediente

**Etiqueta:** `PARA LLEVAR`

**Titular:**
# Armá tu expediente.

**Cuerpo:**
> Elige las salas, las objeciones y los datos que te sirvan. Descarga un PDF para leer en asamblea, compartir en el grupo o discutir en clase. Sin cuenta, sin correo, sin rastreo: todo se arma en tu navegador.

**Controles:**

- [ ] Portada y método
- [ ] Sala 01 · La naturaleza coopera
- [ ] Sala 02 · Sin Estado se vivió
- [ ] Sala 03 · Los comunes funcionan
- [ ] Sala 04 · Las redes no necesitan centro
- [ ] Sala 05 · La jerarquía tiene costos
- [ ] Sala 06 · Producir sin sobreproducir
- [ ] Sala 07 · La libertad se puede medir
- [ ] Objeciones seleccionadas
- [ ] Bibliografía completa
- [ ] Hoja de notas en blanco

**Botones:**
- `Generar PDF` (o `Descargar expediente`)
- `Descargar solo portada` (PNG)
- `Limpiar selección`

**Estados:**
- Vacío: «Todavía no elegiste nada. Empieza por la Sala 01 o usa la selección sugerida.»
- Cargando: «Armando el expediente en tu navegador…»
- Error: «No pudimos generar el PDF. Prueba con menos salas o recarga la página.»
- Éxito: «Listo. Tu expediente se descargó. No se guardó ninguna copia acá.»

**Selección sugerida (por defecto):** Sala 01 + Sala 06 + método + bibliografía.

**Microcopy final:** `Contenido CC BY-SA 4.0. Código MIT. Los datos, según su fuente.`

---

## 12. Pie de página

**Bloque de marca:**
ISOTROPÍA · El centro está en todas partes.

**Bloque de proyecto:**
Isotropía es un expediente independiente sobre evidencia, fuentes y organización sin centro. Publicado bajo el paraguas de Antarquia.

**Bloque de licencia:**
Contenido: CC BY-SA 4.0 · Código: MIT · Datos: según fuente.
Sin cookies. Sin analytics de terceros. Sin fuentes externas. Sin publicidad.

**Enlaces:**
- Mapa del argumento
- Fuentes y bibliografía
- Correcciones y changelog
- Línea roja y método
- Contacto

**Línea roja (extracto):**
> Análisis, historia y evidencia. Nada de contenido operativo, objetivos, armas, sabotaje ni datos personales. La seguridad se trata como cuidado, no como clandestinidad.

---

## 13. Microcopy reutilizable

**Botones:**
- `Abrir la sala →`
- `Ver las pruebas`
- `Leer la objeción`
- `Jugar el torneo`
- `Abrir el tablero`
- `Volver al expediente`
- `Siguiente sala →`
- `Anterior`

**Estados de carga:**
- `Cargando evidencia…`
- `Calculando el modelo…`
- `Dibujando la red…`

**Veredictos:**
- `A · Evidencia fuerte`
- `B · Evidencia media`
- `C · Hipótesis`
- `Sin veredicto todavía · en preparación`

**Advertencias de modelo:**
- `Esto es un modelo, no una predicción.`
- `Cambia los parámetros y observa qué supuestos sostienen el resultado.`
- `Los supuestos están abiertos. Puedes discutirlos.`

**Preguntas de cierre de sala:**
- `¿Qué tendría que ser distinto para que cambiaras de opinión?`
- `¿Qué evidencia falta?`
- `¿Qué parte de esto es dato y qué parte es interpretación?`

---

## 14. Notas de implementación

- Cada sección debe existir como HTML estático navegable sin JavaScript. Las interacciones son mejoras progresivas.
- El hero no usa video ni imágenes pesadas: diagrama SVG en línea, tipografía del sistema.
- Las tarjetas de sala deben enlazar a URLs profundas y tener versión imprimible.
- Los estados «en preparación» no deben parecer errores: llevan al mapa de la sala, con su cargo, su objeción y las fuentes ya definidas.
- La portada no debe mostrar un contador de «progreso» tipo embudo de ventas. El expediente no es una campaña de conversión.
- Sin pop-ups, sin newsletter en v1, sin chat, sin cookies.
- Los botones de descarga deben funcionar sin conexión después de cargar la página (si es posible); si no, indicar que requiere conexión.

---

*Este guion se apoya en `PLAN — Isotropía.md` y `MAPA — Isotropía.md`. Cualquier cambio de alcance se anota primero allá.*
