# Taller · FODA y otras herramientas

**Tipo:** guion de la caja de herramientas.
**Versión:** 0.1 · 16 de diciembre de 2026.
**Estado:** borrador. Herramienta auxiliar, no evidencia.

---

## 0. Advertencia que va siempre visible

> **Esto no prueba que el anarquismo funcione.**
> El FODA, el mapeo de actores y la teoría del cambio son herramientas para organizar una conversación. No son evidencia científica ni reemplazan el expediente. Sirven para que un grupo piense mejor; no para demostrar una tesis política.

Por eso el taller vive en una banda visual aparte, con fondo tinta y texto papel. Nunca se mezcla con las salas.

---

## 1. Para qué sirve

Sirve para:

- Ordenar lo que un grupo sabe y lo que no sabe sobre su propia organización.
- Hacer visibles tensiones que se evitan en la reunión.
- Convertir una lluvia de ideas en prioridades y tareas.
- Diseñar una estrategia concreta para un proyecto: una olla común, una cooperativa, una biblioteca popular, una campaña, una asamblea.

No sirve para:

- Probar una hipótesis científica.
- Decidir por votación lo que requiere deliberación.
- Reemplazar el análisis de poder, la evidencia o el conflicto.
- Producir un plan perfecto.
- Simular participación: si lo llena una sola persona, es un FODA de esa persona, no del grupo.

---

## 2. Guion de la herramienta

### Paso 0 · Definir la unidad y el objetivo

Antes de escribir nada, responder:

- **¿Qué organización o proyecto estamos mirando?** No «el anarquismo»; algo concreto: «la olla común del barrio», «la cooperativa de reciclaje», «la campaña por el derecho a la vivienda».
- **¿Para qué hacemos esto?** Un objetivo verificable: «decidir si abrimos un segundo local», «planificar los próximos tres meses», «evaluar si la asamblea funciona».
- **¿Quiénes participan?** Idealmente, quienes hacen el trabajo y quienes reciben el resultado. Si falta un grupo afectado, el diagnóstico estará incompleto.
- **¿Quién facilita?** Alguien que no tenga interés directo en el resultado, o que al menos pueda separar su rol.

**Regla:** sin objetivo, el FODA se convierte en una lista de quejas.

### Paso 1 · FODA

Cuatro cuadrantes:

| | **Ayuda** | **Estorba** |
|---|---|---|
| **Interno** | **Fortalezas** | **Debilidades** |
| **Externo** | **Oportunidades** | **Amenazas** |

Preguntas para cada cuadrante:

**Fortalezas**
- ¿Qué sabemos hacer bien?
- ¿Qué recursos tenemos (personas, tiempo, espacio, confianza, habilidades)?
- ¿Qué nos diferencia de otros grupos?
- ¿Qué hemos logrado que dependa de nosotras?

**Debilidades**
- ¿Qué nos cuesta hacer?
- ¿Dónde nos faltan personas, dinero, tiempo o habilidades?
- ¿Qué conflictos no hemos hablado?
- ¿Qué dependencias nos dejan en una posición frágil?

**Oportunidades**
- ¿Qué está cambiando afuera que nos favorece?
- ¿Hay aliados, fondos, políticas o demandas sociales que podamos aprovechar?
- ¿Qué necesidad insatisfecha podemos atender?

**Amenazas**
- ¿Qué puede empeorar?
- ¿Quién se opone y por qué?
- ¿Qué riesgos externos (precios, represión, desastres, competencia) nos afectan?
- ¿Qué pasa si no hacemos nada?

**Reglas de facilitación:**

- Primero generar, después ordenar. No criticar en la lluvia de ideas.
- Escribir hechos, no etiquetas. «No tenemos contadora» es una debilidad; «somos desordenados» es un juicio.
- Preguntar «¿cómo lo sabemos?» para cada afirmación importante.
- Separar lo interno de lo externo; es lo que más se confunde.
- Dejar un espacio para «no sabemos». La ignorancia también es un dato.

### Paso 2 · TOWS: cruzar los cuadrantes

El FODA solo describe. El TOWS obliga a pensar estrategias:

| | **Oportunidades** | **Amenazas** |
|---|---|---|
| **Fortalezas** | **FO:** usar fortalezas para aprovechar oportunidades. | **FA:** usar fortalezas para enfrentar amenazas. |
| **Debilidades** | **DO:** superar debilidades para aprovechar oportunidades. | **DA:** reducir debilidades y evitar amenazas. |

Para cada cruce, escribir una acción concreta:

- **FO:** «Tenemos experiencia en huertas y hay demanda de alimentos; abrimos un taller de huerta comunitaria.»
- **FA:** «Tenemos una red de vecinos y hay presión de desalojo; organizamos un sistema de alerta y apoyo legal.»
- **DO:** «Nos falta comunicación y hay una feria barrial; hacemos una jornada de difusión.»
- **DA:** «No tenemos bodega y los precios suben; acordamos compra conjunta y un espacio prestado.»

**Regla:** cada estrategia debe tener responsable, plazo y señal de éxito. Si no, es un deseo.

### Paso 3 · Plan de una página

El resultado no es un documento de veinte páginas. Es una página con:

1. **Objetivo** (una frase).
2. **Tres prioridades** (no diez).
3. **Una acción por prioridad** (qué, quién, cuándo, cómo se sabe si funcionó).
4. **Un riesgo principal** y qué se hará si ocurre.
5. **Una fecha de revisión.**

---

## 3. Especificación de la herramienta interactiva

### Interfaz

**Título:** FODA de la organización
**Bajada:** «No es un diagnóstico científico. Es una conversación ordenada.»
**Advertencia fija:** «Esta herramienta no prueba nada sobre el anarquismo. Sirve para organizarse.»

**Campos iniciales:**

- Nombre de la organización o proyecto.
- Objetivo de la sesión.
- Participantes (opcional, solo nombres o roles; no datos personales sensibles).
- Facilitador/a.

**Cuatro cuadrantes con campos de texto libre.** Cada ítem se puede:

- Editar.
- Mover a otro cuadrante (con confirmación: «¿Seguro que es interno/externo?»).
- Marcar como «dato» o «percepción».
- Priorizar con una estrella (máximo 3 por cuadrante).

**Vista TOWS:** genera una matriz 2×2 con los cruces; el grupo escribe las estrategias. No se autogeneran estrategias con IA: la herramienta no piensa por el grupo.

**Plan de una página:** formulario con objetivo, prioridades, acciones, responsables, fechas y revisión.

**Exportación:**

- PDF con la matriz y el plan.
- CSV con los ítems.
- JSON para reimportar.
- Sin guardado en servidor. Todo en el navegador. Aviso: «Si cierras la pestaña sin descargar, se pierde.»

**Accesibilidad:**

- Formularios nativos, etiquetas visibles.
- Navegación por teclado.
- Contraste AA.
- Sin arrastrar y soltar como única forma de mover ítems; botones «mover a…».
- Versión imprimible.

### Ejemplo ilustrativo (cargado por defecto)

**Organización:** Cooperativa de reciclaje «La Chispa» (ficticia, para el ejemplo).
**Objetivo:** decidir si abrir un segundo punto de acopio.

| Fortalezas | Debilidades |
|---|---|
| Experiencia de tres años; red de 40 hogares; acuerdo con la municipalidad; equipo estable. | Falta de bodega; una sola camioneta; comunicación interna informal; dependencia de una persona para las planillas. |

| Oportunidades | Amenazas |
|---|---|
| Nueva ordenanza de reciclaje; demanda de talleres escolares; posible fondo vecinal. | Aumento del precio del combustible; competencia de una empresa privada; riesgo de que el municipio cambie de autoridad. |

**Estrategias TOWS:**

- **FO:** ofrecer talleres escolares pagados para financiar el segundo punto.
- **FA:** diversificar proveedores y acordar precios con la municipalidad antes de invertir.
- **DO:** documentar las planillas y formar a dos personas para que no dependa de una.
- **DA:** postergar la apertura hasta tener bodega y un colchón de tres meses.

**Plan:** abrir un segundo punto en el segundo semestre; prioridad 1: bodega; prioridad 2: formación; prioridad 3: convenio municipal; revisión en 90 días.

*Ejemplo inventado. No usar como caso real.*

---

## 4. Guion de facilitación (90 minutos)

| Tiempo | Actividad |
|---|---|
| 0–10 min | Presentar objetivo, reglas y alcance. Aclarar que no es una prueba política. |
| 10–25 min | Lluvia de ideas en cuatro cuadrantes (post-its o formulario). |
| 25–40 min | Agrupar, aclarar y separar hechos de percepciones. |
| 40–55 min | Priorizar: máximo tres ítems por cuadrante. |
| 55–75 min | TOWS: cruzar y escribir acciones. |
| 75–85 min | Plan de una página: responsables y fechas. |
| 85–90 min | Cierre: qué falta, quién revisa, cuándo. |

**Reglas del grupo:**

- Hablar desde la experiencia, no desde la teoría.
- No interrumpir; usar turnos.
- Se puede decir «no sé».
- Las disidencias se registran; no se borran.
- Si hay una persona que domina, el facilitador devuelve la palabra.
- Si hay un conflicto de poder, no se resuelve con un FODA: se agenda aparte.

---

## 5. Límites y críticas

El FODA tiene críticas justas:

- **Es descriptivo y estático.** Una foto no explica el cambio.
- **Puede ocultar conflictos.** Un consenso superficial no es un diagnóstico.
- **Confunde lo interno y lo externo.** Casi siempre.
- **Puede volverse una lista de deseos.** Sin responsables ni fechas, no sirve.
- **No es una teoría.** Es una heurística de conversación.
- **Puede legitimar decisiones ya tomadas.** Si se usa para «validar» lo que decidió la dirección, es teatro.

Por eso el taller incluye:

- Separar dato de percepción.
- Registrar disidencias.
- Preguntar «¿cómo lo sabemos?».
- Revisar el plan en una fecha fija.
- No usar el FODA como prueba en las salas.

---

## 6. Otras herramientas del taller

### Mapa de actores
Identificar quién influye, quién es afectado y quién puede bloquear. No para manipular: para saber a quién escuchar y con quién negociar.

### Teoría del cambio
Si hacemos X, esperamos Y porque Z. Hacer explícitos los supuestos y las condiciones. Útil para campañas y proyectos.

### Premortem
Imaginar que el proyecto fracasó y escribir por qué. Sirve para detectar riesgos que el optimismo oculta.

### Matriz de decisiones
Criterios, pesos y alternativas. Útil para decisiones complejas; no para reemplazar la deliberación.

### Crítica a los OKR
Los OKR pueden ordenar objetivos, pero también burocratizar y empujar métricas vacías. En el taller se usan con cuidado, nunca como medida de valor humano.

---

## 7. Fuentes y lecturas

- Weihrich, H. (1982). The TOWS matrix: A tool for situational analysis. *Long Range Planning*, 15(2), 54–66. https://doi.org/10.1016/0024-6301(82)90120-0
- Ostrom, E. (1990). *Governing the Commons*. (Para los principios de diseño que se usan en la Sala 03, no para el FODA.)
- Mintzberg, H. (1994). The fall and rise of strategic planning. *Harvard Business Review*, 72(1), 107–114. (Crítica a la planificación como ritual.)
- Klein, G. (2007). Performing a project premortem. *Harvard Business Review*, 85(9), 18–19.
- Snowden, D. J., & Boone, M. E. (2007). A leader's framework for decision making. *Harvard Business Review*, 85(11), 68–76. (Cynefin; útil para distinguir problemas simples, complicados y complejos.)

**Nota:** el origen del FODA es difuso y se atribuye a varias personas y consultoras de los años 60 y 70. No conviene presentarlo como una teoría con un padre único. Lo que importa es su uso y sus límites.

---

## 8. Microcopy

**Entrada:**
> «El diagnóstico no decide. Ordena la conversación para que ustedes decidan.»

**Al exportar:**
> «Listo. El archivo se generó en tu navegador. No guardamos copia.»

**Al cerrar sin exportar:**
> «Si cierras ahora, se pierde lo que escribiste. ¿Quieres descargar primero?»

**Al usar el ejemplo:**
> «Este es un caso inventado. Bórralo y escribe el tuyo.»

**Al final:**
> «Un FODA no cambia una organización. Lo hace una decisión colectiva, con responsables y revisión.»

---

*Esta herramienta se mantiene fuera del expediente. Si alguna vez se usa como evidencia, se saca del taller y se somete al estándar A/B/C.*
