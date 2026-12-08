# Auditoría Pedagógica y Audiovisual — Matemática Socatres (180 Lecciones)

**Repositorio auditado (solo lectura):** `C:\Users\david.troncoso\proyectos\Socrates`  
**Cobertura verificada:** **180 / 180 lecciones** de `subject === "matematica"` (`5b` a `4m`), 0 omisiones, 0 duplicados.  
**Fuentes inspeccionadas:** `public/content.js` (`seedCatalog()`), `public/curriculum.js`, `public/learning.js`, `public/lesson-notes.js`, `public/idea-visuals.js`, `public/generators.js`, los **180 guiones** en `video/lessons/<id>.mjs`, los componentes Remotion reales en `video/src/visuals/{Balance,Concepts,Geo,Math,Proofs,Text}.jsx`, y el libro histórico `docs/auditoria-lecciones-videos-socatres.xlsx`.  
**Metodología:** Auditoría paralela por 4 bloques no solapados (`5b–6b`, `7b–8b`, `1m`, `2m–4m`) + verificación cruzada automatizada en Node sobre las 180 lecciones + inspección directa en código fuente de 22 lecciones clave para calibración uniforme.

---

## 1. Resumen Ejecutivo

La auditoría integral revela una **bifurcación estructural clara** en el catálogo de Matemática de Socatres:

- **Cohorte rediseñada / reciente (~55 lecciones):** Cuenta con metáforas memorables con nombre propio (*El Borrador de Fracciones*, *El Gorro de Cumpleaños*, *La Diagonal que no Calza*, *La Esquina que Falta*, *El Espejo de la Diagonal*, *El Piso de Baldosas*), casi **0 colisiones** entre video/ejemplos y preguntas, y `mistakes` diagnósticos por pregunta. Sin embargo, en esta cohorte aparecieron **bugs concretos en props de Remotion** (`FunctionMachine` invertida, `PowerLadder` con saltos omitidos, `NumberLine` entero para fracciones) y algunos errores puntuales de audio/texto o terminología.
- **Cohorte heredada (~125 lecciones):** Concentra el **100 % de los 24 videos solo-texto**, el **97 % de las colisiones literales** entre guiones/ejemplos y preguntas Q1–Q4/Repaso, y la totalidad de las 16 lecciones sin `mistakes` diagnósticos. La excelente noticia es que **más de 40 de estas lecciones C ya tienen metáforas y animaciones de nivel A o B+**: están retenidas en **C** principalmente porque sus guiones y ejemplos resuelven verbatim los mismos ejercicios que Q1–Q4.

### Distribución Calibrada de Notas (180 Lecciones)

| Nota | Definición | Cantidad | % del total |
|:---:|---|---:|---:|
| **A** | Memorable, visual animado sólido, 0 colisiones, matemática y progresión limpias | **22** | **12,2 %** |
| **B** | Base sólida sin errores graves ni colisiones directas; requiere enriquecer visuales, intuición o cerrar brechas menores | **24** | **13,3 %** |
| **C** | Crítica: video 100 % solo-texto, colisiones directas con Q1–Q4/Repaso, bug matemático/visual/audio o receta seca sin intuición | **134** | **74,4 %** |
| **Total** | **Catálogo completo de Matemática (`5b`–`4m`)** | **180** | **100,0 %** |

### Desglose por Curso

| Curso | Total | **A** | **B** | **C** | Videos solo-texto (0 rich) | Solo 1 beat visual rico | Colisiones directas verificadas | Con `IDEA_VISUAL` en app | Con generador (`generators.js`) |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 5° Básico (`5b`) | 1 | 0 | 0 | 1 | 0 | 0 | 1 | 1 | 1 |
| 6° Básico (`6b`) | 53 | 6 | 10 | 37 | 7 | 19 | 33 | 22 | 53 |
| 7° Básico (`7b`) | 24 | 0 | 0 | 24 | 5 | 2 | 24 | 9 | 22 |
| 8° Básico (`8b`) | 21 | 1 | 1 | 19 | 2 | 3 | 19 | 8 | 21 |
| 1° Medio (`1m`) | 33 | 6 | 7 | 20 | 4 | 6 | 14 | 5 | 32 |
| 2° Medio (`2m`) | 24 | 8 | 4 | 12 | 4 | 6 | 10 | 3 | 24 |
| 3° Medio (`3m`) | 11 | 0 | 2 | 9 | 1 | 6 | 9 | 0 | 11 |
| 4° Medio (`4m`) | 13 | 1 | 0 | 12 | 1 | 5 | 11 | 0 | 13 |
| **Total Matemática** | **180** | **22** | **24** | **134** | **24** | **47** | **121** | **48** | **177** |

> **Lecciones modelo (las 22 Nota A actuales):** `base-ecuaciones-cajitas`, `base-redes-vistas`, `base-paralelas`, `base-volumen-cubitos`, `base-cero-uno`, `base-rectangulos-disenar` (6b); `inecuaciones-racionales` (8b); `cono`, `ecuaciones-fracciones`, `completar-cuadrado`, `cono-area`, `homotecia-propiedades`, `arboles-probabilidad` (1m); `logaritmos`, `logaritmo-base`, `esfera`, `irracionales`, `trigonometria-aplicada`, `ecuacion-completar`, `problemas-cuadraticas`, `vectores-trig` (2m); `geometria-analitica` (4m). **Referentes absolutos del catálogo:** `esfera` (8/9 beats 3D/geométricos), `cono` / `cono-area` (3D real `pouring3d`/`geoproof`), `arboles-probabilidad` y `completar-cuadrado`.

---

## 2. Métricas Objetivas (Verificación Automatizada Node + Auditoría Humana)

Se ejecutó un análisis automatizado en Node sobre las **180 lecciones** (`seedCatalog()` + los 180 archivos `video/lessons/<id>.mjs` + `public/idea-visuals.js` + `public/generators.js`) cruzado contra las 4 auditorías manuales:

| Indicador objetivo | Conteo exacto | % sobre 180 | Fuente y notas |
|---|---:|---:|---|
| Lecciones con guion de video (`video/lessons/<id>.mjs`) | **180 / 180** | 100,0 % | 0 videos faltantes |
| **Videos 100 % solo-texto** (solo `lines`/`cards`/`list`/`steps`/`table`/`passage`) | **24 / 180** | 13,3 % | 100 % coincidencia exacta Node vs. 4 auditores (7 en 6b, 5 en 7b, 2 en 8b, 4 en 1m, 4 en 2m, 1 en 3m, 1 en 4m) |
| Videos sub-visuales (**exactamente 1 beat visual rico** y resto texto) | **47 / 180** | 26,1 % | Suma **71/180 (39,4 %)** con ≤ 1 beat gráfico |
| **Colisiones directas verificadas** (app y/o video resuelven Q1–Q4/Repaso) | **121 / 180** | 67,2 % | 62/180 colisión textual/algebraica exacta detectada por Node; 121/180 confirmadas incluyendo problemas en palabras y equivalencias |
| Lecciones con **errores críticos matemáticos, visuales o de audio en video/app** | **15 / 180** | 8,3 % | Ver Ola 1A (todos verificados línea por línea en código fuente) |
| `concept` (idea clave en app) **sin ancla metafórica explícita** (tono procedimental/definitorio) | **118 / 180** | 65,6 % | Medido sobre `concept` sin pie legal MINEDUC ni `description` metafórica |
| Guiones `.mjs` con comentario superior `// Metáfora...` | **180 / 180** | 100,0 % | 0/180 exportan campo estructurado `metaphor` en el objeto JS; **50/180 (27,8 %)** no sostienen la metáfora en la narración `say` |
| Cobertura de `IDEA_VISUALS` (`public/idea-visuals.js`) | **48 / 180** | 26,7 % | **132/180 sin diagrama en la app** (0/24 en 3° y 4° Medio) |
| Cobertura de `mistakes` diagnósticos por pregunta (`q[5]`) | **164 / 180** | 91,1 % | **16 lecciones con 0/5 `mistakes`** (12 core originales + `porcentajes`, `circulos`, `pitagoras`, `probabilidad-experimental`, `base-posibilidad`, etc.) |
| Cobertura de generadores dinámicos (`public/generators.js`) | **177 / 180** | 98,3 % | `freshQuestions()` solo filtra `concept`/`examples`, nunca `video/lessons/*.mjs` |

### Verificación Cruzada y Calibración Aplicada
Se inspeccionaron directamente en código fuente **22 lecciones** (las 4 lecciones **A** con alertas automáticas, 8 lecciones **B** limítrofes y 10 lecciones **C** con bugs críticos, más `video/src/visuals/Concepts.jsx`):
- **Confirmación de las 4 A revisadas:** `inecuaciones-racionales`, `ecuaciones-fracciones`, `homotecia-propiedades` y `logaritmos` se confirmaron como **A válidas** (las alertas del script eran coincidencias numéricas incidentales en ejercicios distintos).
- **Confirmación de los 10 bugs críticos C revisados:** 100 % reproducidos textualmente en `curriculum.js`, `video/lessons/*.mjs` y `Concepts.jsx`.
- **Recalibración entre bloques aplicada (`B → C` en 2 lecciones de Media):** Para mantener el mismo estándar estricto en los 4 bloques (donde cualquier error matemático visible en un video publicado es **C**, como `base-graficos-barras` en `6b` y `notacion-cientifica` en `1m`), se recalificaron **`ipc-uf`** (`4m`, Beat 1 muestra `100 → 105 → 110` en vez de `110,25` con dos subidas de +5 %) y **`logaritmos-propiedades`** (`2m`, Beat 1 usa `PowerLadder` saltando pisos `0→2→3→5` con flechas falsas de `× 2` sobre saltos de `× 4`) de **B → C**.

---

## 3. Patrones Sistémicos y Causas Raíz

1. **Causa raíz de las 121 colisiones (`public/generators.js:4377–4398`):**
   - `freshQuestions()` solo verifica `solvedIn(lesson.concept, q) || solvedIn(lesson.examples, q)`. **Nunca inspecciona `video/lessons/<id>.mjs`, `public/lesson-notes.js` (`IDEA_EXTRAS`) ni `public/idea-visuals.js`**.
   - Además, `solvedIn()` ignora cualquier ejercicio de 1 solo dato numérico con `|n| < 10` (línea 4380), dejando pasar colisiones exactas como `circulos` (radio 3 → 28,26; radio 5 → 31,4 / 78,5), `base-longitud` (`3 km → 3000 m`) o `permutaciones` (`4! → 24`).
   - Las preguntas estáticas en `curriculum.js` y `learning.js` repiten los mismos ejercicios que los guiones heredados, dejando 4/4 o 5/5 ítems quemados en más de una docena de lecciones (`teselados`, `variable-aleatoria`, `funciones-trigonometricas`, `jerarquia-enteros`, `promedio`, `algebra-producto`, `potencias-10`, `ecuacion-cuadratica`, `raices-simplificar`, `complejos-mult`, `trigonometria`, `numero-e`, `valor-absoluto`, `probabilidad-sociedad`, `base-multiplicar`, `base-decimales`, `decimales-mult`, `base-redondeo`, `base-fracciones-equivalentes`).
2. **Bugs recurrentes en primitivos Remotion (`video/src/visuals/`):**
   - **`FunctionMachine` con `reverse: true` (`Concepts.jsx:145–192`):** Coloca `ops[0]` a la derecha (primer paso) y `ops[1]` a la izquierda (salida final). Tanto `despejar-formulas` (B2) como `inversa-formula` (B2) pasaron `ops` en orden invertido, renderizando operaciones matemáticamente falsas que contradicen la locución.
   - **`PowerLadder` (`Concepts.jsx:24–79`):** Etiqueta automáticamente cada transición con `× base` sin verificar si se omitieron peldaños (`notacion-cientifica` B1 dibuja `× 10` entre `10⁻⁷`, `10⁰` y `10⁷`; `logaritmos-propiedades` B1 dibuja `× 2` en saltos de `× 4`). Además, en `logaritmos` y `logaritmo-base` el «Piso 0» aparece arriba y el «Piso 5» abajo mientras se narra *subir*.
   - **`ProbSpace` en modo `tree` (`Concepts.jsx`):** Dibuja cada hoja desde la raíz de forma independiente, duplicando visualmente nodos compartidos de nivel 1 (`reglas-probabilidad`, `arboles-probabilidad`).
   - **Primitivos mal elegidos para el concepto:** `base-fracciones-recta` usa `NumberLine` entero `0..4` para enseñar `3/4 < 1`; `angulos-paralelas` usa `angles kind:"cross"` (4 ángulos sin paralelas); `construcciones` B3 usa suplementario `40°/140°` para ilustrar bisectriz de `80°`; `base-cuadriculas` B2 dibuja flecha diagonal cuando enseña caminos sin diagonales; `euclides` (`Proofs.jsx`) dibuja obtuso (~103°) el vértice recto.
3. **Brecha entre el video (rico) y la app (textual):**
   - Solo **48/180 (26,7 %)** lecciones tienen diagrama en `public/idea-visuals.js` (y **0/24** en 3° y 4° Medio).
   - En **118/180 (65,6 %)** lecciones, `concept` en la app explica la regla sin la metáfora visual del video (por ejemplo, `pitagoras` tiene baldosas en el video pero solo fórmula seca en `concept`; `circulos` usa «cabra y estaca» en la app vs. «rueda desenrollada y pizza» en el video).
   - En al menos 15 lecciones de la ola nueva (9 en 6b + `recta-pendiente`, `sistemas-metodos`, `diagrama-cajon`, `racionales-propiedades`, `homotecia`, `angulos-razones`), una habilidad o fórmula exigida en Q3–Q4/Repaso falta en `concept` o en el video.
4. **Progresión Q1 → Q4 plana o invertida y desalineaciones puntuales:**
   - Detectada en ~20 lecciones (`probabilidad-teorica`, `graficos-enganosos`, `proporciones`, `isometrias`, `muestreo`, `problemas-recetas/cuentas/viajes`, `recta-ajuste`, `variable-aleatoria`, `funcion-inversa`, `binomial`, `factorizacion`, `potencias-racionales`, `parabola-canonica`, etc.).
   - 16 lecciones carecen por completo de `mistakes` específicos por pregunta (`equations`, `signs`, `both`, `racionales`, `combinadas`, `enteros`, `semejantes`, `proporciones`, `funcion`, `porcentajes`, `circulos`, `pitagoras`, `probabilidad-experimental`, `problemas`, `notables`, `base-posibilidad`).

---

## 4. Hoja de Ruta Priorizada de Acción

### Ola 1 — Correcciones Críticas (134 Lecciones **C**)

Para maximizar el impacto pedagógico por hora de trabajo, la Ola 1 se divide en **4 sub-oleadas secuenciales**:

#### Ola 1A — Bugs Críticos de Matemática, Visuales, Audio y Spoilers (15 lecciones · Prioridad Máxima)
*Errores activos que enseñan matemática falsa, contradicen el audio o regalan la respuesta. Varias de estas lecciones suben directo a **A** con cambios de 1 a 10 líneas.*

| # | Curso | ID | Tipo de fallo crítico | Fix concreto | Destino estimado |
|---:|:---:|---|---|---|---|
| 1 | `6b` | `base-graficos-barras` | **Contradicción audio/ecuación (B3):** `say` dice `"cincuenta más treinta, ochenta"`, `eq` dice `Total = 100` (barras 50, 30, 20). | Alinear audio y ecuación (sumar los 3 días = 100 o usar 2 barras) y re-narrar B3. | **A** |
| 2 | `6b` | `base-posibilidad` | **Contradicción audio/visual (B2):** `say` narra `"7 verdes y 2 naranjas"`, `probspace` dibuja `5 verdes y 1 naranja (5 de 6)`. | Igualar `say` y `probspace` (ej. 5 verdes y 1 naranja) + agregar `mistakes`. | **A** |
| 3 | `6b` | `base-fracciones-recta` | **Bug visual Remotion (B1):** `NumberLine(min:0, max:4, marker:3)` rotula enteros `0..4` mientras enseña `3/4` entre 0 y 1. | Soportar ticks fraccionarios (`labels: ["0","1/4","2/4","3/4","1"]`) en `NumberLine`. | **B+/A** |
| 4 | `6b` | `angulos-paralelas` | **Bug visual Remotion (B1):** Narra 2 paralelas + 8 ángulos (F/Z), pero usa `angles kind:"cross"` (1 cruce, 4 ángulos). | Agregar `kind:"parallel"` en `Geo.jsx` con 2 paralelas, transversal y 2 colores. | **A** |
| 5 | `6b` | `base-simetria` | **Error matemático en `mistakes` Q1:** Habla de `"diagonales"` de un triángulo (no tiene) + colisión B3→Q1 + typo `"1 pasos"`. | Reescribir `mistakes` Q1, cambiar figura de B3 y corregir `"1 paso"`. | **A** |
| 6 | `6b` | `base-cuerpos` | **Colisión B3→Q4 + error gramatical:** `"¿Cuántas vértices?"` en Q1–Q3 + `concept` omite fórmula de Euler `C + V = A + 2`. | Corregir género (`"¿Cuántos vértices?"`), cambiar prisma en B3 y sumar Euler a `concept`. | **A** |
| 7 | `1m` | `despejar-formulas` | **Bug crítico `FunctionMachine reverse:true` (B2):** Dibuja `v → ÷ a → t → − v₀ → Sale v − v₀` (invertido). | Invertir orden del arreglo `ops` en B2 (o corregir `FunctionMachine` en `Concepts.jsx`). | **A** |
| 8 | `2m` | `inversa-formula` | **Bug crítico `FunctionMachine reverse:true` (B2):** Dibuja `5 → ÷ 2 → 2 → − 1 → Sale 4` (falso; contradice `f⁻¹(5)=2`). | Mismo fix de `ops` en B2 / `Concepts.jsx`. | **A** |
| 9 | `1m` | `potencias-negativas` | **Spoiler literal en Q2 (`3⁻¹`):** El prompt dice `"(por ejemplo 1/3)"`, regalando la respuesta exacta. | Cambiar ejemplo de formato a `"(por ejemplo 1/5)"`. | **A** |
| 10 | `1m` | `segmentos-circulares` | **Error de terminología geométrica (Q4 y Rev):** Llama `"Segmento circular de 180°"` a `semicírculo − triángulo inscrito`. | Renombrar Q4/Rev a `"Semicírculo menos triángulo inscrito"` (un segmento de 180° es todo el semicírculo). | **A** |
| 11 | `1m` | `notacion-cientifica` | **Bug matemático `PowerLadder` (B1):** Dibuja `× 10` en saltos de `× 10⁷` (`10⁻⁷ → 10⁰ → 10⁷`) + 4/5 beats texto. | Soportar etiquetas de salto por peldaño en `PowerLadder` (`× 10⁷`) y enriquecer B2–B4. | **B+/A** |
| 12 | `2m` | `logaritmos-propiedades` | **Bug matemático `PowerLadder` (B1):** Salta pisos (`0→2→3→5`) rotulando `× 2` en saltos de `× 4` + 4/5 beats texto. | Mostrar los 6 pisos consecutivos `0..5` (o flechas de salto real) y agregar visual en B2–B3. | **B+/A** |
| 13 | `4m` | `ipc-uf` | **Error matemático en barras (B1):** `Año 1: 100 → Año 2 (+5%): 105 → Año 3 (+5%): 110` (debe ser `110,25`). | Corregir barra Año 3 a `110,25` (interés compuesto sobre la canasta anterior) y actualizar B1. | **A** |
| 14 | `1m` | `racionales-propiedades` | **3 fallos críticos:** B2 `NumberLine` dibuja `3/4` hasta `to:1`; B2 muestra `eq` de B3 (`−12/4=−3`); Q4/Rev evalúan ecuaciones lineales fuera de tema. | Corregir `to: 0.75` y `eq` en B2; reemplazar Q4/Rev por clausura/densidad/propiedades en ℚ. | **B+** |
| 15 | `2m` | `ecuacion-cuadratica` | **Error de signo algebraico + 4/4 colisiones:** Afirma «dos números que sumen `b`» cuando en `x²−5x+6=0` las raíces 2 y 3 suman `−b = +5`. | Corregir formulación («suman `−b`» o factores `(x+p)(x+q)` que suman `b`), cambiar números de Q1–Q4 y añadir `parabola`/`area`. | **B+/A** |

*(También corregir en este mismo sprint: `vectores.mjs` metadato `grade: "2° Medio"` → `"1° Medio"`, `homotecia` B6 contradicción `"Todo se multiplica por k"` vs. Q4 `k²`, `construcciones` B3/B4 visuales erróneos, `racionales` punto decimal inglés `0.5x` + 0 fracciones, y `racionales-mult` video que omite la división.)*

---

#### Ola 1B — Rediseño Visual de los 24 Videos 100 % Solo-Texto
*Ninguno de estos 24 videos tiene un solo beat gráfico (0 beats ricos). Además, 23 de los 24 presentan colisiones directas (solo `sistemas` no colisiona).*

| # | Curso | ID | Título | Tipos actuales (texto) | Colisiones verificadas | Primitivo Remotion recomendado |
|---:|:---:|---|---|---|---|---|
| 1 | `6b` | `jerarquia-parentesis` | Los paréntesis mandan | `cards, lines, steps, list` | Q1, Q2, Q4 | `tokens` / cajas anidadas + `steps` animado |
| 2 | `6b` | `tallo-hojas` | Diagrama de tallo y hojas | `table, lines, cards, list` | Q1, Q3 | Nuevo primitivo `stemleaf` o `bars` por decena |
| 3 | `6b` | `base-mult-dos-cifras` | Multiplicar por dos cifras | `lines, cards, list` | Q1, Q2 | `area` rectangular partido en 4 bloques |
| 4 | `6b` | `base-division-larga` | División larga paso a paso | `lines, list` | Q1, Q2, Q3 | `tokens` (billetes $100/$10/$1 con canje) |
| 5 | `6b` | `base-longitud` | Medidas de longitud | `lines, cards, list` | Q1, Q3 | `numberline` / `bar` con anclas físicas |
| 6 | `6b` | `base-tiempo` | Medidas de tiempo | `lines, list` | Q1, Q2, Q3 | `sector` (reloj 60 min) + `numberline` horaria |
| 7 | `6b` | `problemas-compras` | Problemas: compras y vuelto | `cards, lines, list` | Q1, Q2, Q3 | `bar` (modelo de barra suma y vuelto) |
| 8 | `7b` | `proporciones` | Proporcionalidad directa y regla de tres | `cards, table, lines, list` | Q1, Q2 (y 0 regla de tres) | `bar` proporcional doble + `chart` por `(0,0)` |
| 9 | `7b` | `potencias-10` | Potencias de 10 | `lines, cards, list` | Q1, Q2, Q3, Q4 (4/4) | `powerladder` base 10 con anclas de escala |
| 10 | `7b` | `problemas-recetas` | Problemas: recetas y mezclas | `cards, lines, list` | Q1 (y Q4 invertida) | `bar` proporcional de ingredientes |
| 11 | `7b` | `problemas-cuentas` | Problemas: dividir cuentas | `cards, lines, list` | Q1, Q2, Q3 | `bar` apilada (subtotal + % + reparto) |
| 12 | `7b` | `problemas-viajes` | Problemas: viajes y horarios | `cards, lines, list` | Q1, Q2, Q3 | `numberline` (distancia/velocidad/tiempo) |
| 13 | `8b` | `jerarquia-potencias` | Las potencias en la fila | `steps, cards, lines, list` | Q1, Q2, Q4 | `area` (`3²` como bloque 3×3) + `powerladder` |
| 14 | `8b` | `enteros-mult` | Multiplicar y dividir enteros | `lines, list` | Q1, Q2, Q4 | `numberline` (saltos + inversión de sentido) |
| 15 | `1m` | `problemas` | Modelamiento y problemas reales | `cards, passage, table, lines, list` | Q1 (+ `q[0]` spoilea ecuación) | `balance` (traducir texto → bolsas y bolitas) |
| 16 | `1m` | `sistemas` | Sistemas de dos ecuaciones | `cards, lines, list` | Ninguna | `plane` (cruce de rectas) + `balance` doble |
| 17 | `1m` | `funcion-dos-variables` | Funciones de dos variables | `cards, lines, list` | Q1 (+ distractor erróneo) | `machine` doble entrada + `bars` comparativas |
| 18 | `1m` | `doble-entrada` | Tablas de doble entrada | `table, lines, list` | Q1, Q2, Q3 | `bars` apiladas junto a tabla + app con tabla real |
| 19 | `2m` | `raices-simplificar` | Simplificar raíces | `lines, cards, list` | Q1, Q2, Q3, Q4 (4/4) | `area` / `shape` (cuadrados perfectos escondidos) |
| 20 | `2m` | `raices-enesimas` | Raíces enésimas y exponentes racionales | `lines, cards, list` | Q1, Q3, Q4 | `powerladder` inverso + `machine` |
| 21 | `2m` | `cambio-porcentual` | Cambio porcentual constante | `cards, lines, list` | Q1, Q2 | `bars` / `curve` exponencial paso a paso |
| 22 | `2m` | `variable-aleatoria` | Variable aleatoria | `lines, table, cards, list` | Q1, Q2, Q3, Q4, REV (5/5) | `bars` con centro de equilibrio en `E[X]` |
| 23 | `3m` | `complejos-mult` | Multiplicar números complejos | `lines, cards, list` | Q1, Q2, Q3, Q4 (4/4) | `area` 2×2 (con `i²=−1`) + `plane` (rotación) |
| 24 | `4m` | `sueldo-impuestos` | Sueldo e impuestos | `cards, lines, list` | Q1, Q3, Q4 | `pie` / `bar` apilada (bruto vs. líquido e IVA) |

---

#### Ola 1C — «Quick Wins» Masivos: Descolisión Quirúrgica de Lecciones con Base Sólida (~45 lecciones)
*Lecciones que **ya tienen metáfora memorable y visuales animados ricos**, pero caen en **C** únicamente (o casi únicamente) por colisiones numéricas entre ejemplos/video y Q1–Q4/Repaso. Renovando los números de Q1–Q4/Repaso y ejemplos (sin rehacer videos) suben casi de inmediato a **A** o **B+**.*

- **5b–6b (12 quick wins):** `jerarquia-mult`, `base-valor-posicional`, `base-dividir`, `multiplos-divisores`, `fracciones-suma`, `angulos`, `graficos`, `base-redondeo`, `base-angulos-tipos`, `base-suma-resta`, `base-fracciones`, `fracciones-mixtos`.
- **7b–8b (16 quick wins — 10 suben directo a A):** `equations`, `both`, `enteros`, `funcion`, `circulos`, `pitagoras-3d`, `plano-cartesiano`, `area-trapecio`, `area-triangulos`, `raices`, más `signs`, `combinadas`, `porcentajes`, `pitagoras`, `probabilidad-experimental`, `angulos-poligonos`, `jerarquia-enteros`, `promedio`, `inecuaciones`.
- **1m (5 quick wins):** `galton` (5/6 rich), `reglas-probabilidad` (3/4 rich), `sectores-circulares` (4/6 rich), `notables` (3/9 rich), `crecimiento-exponencial` (2/6 rich).
- **2m–4m (10 quick wins):** `funciones-trigonometricas` (5/6 rich, 5/5 colisiones), `normal` (4/6 rich), `funcion-cuadratica` (4/6 rich), `composicion` (3/5 rich), `funcion-potencia` (3/6 rich), `integrales` (3/6 rich, solo Q2 en `concept`), `probabilidad-condicional` (2/5 rich), `valor-absoluto` (2/6 rich), `funcion-inversa` (2/5 rich + reordenar Q1–Q3), `credito` (2/6 rich).

#### Ola 1D — Remediación Estructural Restante (~50 lecciones C)
*Lecciones C heredadas con 1 solo beat visual rico, metáfora débil o receta seca, progresión Q1→Q4 invertida o vacíos conceptuales:*
- **6b:** `base-multiplicar`, `base-decimales`, `razones`, `decimales-mult`, `patrones`, `expresiones`, `area-superficie` (falta red 3D desplegable), `teselados` (5/5 colisiones + falta hueco 36°), `base-masa`, `base-perimetro`, `base-fracciones-equivalentes`, `problemas-ahorro`, `problemas-pintar`.
- **7b–8b:** `racionales` (agregar fracciones + coma chilena), `semejantes` (agregar 2 variables en Q3–Q4), `potencias` (usar `powerladder`), `fracciones-mult` (explicar por qué se invierte al dividir), `volumen` (agregar cilindro/prisma triangular), `combinatoria`, `frecuencias`, `proporcion-inversa`, `isometrias`, `construcciones`, `algebra-producto`, `cuartiles`, `probabilidad-teorica`, `racionales-mult` (video omite división), `graficos-enganosos`, `variacion-porcentual` (desduplicar de `porcentajes` 7b), `muestreo`.
- **1m:** `racionales-operatoria`, `homotecia`, `tales`, `semejanza`, `vectores`, `recta-ajuste`.
- **2m–4m:** `trigonometria` (explicar por qué la razón no depende del tamaño), `permutaciones`, `probabilidad-sociedad` (usar `grid100`), `complejos` (intuición de `i` como rotación 90°), `dispersion` (por qué se eleva al cuadrado), `modelos-exp-log`, `numero-e` (animar convergencia a 2,718), `circunferencia-angulos` (dibujar cuerdas), `interes-simple`, `interes-compuesto`, `binomial`, `limites` (dibujar agujero `0/0`), `derivadas` (deducir visualmente regla de potencia).

---

### Ola 2 — Mejoras de Nivel **B → A** (24 Lecciones)

*Estas 24 lecciones no tienen colisiones graves ni errores matemáticos bloqueantes, pero necesitan enriquecer beats visuales (16 de ellas tienen solo 1 beat rico), reforzar intuición o cerrar brechas entre `concept`/video y Q4:*

| # | Curso | ID | Título | Rich/Total | `IDEA_VISUAL` | Foco de mejora para subir a **A** |
|---:|:---:|---|---|:---:|:---:|---|
| 1 | `6b` | `base-area` | Área con cuadraditos | 1/5 | Sí | Animar corte de figura en L (B4) para salir de 4/5 beats de texto. |
| 2 | `6b` | `base-division-resto` | División con resto | 1/5 | No | Agregar visual de reparto en B2–B3 y sumar `D = d·c + r` a `concept`. |
| 3 | `6b` | `base-calendario` | Calendario y fechas | 1/4 | No | Mostrar línea de tiempo en B2 (resta de fechas) y agregar `IDEA_VISUAL`. |
| 4 | `6b` | `base-diagrama-puntos` | Diagrama de puntos y juegos al azar | 1/4 | No | Reemplazar `bars` sólidas en B1 por puntos apilados reales (dotplot) + cubrir «mayores que k» visualmente. |
| 5 | `6b` | `base-numeros-grandes` | Números grandes | 1/4 | No | Corregir typo `"las millones"` en Q1, añadir 2º beat visual y completar regla en `concept`. |
| 6 | `6b` | `base-decimales-comparar` | Comparar y ordenar decimales | 1/4 | No | Usar `grid100` (0,40 vs 0,38) para ver por qué 0,4 > 0,38; reordenar Q1–Q2. |
| 7 | `6b` | `base-cuadriculas` | Moverse en una cuadrícula | 2/5 | No | Cambiar `vector` diagonal en B2 por recorrido `walk` en L (sin diagonales) y corregir `"1 casillas"` en Q2. |
| 8 | `6b` | `base-patrones` | Patrones numéricos | 1/4 | No | Agregar visual de saltos en B2 y explicitar los `n−1` saltos en `concept`. |
| 9 | `6b` | `triangulos-clasificar` | Clasificar triángulos | 1/5 | No | Mostrar visual de lados iguales/desiguales y animación de «palitos que no cierran» (desigualdad triangular). |
| 10 | `6b` | `base-numeros-mil` | Números hasta el 1.000 | 1/4 | No | Animar salto `999 → 1.000` en cuentakilómetros y completar centenas/miles en `concept`. |
| 11 | `8b` | `diagrama-cajon` | Diagrama de cajón | 2/5 | No | Crear primitivo real de boxplot con línea de mediana interior; agregar regla `1,5·RIC` en `concept`. |
| 12 | `1m` | `euclides` | Teorema de Euclides | 4/6 | No | Corregir vértice superior obtuso (~103°) en `Proofs.jsx` a 90° exacto con marca de ángulo recto; variar `p=3, q=12` en `examples`. |
| 13 | `1m` | `factorizacion` | Factorización | 2/5 | No | Cubrir trinomio cuadrado perfecto en video (para Q4/Rev) y elevar dificultad de Q4. |
| 14 | `1m` | `recta-pendiente` | Pendiente y ecuación de la recta | 1/5 | No | Dibujar escalón `Δx/Δy` en B1, sustituir `cards` en B3 por `plane`, y enseñar intersección de rectas (Q4/Rev) + `mistakes` en Q4. |
| 15 | `1m` | `nubes-comparar` | Comparar poblaciones con nubes | 2/5 | No | Mejorar Q3–Q4/Rev en app (hoy caen a promedios 1D sin nube) y añadir `mistakes` en Q1/Q3. |
| 16 | `1m` | `sistemas-metodos` | Sistemas: métodos y soluciones | 2/5 | No | Agregar método de igualación en video (lo pide Q2), dibujar caso de ∞ soluciones y añadir `mistakes` en Q3. |
| 17 | `1m` | `rectas-ax-by` | La ecuación `ax + by = c` | 1/6 | No | Dibujar haz de paralelas en `plane` (B5), enriquecer B2–B4 y añadir `mistakes` en Q3. |
| 18 | `1m` | `potencias-racionales` | Potencias de base racional | 2/5 | No | Narrar por qué `1 ÷ (2/3) = 3/2` en B2, corregir errata `"= 3/2 = 3/2."` en Q4 y variar base en Review `((2/3)²)⁻¹`. |
| 19 | `2m` | `ecuacion-formula` | Fórmula general y discriminante | 1/5 | No | Graficar los 3 casos (`Δ > 0`, `Δ = 0`, `Δ < 0`) en `parabola` (hoy solo 1/5 rich) y usar `a ≠ 1, b ≠ 0` en Q4/Rev. |
| 20 | `2m` | `parabola-canonica` | Forma canónica de la parábola | 2/5 | No | Explicar intuitivamente por qué `(x − h)²` desplaza hacia `+h`, unificar notación `(h, k)` app/video y reordenar Q2–Q3. |
| 21 | `2m` | `angulos-razones` | Ángulos a partir de razones | 4/5 | No | Mostrar origen geométrico de 30°/45°/60° (triángulo equilátero partido y cuadrado), incluir `sen⁻¹` en app y alinear Q4. |
| 22 | `2m` | `cambio-recursivo` | Cambio porcentual paso a paso | 1/5 | No | Animar en `bars` el decrecimiento y la trampa `+10 % / −10 % ≠ 0 %` (hoy 4/5 texto). |
| 23 | `3m` | `complejos-division` | Dividir números complejos | 1/5 | No | Añadir visualización geométrica en `plane` para dividir por `i` (rotación −90°) y enriquecer B3–B4. |
| 24 | `3m` | `circunferencia-secantes` | Secantes, tangentes y ángulos | 1/5 | No | Crear visual real de secantes/tangentes desde punto exterior (B1 hoy solo repite ángulo inscrito; B2–B5 puro texto). |

---

### Ola 3 — Mejoras Transversales de Plataforma (Prevención Estructural)

1. **Blindaje anti-colisión en `public/generators.js` y `test/`:**
   - Extender `freshQuestions()` (o agregar un test en `test/content.test.js`) para verificar colisiones también contra `video/lessons/<id>.mjs`, `public/lesson-notes.js` (`IDEA_EXTRAS`) y `public/idea-visuals.js`, y corregir el umbral `|n| < 10` en `solvedIn()` para preguntas con decimales o resultados característicos.
2. **Parches en componentes Remotion (`video/src/visuals/`):**
   - `Concepts.jsx`: corregir orden de `ops` en `FunctionMachine` cuando `reverse: true`; agregar soporte de saltos variables y orden ascendente natural (Piso 0 abajo → Piso 5 arriba) en `PowerLadder`; fusionar nodos compartidos de nivel 1 en `ProbSpace` (`tree`).
   - `Math.jsx` / `Geo.jsx` / `Proofs.jsx`: ticks fraccionarios en `NumberLine`, `kind: "parallel"` en `Angles`, ángulo recto real de 90° en `GeometryProof (euclides)`, y nuevos primitivos reutilizables (`boxplot`, `dotplot`, `stemleaf`, secantes/tangentes).
3. **Cerrar brecha de `IDEA_VISUALS` y `mistakes`:**
   - Priorizar `public/idea-visuals.js` en 1°–4° Medio (hoy solo 8/81 lecciones; 0/24 en 3° y 4° Medio).
   - Agregar `mistakes` diagnósticos por pregunta en las **16 lecciones con 0/5**: `base-posibilidad`, `equations`, `enteros`, `semejantes`, `proporciones`, `porcentajes`, `circulos`, `probabilidad-experimental`, `signs`, `both`, `racionales`, `combinadas`, `funcion`, `pitagoras`, `problemas`, `notables`.
4. **Unificación de metáforas app ↔ video:**
   - Propagar al campo `concept` las metáforas ya logradas en los videos (y añadir el campo opcional `metaphor` al esquema `.mjs` para trazabilidad automática).

---

## 5. Tabla Consolidada Completa — 180 Lecciones de Matemática

> **Columnas:** `Rich` = beats con primitivo visual gráfico sobre total de beats del video · `Texto` = video 100 % solo-texto · `IV` = tiene diagrama en `public/idea-visuals.js` · `Err` = ítems (de 5: Q1–Q4 + Rev) con `mistakes` diagnósticos en catálogo.

| # | Curso | ID | Título | Nota | Rich | Texto | IV | Err | Colisiones verificadas | Diagnóstico y acción clave |
|---:|:---:|---|---|:---:|:---:|:---:|:---:|:---:|---|---|
| 1 | `5b` | `jerarquia-mult` | Primero multiplicar y dividir | **C** | 3/11 | No | Sí | 5/5 | **Q1, Q2, Q3, REV** (ex + B1–B4, B7–B9) | Excelente metáfora de bolsas cerradas, pero spoilea 4/5 ejercicios verbatim; B7–B10 son solo texto. |
| 2 | `6b` | `jerarquia-parentesis` | Los paréntesis mandan | **C** | 0/10 | **Sí** | No | 5/5 | **Q1, Q2, Q4** (ex + B2–B5, B7) | Video 100% solo-texto + 3 colisiones exactas; metáfora de cajas/muñecas rusas nunca animada. |
| 3 | `6b` | `base-valor-posicional` | Cada cifra vale según su lugar | **C** | 2/7 | No | Sí | 5/5 | **Q1, Q3** (concept/ex + B2–B3, B6) | Buena metáfora de monedas y canje, pero Q1 (`482`) y Q3 (`46·10`) están resueltos verbatim; B3 sin visual. |
| 4 | `6b` | `base-suma-resta` | Sumar y restar con canje | **C** | 1/10 | No | Sí | 5/5 | **Q1, Q3** (ex + B2–B8, B10) | Q1 (`47+38`) y Q3 (`52−27`) resueltos verbatim; la resta con canje carece de animación `tokens`. |
| 5 | `6b` | `base-multiplicar` | Multiplicar con atajos | **C** | 1/8 | No | Sí | 5/5 | **Q1, Q2, Q3, Q4** (ex + B3–B6) | 100% de Q1–Q4 spoileados en video; 7/8 beats solo texto sin prueba visual del porqué de los atajos. |
| 6 | `6b` | `base-dividir` | Dividir es repartir | **C** | 3/7 | No | Sí | 5/5 | **Q3, Q4** (B5–B6) | Buenos `tokens` de reparto y resto en B1–B4, pero B5–B6 resuelven Q4 (`84÷4`) y Q3 (`30÷4`) verbatim. |
| 7 | `6b` | `base-fracciones` | Fracciones: partes iguales | **C** | 5/8 | No | Sí | 5/5 | **Q2, Q3, Q4** (ex + B4–B8) | 3/4 ejercicios spoileados (`1/4 de 20`, `3/4 de 20`, `1/2=4/8`); narra "pizza" mostrando `bar`. |
| 8 | `6b` | `base-decimales` | Decimales con medidas | **C** | 1/8 | No | Sí | 5/5 | **Q1, Q2, Q3, Q4** (concept/ex + B2–B6) | 100% de Q1–Q4 spoileados verbatim; solo 1 beat visual rico (`bar` en B2) de 8 beats. |
| 9 | `6b` | `multiplos-divisores` | Múltiplos, divisores y primos | **C** | 3/7 | No | No | 5/5 | **Q2, Q4** (concept + B4, B6) | Gran intuición visual (saltos + filas rectangulares), pero spoilea Q2 (`divisores de 12`) y Q4 (`buses 4 y 6`). |
| 10 | `6b` | `fracciones-suma` | Sumar y restar fracciones | **C** | 5/8 | No | Sí | 4/5 | **Q1, Q3** (concept/ex + B1–B6) | Buena intuición anti-error ("los trozos no se achican"), pero spoilea Q1 (`1/5+2/5`) y Q3 (`1/2+1/4`). |
| 11 | `6b` | `razones` | Razones | **C** | 3/7 | No | Sí | 5/5 | **Q1, Q2** (ex + B2, B5) | Spoilea Q1 (`2:3 con 4`) y Q2 (`receta 3:1 con 12`); falta intuición sensorial de por qué sumar rompe la proporción. |
| 12 | `6b` | `fracciones-mixtos` | Fracciones impropias y números mixtos | **C** | 2/6 | No | Sí | 5/5 | **Q1, Q2, Q3** (concept/ex + B1–B5) | Spoilea Q1, Q2 (`7/4 = 1 3/4`) y Q3 (`2 1/3 = 7/3`); dice "pizza" usando `bar`. |
| 13 | `6b` | `decimales-mult` | Multiplicar y dividir decimales | **C** | 1/7 | No | No | 5/5 | **Q1, Q2, Q3, Q4** (concept/ex + B1–B6) | 100% de Q1–Q4 spoileados + receta seca ("quita y pon la coma") sin explicar por qué; 6/7 beats solo texto. |
| 14 | `6b` | `patrones` | Patrones y tablas | **C** | 2/7 | No | No | 5/5 | **Q1** exacto (concept + B1–B2), **Q4** casi exacto (ex + B3–B5) | Spoilea Q1 (`3,7,11,15→19`) y da la tabla y fórmula exacta de Q4 (`2·mesas+2`); `tokens` no dibuja las mesas unidas. |
| 15 | `6b` | `expresiones` | Expresiones con letras | **C** | 2/7 | No | No | 5/5 | **Q1, Q3, REV** (concept/ex + B2–B3, B5–B6) | 3/5 ejercicios spoileados (`3n+2 con n=4`, `n+7=15`, `2n+1 con n=5`); faltó `machine` para evaluar expresiones. |
| 16 | `6b` | `angulos` | Ángulos | **C** | 6/7 | No | Sí | 5/5 | **Q1, Q2, Q3** (ex + B1–B5) | Visuales `angles` muy sólidos en B1–B6, pero spoilea Q1 (`40°`), Q2 (`110°+70°`) y Q3 (`50°, 60°→70°`). |
| 17 | `6b` | `area-superficie` | Área de la superficie de cajas | **C** | 1/7 | No | No | 5/5 | **Q1, Q2** (ex + B2–B5) | Spoilea Q1 (`cubo 3→54`) y Q2 (`caja 4×3×2→52`); nunca despliega una caja 3D (solo muestra 1 cuadrado 2D). |
| 18 | `6b` | `graficos` | Leer gráficos | **C** | 6/7 | No | No | 5/5 | **Q1, Q3, Q4** (ex + B1–B5) | Visuales `bars`/`pie` muy claros, pero spoilea Q1 (`40 mascotas→20`), Q3 (`12 vs 9→3`) y Q4 (`8,15,6,11→15`). |
| 19 | `6b` | `tallo-hojas` | Diagrama de tallo y hojas | **C** | 0/6 | **Sí** | No | 5/5 | **Q1, Q3** (concept/ex + B1, B3–B4) | Video 100% solo-texto + spoilea Q1 (`2\|3 5 8→28`) y Q3 (`3\|1 4 6→31`); no explica por qué sirve frente a una lista. |
| 20 | `6b` | `teselados` | Teselados | **C** | 2/6 | No | No | 5/5 | **Q1, Q2, Q3, Q4, REV** (concept/ex + B2–B4) | 5/5 ejercicios spoileados verbatim; `poly` dibuja 1 pentágono aislado sin mostrar el hueco real de 36° al juntar 3. |
| 21 | `6b` | `base-mult-dos-cifras` | Multiplicar por dos cifras | **C** | 0/7 | **Sí** | No | 5/5 | **Q1, Q2** (concept/ex + B1–B6) | Video 100% solo-texto + spoilea Q1 (`23·14`) y Q2 (`15·12`); habla de partir un rectángulo pero nunca lo dibuja. |
| 22 | `6b` | `base-division-larga` | División larga paso a paso | **C** | 0/7 | **Sí** | No | 5/5 | **Q1, Q2, Q3** (concept/ex + B1–B6) | Video más seco (`lines`+`list`) + 3/4 colisiones (`852÷4`, `936÷3`, `525÷5`); billetes nunca dibujados con `tokens`. |
| 23 | `6b` | `base-redondeo` | Redondear y estimar | **C** | 3/6 | No | Sí | 5/5 | **Q1, Q2, Q3, Q4** (concept/ex + B1–B5) | 100% de Q1–Q4 spoileados (`47→50`, `43→40`, `362→400`, `198+304→500`); buen `numberline` en B1–B3. |
| 24 | `6b` | `base-longitud` | Medidas de longitud | **C** | 0/6 | **Sí** | Sí | 5/5 | **Q1, Q3** (ex + B3–B4) | Video 100% solo-texto + spoilea Q1 (`3 km→3000 m`) y Q3 (`250 cm→2,5 m`) + receta seca sin anclas físicas. |
| 25 | `6b` | `base-tiempo` | Medidas de tiempo | **C** | 0/6 | **Sí** | Sí | 5/5 | **Q1, Q2, Q3** (ex + B2–B5) | Video solo-texto (`lines`+`list`) + 3/4 colisiones (`2 h`, `9:40–10:15`, `3 tarde`) + sin reloj ni línea de tiempo. |
| 26 | `6b` | `base-masa` | Medidas de masa | **C** | 1/6 | No | No | 5/5 | **Q1, Q2, Q4** (concept/ex + B2–B4) | 3/4 colisiones (`2 kg`, `medio kilo`, `3 kg − 400 g`); solo 1 beat visual (`bar` en B3). |
| 27 | `6b` | `base-perimetro` | Perímetro | **C** | 1/6 | No | Sí | 5/5 | **Q1, Q2** (ex + B1–B4) | Spoilea Q1 (`5×3→16`) y Q2 (`cuadrado 6→24`); solo 1 beat visual (`shape` estático en B1). |
| 28 | `6b` | `base-fracciones-equivalentes` | Fracciones equivalentes | **C** | 3/7 | No | Sí | 5/5 | **Q1, Q2, Q3, Q4** (concept/ex + B3–B5) | 100% de Q1–Q4 spoileados (`1/2=3/6`, `2/3=8/12`, `6/8=3/4`, `10/15=2/3`); simplificar carece de visual. |
| 29 | `6b` | `problemas-compras` | Problemas: compras y vuelto | **C** | 0/7 | **Sí** | No | 5/5 | **Q1, Q2, Q3** (ex + B1–B6) | Video 100% solo-texto + 3/4 colisiones (panes+leche, vuelto $5000, oferta jugos) + receta de 4 pasos sin metáfora. |
| 30 | `6b` | `problemas-ahorro` | Problemas: metas de ahorro | **C** | 1/6 | No | No | 5/5 | **Q1, Q2, Q3** (ex + B1–B5) | 3/4 colisiones (`30000−6000`, `24000÷4000`, `10000÷3000`); buen gráfico `bars` en B4 pero muy procedimental. |
| 31 | `6b` | `problemas-pintar` | Problemas: pintar y embaldosar | **C** | 1/7 | No | No | 5/5 | **Q1, Q2, Q3** (ex + B1–B5) | 3/4 colisiones (`4×3=12`, `12÷5→3`, `5×4÷2=10`); B2 sin visual y B3–B7 solo texto. |
| 32 | `6b` | `base-area` | Área con cuadraditos | **B** | 1/5 | No | Sí | 5/5 | Ninguna | Buena metáfora ("El Piso de Baldosas") y 0 colisiones, pero 4/5 beats son texto; falta dibujo del corte en L (B4). |
| 33 | `6b` | `base-cuerpos` | Cuerpos geométricos | **C** | 2/5 | No | No | 5/5 | **Q4** (B3 `eq`: `5 caras · 9 aristas · 6 vértices`) | Colisión B3→Q4 + error gramatical repetido `"¿Cuántas vértices?"` en Q1–Q3 + `concept` omite fórmula de Euler. |
| 34 | `6b` | `base-simetria` | Simetría y reflejos | **C** | 2/5 | No | Sí | 5/5 | **Q1** (B3 responde `isósceles: 1`) | Fallo matemático en `mistakes` de Q1 ("diagonales" de un triángulo, que no tiene) + colisión Q1 + typo `"1 pasos"`. |
| 35 | `6b` | `base-angulos-tipos` | Ángulos y giros | **C** | 3/5 | No | Sí | 5/5 | **Q4** (B3 dice `"a las seis en punto... 180°"`) | Gran metáfora y visuales, pero B3 regala Q4 (`6:00 → 180°`) y `concept` omite la regla de 30° por hora. |
| 36 | `6b` | `base-graficos-barras` | Pictogramas y gráficos de barras | **C** | 2/4 | No | No | 5/5 | Ninguna | **Contradicción matemática en B3:** `eq` muestra `Total = 100` (50+30+20) mientras el audio `say` dice `"ochenta"` (80). |
| 37 | `6b` | `base-division-resto` | División con resto | **B** | 1/5 | No | No | 5/5 | Ninguna | Buena metáfora ("Las Láminas que Sobran") y 0 colisiones; solo 1 beat visual (B1) y `concept` omite `D = d·c + r`. |
| 38 | `6b` | `base-fracciones-recta` | Fracciones en la recta numérica | **C** | 1/4 | No | Sí | 5/5 | Ninguna | **Bug visual en B1:** `numberline` muestra enteros `0..4` con marcador en `3` mientras narra `3/4` entre 0 y 1; B2–B3 texto. |
| 39 | `6b` | `base-ecuaciones-cajitas` | El número escondido | **A** | 2/4 | No | No | 5/5 | Ninguna | Metáfora memorable ("La Caja con Tapa") + `balance` animado con `reveal`, 0 colisiones, progresión `+ − × ÷` limpia. |
| 40 | `6b` | `base-calendario` | Calendarios y líneas de tiempo | **B** | 1/4 | No | No | 5/5 | Ninguna | Buena metáfora ("La Cinta del Tiempo") y 0 colisiones; solo 1 beat visual (B1), B2 resta de fechas solo en `lines`. |
| 41 | `6b` | `base-redes-vistas` | Redes y vistas de cuerpos | **A** | 2/5 | No | No | 5/5 | Ninguna | Excelente metáfora ("Caja desarmada + Las Tres Cámaras"), dos `geoproof` 3D ricos (B1 y B3), 0 colisiones, matemática exacta. |
| 42 | `6b` | `base-diagrama-puntos` | Diagrama de puntos y juegos al azar | **B** | 1/4 | No | No | 5/5 | Ninguna | Buena metáfora ("La Lluvia de Puntos") y 0 colisiones; B1 dibuja `bars` sólidas (no puntos apilados) y omite la cara `6`. |
| 43 | `6b` | `base-numeros-grandes` | Números grandes | **B** | 1/4 | No | Sí | 5/5 | Ninguna | Buena metáfora ("Los Puntos de a Tres") y 0 colisiones; solo 1 beat visual, typo `"las millones"` (Q1) y `concept` incompleto. |
| 44 | `6b` | `base-decimales-comparar` | Comparar decimales | **B** | 1/4 | No | No | 5/5 | Ninguna | Gran metáfora ("El Desempate con Ceros") y 0 colisiones; solo 1 beat visual (`grid100` sería superior) y Q1 más difícil que Q2. |
| 45 | `6b` | `base-paralelas` | Paralelas y perpendiculares | **A** | 2/4 | No | Sí | 5/5 | Ninguna | Clara metáfora ("Las Vías y la Esquina"), visuales ricos en B1 y B2, 0 colisiones, progresión hasta aristas de prisma 3D. |
| 46 | `6b` | `base-posibilidad` | Seguro, posible o imposible | **C** | 3/4 | No | No | **0/5** | Ninguna | **Contradicción audio/pantalla en B2:** `say` dice `"7 verdes y 2 naranjas"`, pero `probspace` dibuja `"5 verdes y 1 naranja"`; typo Q4 `"1 parte rojas"`. |
| 47 | `6b` | `base-volumen-cubitos` | Volumen con cubitos | **A** | 2/5 | No | Sí | 5/5 | Ninguna | Metáfora memorable ("Los Cubitos Apilados"), dos `geoproof` 3D (1 piso → 3 pisos), 0 colisiones, progresión limpia. |
| 48 | `6b` | `base-cuadriculas` | Moverse en una cuadrícula | **B** | 2/5 | No | No | 5/5 | Ninguna | Gran metáfora ("La Batalla Naval") y 0 colisiones, pero B2 usa `vector` diagonal contradiciendo "sin diagonales" + typo `"1 casillas"` (Q2). |
| 49 | `6b` | `base-cero-uno` | El 0 y el 1 en las operaciones | **A** | 2/5 | No | No | 5/5 | Ninguna | Memorable ("El Espejo del 1 y el Hoyo del 0") + `machine` en B1–B2 + explica por qué no existe `÷ 0`, 0 colisiones. |
| 50 | `6b` | `base-patrones` | Patrones numéricos | **B** | 1/4 | No | No | 5/5 | Ninguna | Buena metáfora ("El Detective de Saltos") y 0 colisiones; solo 1 beat visual (B1) y `concept` omite los `n−1` saltos de Q4/REV. |
| 51 | `6b` | `triangulos-clasificar` | Clasificar triángulos | **B** | 1/5 | No | No | 2/5 | Ninguna | Memorable ("Nombre y Apellido") y 0 colisiones; solo 1 beat visual (B2), sin visual de lados ni palitos que no cierran en B3. |
| 52 | `6b` | `angulos-paralelas` | Ángulos entre paralelas | **C** | 2/5 | No | No | 5/5 | Ninguna | **Bug visual crítico en B1:** narra 2 paralelas + 8 ángulos + patrones F/Z, pero `angles` (`kind:"cross"`) solo dibuja 1 cruce de 4 ángulos sin paralelas. |
| 53 | `6b` | `base-numeros-mil` | Números hasta 10.000 | **B** | 1/4 | No | No | 4/5 | Ninguna | Buena metáfora ("El Cuentakilómetros") y 0 colisiones; 1 solo beat visual estático (no anima `999→1000`) y `concept` omite "centenas completas". |
| 54 | `6b` | `base-rectangulos-disenar` | Diseñar rectángulos | **A** | 2/5 | No | No | 5/5 | Ninguna | Sobresaliente ("Mismo Cerco, Distinto Jardín"): compara visualmente 7×1 vs 4×4 con cuadrícula, 0 colisiones, excelente progresión. |
| 55 | `7b` | `equations` | Encuentra el valor de x | **C** | 11/18 | No | No | **0/5** | **1:** Video B8/B13–16 = Q3 (`2x+3=15 → 6`). | Lección insignia; 1 sola colisión la baja a C. Sin `mistakes` propios (usa detector lineal genérico). |
| 56 | `7b` | `enteros` | Suma y resta de enteros en Z | **C** | 7/11 | No | Sí | **0/5** | **1:** Video B7–9 = Q4 (`−6−(−14)=8`). | Excelente visual e `idea-visuals.js`; solo falta cambiar ejemplo en B7–9 y agregar `mistakes`. |
| 57 | `7b` | `semejantes` | Reducción de términos semejantes | **C** | 5/10 | No | No | **0/5** | **2:** Concept/B1–3 = Q1 (`3x+8x=11x`); B7 = Q3 (`5x+7x−4x=8x`). | Q1–Q4 solo tienen una variable (`x`): nunca evalúan distinguir `x` de `y` o constantes. Sin `mistakes`. |
| 58 | `7b` | `proporciones` | Proporcionalidad directa y regla de tres | **C** | 0/10 | **Sí** | No | **0/5** | **2:** Video B7 = Q1 (`x/4=6 → 24`); B8 = Q2 (`3x=45 → 15`). | Video solo texto; Q2–Q4/Rev son todas `ax=b` (**cero regla de tres**); Q3 «2 kg pan = $36» irreal. |
| 59 | `7b` | `porcentajes` | Porcentajes en la vida diaria | **C** | 6/11 | No | Sí | **0/5** | **3:** B5 = Q1 (`10 % de 250 = 25`); B6–8 = Q3 (`$20.000, 15% = 17.000`); B9 = Q4 (`40→50 = 25%`). | 3/4 preguntas quemadas en el video; Q2 más fácil que Q1. Faltan `mistakes` específicos. |
| 60 | `7b` | `circulos` | Radio, perímetro y área | **C** | 5/7 | No | Sí | **0/5** | **3:** B3 = Q3 (`r=5 → P=31,4`); Ex1 = Q4 (`r=3 → A=28,26`); B5 = Rev (`r=5 → A=78,5`). | Video rediseñado de altísima calidad; solo falta cambiar radios de Q3/Q4/Rev y unificar metáfora con app. |
| 61 | `7b` | `probabilidad-experimental` | Probabilidad y frecuencias | **C** | 4/9 | No | No | **0/5** | **2:** B8 = Q2 (`80 giros, 20 azul = 25%`); B7 = Q3 (`60 dado, 12 seis = 0,2`). | Visual `freq` muy claro; 2 colisiones literales (omitidas en Excel previo). Sin `mistakes`. |
| 62 | `7b` | `jerarquia-enteros` | Jerarquía con números enteros | **C** | 4/10 | No | No | 5/5 | **4/4:** Ex1/B2–3 = Q1; B5–6 = Q2; B7 = Q3; B8 = Q4. | **100 % de las preguntas Q1–Q4 resueltas literalmente en el video.** Buenos `mistakes`. |
| 63 | `7b` | `fracciones-mult` | Multiplicar y dividir fracciones | **C** | 3/8 | No | No | 5/5 | **3:** Concept/B1–3 = Q1 (`1/2·1/3=1/6`); Ex1/B4 = Q2 (`2/3·3/4=1/2`); Concept/Ex1/B5–6 = Q3 (`3÷1/2=6`). | 3/4 preguntas quemadas; B7 da regla «dar vuelta» sin explicar por qué funciona. |
| 64 | `7b` | `promedio` | Promedio, mediana y moda | **C** | 2/7 | No | Sí | 5/5 | **4/4:** B2–3 = Q1 (`4,6,8→6`); B4 = Q2 (`7,2,9,4,5→5`); B5 = Q3 (`3,5,3,6,3,5→3`); B6 = Q4 (`5,6,4,5→5`). | **100 % de Q1–Q4 resueltas literalmente en el video** (el Excel previo la marcó «OK»). |
| 65 | `7b` | `area-triangulos` | Área de triángulos y paralelogramos | **C** | 4/8 | No | Sí | 5/5 | **3:** Concept/B1–2 = Q1 (`5×3=15`); Ex1/B3–4 = Q2 (`6×4÷2=12`); B5–6 = Q3 (`7×3=21`). | Muy buen visual e `idea-visuals.js`, pero 3/4 preguntas están quemadas literalmente. |
| 66 | `7b` | `potencias-10` | Potencias de 10 | **C** | 0/6 | **Sí** | No | 5/5 | **4/4:** Concept/B1 = Q1 (`10³`); Concept/B4 = Q2 (`4·10³`); Ex1/B5 = Q3 (`10⁶`) y Q4 (`3·10⁶`). | Video solo texto + 4/4 preguntas quemadas + metáfora superficial sin zoom de escala. |
| 67 | `7b` | `inecuaciones` | Inecuaciones | **C** | 2/7 | No | No | 5/5 | **2:** Concept/Ex1/B2–4 = Q1 (`x+3>7→5`); B6 = Q4 (`500x≤3000→6`). B5 adelanta Q3 (`x≥8`). | Buena recta en B3–4; 2 colisiones literales + pista directa a Q3 en B5. |
| 68 | `7b` | `angulos-poligonos` | Ángulos de los polígonos | **C** | 3/7 | No | No | 5/5 | **3:** Ex1/B1–3 = Q1 (`pentágono 540°`); B4 = Q2 (`hexágono 720°`); B5 = Q3 (`hex. reg. 120°`). | Gran visual `poly`, pero 3/4 preguntas quemadas (el Excel previo la marcó «OK»). |
| 69 | `7b` | `area-trapecio` | Área del trapecio | **C** | 2/7 | No | Sí | 5/5 | **1:** Ex1/B1–5 = Q1 (`8, 4, h=3 → 18`). | Gran deducción visual; 1 colisión en Q1 y Q1–Q4/Rev repiten exactamente la misma fórmula directa. |
| 70 | `7b` | `plano-cartesiano` | El plano cartesiano | **C** | 5/6 | No | Sí | 4/5 | **1:** Video B4–5 = Q2 (`(3,2)+(4,1)=(7,3)`). | Muy limpio y visual; solo 1 colisión en B4–5 (omitida en el Excel previo). |
| 71 | `7b` | `frecuencias` | Tablas de frecuencia | **C** | 3/6 | No | No | 5/5 | **2:** Ex1 = Q1 (`5/20=0,25`) y Q2 (`5/20=25 %`). (Video sin colisiones.) | Ex1 quema Q1 y Q2 (omitido en Excel previo); Q3 (`4+7+9=20`) es más fácil que Q1–Q2. |
| 72 | `7b` | `probabilidad-teorica` | Probabilidad teórica | **C** | 1/7 | No | Sí | 5/5 | **3:** B2 = Q1 (`dado 4→1/6`); Concept/B3 = Q2 (`par→1/2`); Ex1/B4–6 = Q3 (`3R,2A→3/5`). | 3/4 preguntas quemadas + **Q4 invertida** (`moneda: cara = 1/2`, más fácil que Q1–Q3). |
| 73 | `7b` | `muestreo` | Muestras | **C** | 1/6 | No | No | 5/5 | **1:** Ex1/B2–4 = Q1 (`10/50 en 600 → 120`). | 1 colisión en Q1; progresión invertida (Q2 y Q4 son más fáciles que Q1 y Q3). |
| 74 | `7b` | `proporcion-inversa` | Proporción inversa | **C** | 2/6 | No | Sí | 5/5 | **2:** Concept/B1–3/B5 = Q1 (`2p,6d→4p,3d`); Ex1 = Q2 (`3a,4t→6a,2t`). | 2 colisiones literales (el Excel previo la marcó «OK»). Visual podría mostrar barra de trabajo fijo. |
| 75 | `7b` | `construcciones` | Elementos del triángulo | **C** | 3/6 | No | No | 5/5 | **3:** Ex1/B2 = Q1 (`10 cm→5`); Ex1/B3 = Q2 (`80°→40°`); B5 = Q4 (`9 cm→6`). | **Visuales engañosos:** B3 dibuja 40°/140° en recta (no bisectriz de 80°); B4 triángulo vacío sin transversales. |
| 76 | `7b` | `problemas-recetas` | Problemas: recetas | **C** | 0/6 | **Sí** | No | 5/5 | **1:** Ex1/B1–3 = Q1 (`4→8 personas, 2→4 huevos`). | Video solo texto + colisión Q1 + Q4 (`750 ÷ 5`) más fácil que Q3 (`1/2 · 3`). |
| 77 | `7b` | `problemas-cuentas` | Problemas: cuentas de la casa | **C** | 0/6 | **Sí** | No | 5/5 | **3:** Ex1/B1–2 = Q1 (`10% de 24.000`); Ex1/B4 = Q2 (`26.400÷4`); B5 = Q3 (`20.000 + 5%`). | Video solo texto + 3/4 preguntas quemadas + sin imagen mental + Q4 (`12·800`) más fácil que Q3. |
| 78 | `7b` | `problemas-viajes` | Problemas: viajes y horarios | **C** | 0/6 | **Sí** | No | 5/5 | **3:** Ex1/B1–2 = Q1 (`80·3=240`); B3 = Q2 (`300÷100=3`); Ex1/B4–5 = Q3 (`14:30+2h45=17:15`). | Video solo texto + 3/4 preguntas quemadas + Q4 (`45÷15`) repite Q2 y es más fácil que Q3. |
| 79 | `8b` | `signs` | Haz las paces con los signos | **C** | 3/14 | No | No | **0/5** | **2:** Video B6 = Q1 (`(−3)(−4)=12`); Video B9–12 = Q4 (`−2(x−3)=10 → −2`); Ex1 adelanta Q4. | Cartero solo se muestra en `cards`/`lines` (sin visual de distribución). 2 colisiones literales. |
| 80 | `8b` | `both` | Conecta las dos partes | **C** | 7/12 | No | No | **0/5** | **1:** Video B10 = Q3 (`4x+2=2x+18 → 8`). | Excelente animación en `balance`; solo 1 colisión en B10 (no detectada en el Excel previo). |
| 81 | `8b` | `racionales` | Ecuaciones con racionales y decimales | **C** | 3/11 | No | No | **0/5** | **1:** Video B6–8 = Q2 (`0,2x−1=3 → 20`). Ex1 muy próximo a Q1. | Q1–Q4/Rev usan punto decimal (`0.5x`) en vez de coma; **0 preguntas con fracciones** pese al título. |
| 82 | `8b` | `combinadas` | Distribución y reducción combinada | **C** | 3/13 | No | No | **0/5** | **1:** Video B2–5 = Q1 (`2(x+4)=18 → 5`). | B2 muestra bolsas ya desempacadas en `balance`; B7–12 es solo `lines`. Buena progresión Q1→Q4. |
| 83 | `8b` | `potencias` | Potencias y propiedades de exponentes | **C** | 3/9 | No | No | 1/5 | **3:** Ex1/B5 = Q1 (`2³·2²=32`); Ex1/B7 = Q2 (`3⁴÷3²=9`); B8 = Q4 (`(2²)³=64`). | 3/4 preguntas quemadas; B5–B8 solo `lines` (podría usar `powerladder`). Faltan `mistakes` en Q1–Q3. |
| 84 | `8b` | `funcion` | Función afín y pendiente | **C** | 3/9 | No | Sí | **0/5** | **1:** Video B8 = Q4 (`f(3)` con `−2x+15 = 9`). | Muy buena visual e `idea-visuals.js`; Q1–Q4 solo evalúan `f(k)` (ninguna modela `m`/`n`). Sin `mistakes`. |
| 85 | `8b` | `pitagoras` | Distancias con Pitágoras | **C** | 6/12 | No | Sí | **0/5** | **2:** B7–8/B11 = Q1 (`6, 8 → 10`); B9–10 = Q3 (`escalera 5, 4 → 3`). | App `concept` omite la metáfora de baldosas del video; 2 colisiones en video; sin `mistakes`. |
| 86 | `8b` | `jerarquia-potencias` | Las potencias en la fila | **C** | 0/9 | **Sí** | No | 5/5 | **3:** Ex1/B3/B8 = Q1 (`2+3²=11`); B6 = Q2 (`4·2³=32`); B7 = Q4 (`3·2²−(6−1)=7`). | Video solo texto + 3/4 preguntas quemadas. Buenos `mistakes` en app. |
| 87 | `8b` | `raices` | Raíces cuadradas | **C** | 2/7 | No | Sí | 5/5 | **3:** Concept/B2–3 = Q1 (`√49=7`); Concept/B5–6 = Q3 (`√50→7`); Ex1 = Q4 (`√64=8`). | Excelente metáfora y visual, pero 3/4 preguntas quemadas (omitido en el Excel previo). |
| 88 | `8b` | `volumen` | Volumen de prismas y cilindros | **C** | 2/7 | No | Sí | 5/5 | **3:** Ex1/B2–4 = Q1 (`4·3·2=24`); B5 = Q3 (`triáng. 4·3÷2·10=60`); B6 = Q4 (`cil. r=2,h=5→62,8`). | 3/4 preguntas quemadas; prisma triangular y cilindro solo en `lines` (falta visual 3D/molde). |
| 89 | `8b` | `combinatoria` | Contar todas las combinaciones | **C** | 1/7 | No | Sí | 5/5 | **2:** Concept/Ex1/B1–3 = Q1 (`3×2=6`); B6 = Q4 (`candado 10³=1000`). Ex1 similar a Q3. | Buena explicación visual del porqué; 2 colisiones literales (Q1 y Q4). |
| 90 | `8b` | `enteros-mult` | Multiplicar y dividir enteros | **C** | 0/7 | **Sí** | No | 5/5 | **3:** Concept/B1–2 = Q1 (`(−3)·4=−12`); B5 = Q3 (`(−24)÷6=−4`); B6 = Q4 (`(−2)(−3)(−5)=−30`). | Video 100 % texto + 3/4 preguntas quemadas + app sin metáfora de por qué menos×menos=más. |
| 91 | `8b` | `racionales-mult` | Multiplicar y dividir números racionales | **C** | 1/6 | No | No | 5/5 | **3:** Ex1/B2–3 = Q1 (`−1/2·3/4`); Ex1/B4 = Q2 (`−0,5·(−4)`); B5 = Q4 (`−2,5·4`). | 3/4 quemadas + **video omite división** pese al título y a Q3 (`−3/4÷1/2`) + poca intuición. |
| 92 | `8b` | `variacion-porcentual` | Aumentos y descuentos | **C** | 2/7 | No | No | 5/5 | **3:** Ex1/B1–3/B6 = Q1 (`$10.000,30%`); B4 = Q2 (`$5.000,+20%`); B5 = Q3 (`40→50`). | 3/4 quemadas; Q3 y Q4 duplican `porcentajes` (7b); video no visualiza el factor `0,7` / `1,2`. |
| 93 | `8b` | `algebra-producto` | Multiplicar expresiones algebraicas | **C** | 2/6 | No | No | 5/5 | **4/4:** B1 = Q1 (`3(x+5)`); Concept/B2–4 = Q2 (`(x+3)(x+2)`); B5 = Q3 (`6x+9`); Ex1 = Q4 (`(x+1)(x+4)`). | **100 % de Q1–Q4 quemadas** (el Excel previo la marcó «OK»). Muy buen visual `area`. |
| 94 | `8b` | `isometrias` | Mover figuras: traslación, reflexión y rotación | **C** | 4/6 | No | Sí | 5/5 | **2:** B3 = Q1 (`(4,1)` eje `y`); B4 = Q2 (`(5,3)` eje `x`). | 2 colisiones (omitidas en Excel); Q4 (traslación simple) más fácil que Q3; mueve puntos, no figuras. |
| 95 | `8b` | `cuartiles` | Cuartiles y percentiles | **C** | 1/6 | No | No | 5/5 | **3:** Ex1/B1–4 = Q1 (`Q2=7`), Q2 (`Q1=4`) y Q3 (`Q3=9`) sobre `2,4,5,7,8,9,11`! B5 apoya Q4. | Mismo conjunto de datos en Ex1, Video y Q1–Q3 (omitido en Excel previo); B1–B4 solo texto `lines`. |
| 96 | `8b` | `pitagoras-3d` | Pitágoras en tres dimensiones | **C** | 3/6 | No | No | 5/5 | **2 (solo en Ex1):** Ex1 (`3,4,12→5 y 13`) quema Q1 y Q2. **Video: 0 colisiones.** | Video de nivel A+; basta cambiar las dimensiones de `examples` para subirla a **A+**. |
| 97 | `8b` | `graficos-enganosos` | Gráficos engañosos | **C** | 3/6 | No | Sí | 5/5 | **2–3:** Concept/Ex1/B1–3 = Q1 (`98 y 100→2`); Ex1 adelanta Q2; B4–6 = Q4 (`0`). | Colisiones omitidas en Excel previo + **Q4 trivial** (`0`, mucho más fácil que Q3). |
| 98 | `8b` | `diagrama-cajon` | Diagrama de cajón | **B** | 2/5 | No | Sí | 5/5 | **0 colisiones numéricas** (B2 muestra banner «Bajo Q3 está el 75 %», muy cercano a Q3). | Falta primitivo visual real de boxplot (con línea de mediana); `concept` no explica regla `1,5·RIC` de Q4/Rev. |
| 99 | `8b` | `inecuaciones-racionales` | Inecuaciones con fracciones y decimales | **A** | 2/5 | No | No | 5/5 | **0 colisiones.** | Única lección limpia A en 7b–8b. Pulido menor: llevar el porqué del reflejo a `concept`, sumar 1 decimal al video y subir techo Q4. |
| 100 | `1m` | `problemas` | Modelamiento y problemas reales | **C** | 0/11 | **Sí** | No | **0/5** | **Q1** (`2x+5=21 → 8`) resuelto en Video Beats 2–6 y 10. | Video 100 % texto; `q[0]` spoilea la ecuación traducida en Q1–Q4; 0 `mistakes` en Q1–Q4 y Rev; OA `MA08 OA 08`. |
| 101 | `1m` | `notables` | Productos notables y binomios | **C** | 3/9 | No | Sí | **0/5** | **Q3** (`(x+7)(x−7)`) en Video Beat 8; **Q4** (`(2x+1)²`) en Video Beat 7. | 0 `mistakes` en Q1–Q4 y Rev; `(a+b)(a−b)` sin visual geométrico. |
| 102 | `1m` | `potencias-negativas` | Exponente cero y negativo | **C** | 4/6 | No | No | 5/5 | Ninguna en Video/Ex. | **Spoiler en Q2**: prompt de `3⁻¹` dice `"(por ejemplo 1/3)"`, regalando la respuesta exacta. Resto nivel A. |
| 103 | `1m` | `sistemas` | Sistemas de dos ecuaciones | **C** | 0/8 | **Sí** | Sí | 5/5 | Ninguna. | **Video 100 % texto** pese a que la app sí tiene `IDEA_VISUALS["sistemas"]` (cruce de rectas). Q1–Q4 y `mistakes` bien. |
| 104 | `1m` | `racionales-operatoria` | Operaciones con números racionales | **C** | 1/6 | No | No | 5/5 | **Q1** (`0,5+1/4`), **Q2** (`1/2+1/3·3/2`) en Ex y Video; **Q3** (`(1/2)²·8`) en Video Beat 4. | 3/4 preguntas colisionadas; video casi todo texto (`bar` solo en 1 beat). |
| 105 | `1m` | `crecimiento-exponencial` | Crecimiento exponencial | **C** | 2/6 | No | No | 5/5 | **Q1** (`3·2⁴=48`) en Concept y Video Beats 1–3; **Q3** (`800·(1/2)³=100`) en Video Beat 5. | 2 colisiones literales; Beats 3–6 caen a texto sin `curve`. |
| 106 | `1m` | `funcion-dos-variables` | Funciones de dos variables | **C** | 0/6 | **Sí** | No | 5/5 | **Q1** (`f(2,3)=7000`, cine) en Concept, Ex y Video Beats 1–3. | **Video 100 % texto** + colisión Q1 + distractor erróneo en Q1 (`15000` dice `"Cruzaste los números"`, que da `8000`). |
| 107 | `1m` | `sectores-circulares` | Sectores circulares | **C** | 4/6 | No | Sí | 5/5 | **Q1** (`90°, r=4`) en Ex y Video Beats 1–3; **Q2** (`120°=1/3`) en Concept y Video Beat 4; **Q4** (`arco 90°, r=10`) en Video Beat 5. | 3/4 preguntas resueltas literalmente en Video/Ex/Concept. |
| 108 | `1m` | `cono` | Volumen del cono | **A** | 4/7 | No | No | 5/5 | Ninguna. | Matemática exacta, progresión limpia Q1→Q4 (inverso para `h`), `mistakes` completos. Solo falta `IDEA_VISUALS`. |
| 109 | `1m` | `homotecia` | Homotecia | **C** | 2/6 | No | No | 5/5 | **Q1** (`4 cm, k=3`) en Video Beat 4; **Q3** (`10 cm, k=1/2`) en Video Beat 5. | **Contradicción en Q4**: exige `k²` para área (54 cm²), pero nunca se enseña y Beat 6 dice `"Todo se multiplica por k"`. |
| 110 | `1m` | `tales` | Teorema de Tales | **C** | 2/6 | No | Sí | 5/5 | **Q1** (`2/4=3/x`) en Concept, Ex, `IDEA_VISUALS` y Video Beats 2–4; **Q4** (`poste 2m/sombra 3m/30m`) en Video Beat 5. | 2 colisiones literales; Beat 5 (sombra) solo en `lines` sin dibujo. |
| 111 | `1m` | `semejanza` | Semejanza y escalas | **C** | 1/6 | No | No | 5/5 | **Q1** (`plano 1:100, 4 cm = 4 m`) en Ex y Video Beats 4–5. | Colisión Q1 + 5/6 beats solo texto; Q3/Q4 enfatizan conversión de unidades más que semejanza. |
| 112 | `1m` | `doble-entrada` | Tablas de doble entrada | **C** | 0/6 | **Sí** | No | 5/5 | **Q1** (`8+7=15`) en Ex y Video Beat 3; **Q2** (`8+10=18`) en Video Beat 4; **Q3** (`10/20=50%`) en Video Beat 5. | **Video 100 % texto** + 3 colisiones + preguntas de app no muestran tabla real (aritmética suelta). |
| 113 | `1m` | `reglas-probabilidad` | Reglas de la probabilidad | **C** | 3/4 | No | No | 5/5 | **Q1** (`dado 1 o 2`) en Concept y Video Beat 1; **Q2** (`cara y 6`) en Concept y Video Beat 2; **Q3** (`2 monedas: 2 caras`) en Ex. | 3/4 preguntas colisionadas; nodo `"Cara"` duplicado en `probspace` Beat 2. |
| 114 | `1m` | `galton` | Caminos al azar: el tablero de Galton | **C** | 5/6 | No | No | 5/5 | **Q1** (`3 filas=8`) en Concept y Video Beat 3; **Q2** (`extremo izq=1/8`) en Concept y Video Beat 4; **Q3** (`2 filas centro=1/2`) en Ex. | 3/4 preguntas colisionadas pese a un video sobresaliente. |
| 115 | `1m` | `vectores` | Vectores | **C** | 3/6 | No | No | 5/5 | **Q1** (`(2,3)+(4,−1)`) en Ex y Video Beats 2–3; **Q3** (`\|(3,4)\|=5`) en Ex y Video Beat 4; **Q4** (`3·(2,−1)`) en Video Beat 5. | 3 colisiones + **metadato erróneo** `grade: "2° Medio"` en `vectores.mjs` + fallo visual de suma punta-con-cola. |
| 116 | `1m` | `euclides` | Teorema de Euclides | **B** | 4/6 | No | No | 5/5 | Solapamiento parcial **Ex → Q4**: Ex da `p=3, q=12 → h=6`, filtrando `q=12` para Q4 (`h=6, p=3 → c=15`). | En `Proofs.jsx` el vértice superior de `euclides` es obtuso (~103°, `h=380` vs `480`) y falta marca de 90°; sin `IDEA_VISUALS`. |
| 117 | `1m` | `recta-ajuste` | Recta de ajuste | **C** | 3/6 | No | No | 5/5 | **Q1** (`y=2x+1, x=5`) en Concept y Video Beats 2–3; **Q2** (`y=0,5x+4, x=4`) en Ex; **Q3** (`pendiente (1,3)-(3,7)`) en Video Beat 4. | 3 colisiones + **regresión de dificultad en Q4** (`y=3x, x=7 → 21`, trivial). |
| 118 | `1m` | `factorizacion` | Factorización | **B** | 2/5 | No | No | 5/5 | Ninguna. | Video omite trinomio cuadrado perfecto (Q4 y Rev); Q4 (`x²+8x+16=(x+?)²`) es más fácil que Q2; todos los ítems son solo completar un dígito. |
| 119 | `1m` | `notacion-cientifica` | Notación científica | **C** | 1/5 | No | No | 5/5 | Ninguna. | **Error matemático visual en Beat 1**: `powerladder` dibuja flechas `× 10` entre `10⁻⁷ m`, `10⁰ m` y `10⁷ m` (son saltos de `× 10⁷`, no `× 10`). 4/5 beats solo texto; Q4 y Rev no practican renormalización cuando `a ≥ 10`. |
| 120 | `1m` | `recta-pendiente` | Pendiente y ecuación de la recta | **B** | 1/5 | No | No | 4/5 | Ninguna. | 4/5 beats texto (Beat 3 usa `cards` en vez de rectas); **Q4 y Rev evalúan cruce de rectas**, nunca enseñado en `concept` ni video; Q3 no aprovecha que `(0,4)` ya es `n`; Q4 sin `mistakes`. |
| 121 | `1m` | `ecuaciones-fracciones` | Ecuaciones con fracciones | **A** | 2/5 | No | No | 5/5 | Ninguna. | Matemática exacta y `mistakes` completos. Pulido menor: Q4 (`x/3−x/6=2`) es más fácil que Q3 y no practica el aviso de Beat 4 (entero suelto); sin `IDEA_VISUALS`. |
| 122 | `1m` | `despejar-formulas` | Despejar fórmulas | **C** | 2/5 | No | No | 5/5 | Ninguna. | **Bug visual crítico en Beat 2**: `FunctionMachine` con `reverse: true` recibe `ops` en orden invertido, mostrando `v → ÷ a → t → − v₀ → Sale: v − v₀` (contradice la voz). Q2 tiene `t` en denominador sin explicarlo. |
| 123 | `1m` | `nubes-comparar` | Comparar poblaciones con nubes de puntos | **B** | 2/5 | No | No | 3/5 | Ninguna. | App más débil que el video: Q3 es más fácil que Q2 y sin gráfico; Q4 y Rev bajan a promedios 1D (sin nube ni 2ª variable); Q1 y Q3 sin `mistakes`; sin `IDEA_VISUALS`. |
| 124 | `1m` | `sistemas-metodos` | Sistemas: métodos y cantidad de soluciones | **B** | 2/5 | No | No | 4/5 | Ninguna. | Video **omite igualación** (pese al subtítulo y Q2) y no dibuja el caso de rectas coincidentes (∞ soluciones); Q3 sin `mistakes`; sin `IDEA_VISUALS`. |
| 125 | `1m` | `rectas-ax-by` | La ecuación ax + by = c | **B** | 1/6 | No | No | 4/5 | Ninguna. | 5/6 beats solo texto; Beat 5 («haz de paralelas») usa `card` en vez de rectas paralelas en `plane`; Q3 es más fácil que Q1/Q2 y sin `mistakes`; sin `IDEA_VISUALS`. |
| 126 | `1m` | `completar-cuadrado` | Completar el cuadrado y reducir | **A** | 2/6 | No | No | 5/5 | Ninguna (Q3 comparte `x²+10x` con Ex pero con constante y resultado distintos). | Matemática exacta, excelente Q1→Q4 (Beat 5 prepara Q4 y Rev), `mistakes` completos. Pulido menor: variar `10x` en Q3 y agregar `IDEA_VISUALS`. |
| 127 | `1m` | `cono-area` | Área de la superficie del cono | **A** | 4/6 | No | No | 5/5 | Ninguna. | Matemática exacta, `mistakes` completos. Pulido menor: explicitar en Beat 3 `(1/2)·(2πr)·g = πrg`, permutar Q2/Q3 y agregar `IDEA_VISUALS`. |
| 128 | `1m` | `potencias-racionales` | Potencias de base racional | **B** | 2/5 | No | No | 5/5 | Solapamiento parcial **Video Beat 2 → Rev**: ambos resuelven `(2/3)⁻² = (3/2)² = 9/4`. | Beat 2 no narra por qué `1 ÷ (2/3) = 3/2`; Q4 `((3/2)⁻¹)⁻¹` es más fácil que Q3 y tiene errata `"= 3/2 = 3/2."`; sin `IDEA_VISUALS`. |
| 129 | `1m` | `racionales-propiedades` | Tipos de número y propiedades | **C** | 1/5 | No | No | 4/5 | Ninguna. | **3 fallas críticas**: (1) Beat 2 dibuja flecha `"3/4 = 0,75"` hasta `to: 1`; (2) Beat 2 muestra el `eq` de Beat 3 (`−12/4=−3`); (3) **Q4 y Rev evalúan ecuaciones lineales** (`x/2+3=8`) fuera del tema; Q1 sin `mistakes`. |
| 130 | `1m` | `segmentos-circulares` | Perímetro de sectores y segmentos circulares | **C** | 2/5 | No | No | 5/5 | Ninguna. | **Error de terminología matemática en Q4 y Rev**: llaman `"Segmento circular de 180°"` al área `semicírculo − triángulo inscrito` (un segmento de 180° es todo el semicírculo; contradice `concept`). |
| 131 | `1m` | `homotecia-propiedades` | Propiedades de la homotecia | **A** | 3/5 | No | No | 5/5 | Ninguna. | Matemática exacta, `mistakes` completos. Pulido menor: Q4 (`16·0,5`) es numéricamente más simple que Q3; agregar rayos desde O en Beat 4 e `IDEA_VISUALS`. |
| 132 | `1m` | `arboles-probabilidad` | Diagramas de árbol | **A** | 4/6 | No | Sí | 5/5 | Ninguna. | Matemática exacta, progresión Q1→Q4 excelente. Pulido menor: agregar 4ª rama (`Azul→Azul`), unificar nodo raíz en `ProbSpace` y mencionar brevemente complemento `1 − P(ninguna)` usado en Q4/Rev. |
| 133 | `2m` | `raices-simplificar` | Simplificar raíces | **C** | 0/7 | **Sí** | No | 5/5 | Q1(C,V), Q2(C,V), Q3(E), Q4(V) | Video 100 % texto; 4/4 preguntas filtradas; sin visual geométrico de por qué sale la raíz; Q3 más fácil que Q1–Q2. |
| 134 | `2m` | `raices-enesimas` | Raíces enésimas y exponentes racionales | **C** | 0/6 | **Sí** | No | 5/5 | Q1(C,V), Q3(V), Q4(E,V) | Video 100 % texto; 3/4 colisiones; no explica *por qué* $a^{1/n} = \sqrt[n]{a}$. |
| 135 | `2m` | `logaritmos` | Logaritmos | **A** | 4/7 | No | Sí | 5/5 | Ninguna | Sólida y memorable; pulir orden vertical de pisos en `PowerLadder` y diversificar Q1–Q3 (todas dan 4). |
| 136 | `2m` | `logaritmo-base` | La base de un logaritmo | **A** | 2/5 | No | No | 5/5 | Ninguna | Clara y sin colisiones; pulir orden vertical de `PowerLadder` y dar intuición al cambio de base. |
| 137 | `2m` | `funcion-cuadratica` | Función cuadrática | **C** | 4/6 | No | Sí | 5/5 | Q1(V), Q2(E,V) | Buenos visuales, pero video y ejemplos resuelven Q1 y Q2; falta intuición del vértice $-b/(2a)$. |
| 138 | `2m` | `ecuacion-cuadratica` | Ecuación cuadrática | **C** | 1/7 | No | No | 5/5 | Q1(C,V), Q2(C), Q3(E,V), Q4(V) | 4/4 colisiones; 6/7 texto; imprecisión de signo («suman $b$» cuando las raíces suman $-b$). |
| 139 | `2m` | `funcion-inversa` | Función inversa | **C** | 2/5 | No | No | 5/5 | Q1(E,V) | Gran metáfora y visual, pero Q1 colisiona con E y V, y progresión rota (Q1 más difícil que Q2–Q3). |
| 140 | `2m` | `cambio-porcentual` | Cambio porcentual constante | **C** | 0/6 | **Sí** | No | 5/5 | Q1(V), Q2(V) | Video 100 % texto (B4 sin visual); Q1–Q2 resueltas en video; Q3 más fácil que Q1–Q2. |
| 141 | `2m` | `esfera` | Área y volumen de la esfera | **A** | 8/9 | No | No | 5/5 | Ninguna | Referente del catálogo: explica *por qué* $4/3\pi r^3$ y $4\pi r^2$ con 8/9 beats animados y 0 colisiones. |
| 142 | `2m` | `trigonometria` | Seno, coseno y tangente | **C** | 2/8 | No | Sí | 5/5 | Q1(E,V), Q2(E,V), Q3(E,V), Q4(V) | 4/4 colisiones; 6/8 beats sin visual; no explica *por qué* la razón solo depende del ángulo (semejanza). |
| 143 | `2m` | `variable-aleatoria` | Variable aleatoria | **C** | 0/6 | **Sí** | No | 5/5 | Q1(C,V), Q2(E), Q3(X,V), Q4(V), REV(V) | Video 100 % texto; **5/5 preguntas** (incl. REV) colisionan; Q4 más fácil que Q2–Q3; sin intuición de esperanza. |
| 144 | `2m` | `permutaciones` | Permutaciones y combinaciones | **C** | 1/6 | No | No | 5/5 | Q1(C,V), Q2(E,V), Q3(C,V) | 3/4 colisiones; 5/6 sin visual (B3 vacío); falta animar reducción de opciones y colapso de duplicados. |
| 145 | `2m` | `probabilidad-sociedad` | La probabilidad en las noticias | **C** | 1/6 | No | No | 5/5 | Q1(E,V), Q2(C,V), Q3(E,V), Q4(V) | 4/4 colisiones; 5/6 texto; desaprovecha `grid100` para mostrar riesgo relativo vs. absoluto. |
| 146 | `2m` | `irracionales` | Números irracionales | **A** | 3/5 | No | No | 5/5 | Ninguna | Explica el origen geométrico de $\sqrt{2}$, encierra raíces en la recta numérica, 0 colisiones, buena progresión. |
| 147 | `2m` | `trigonometria-aplicada` | Trigonometría aplicada | **A** | 2/5 | No | No | 5/5 | Ninguna | Aplicaciones limpias (altura, rampa, escalera, sombra), matemática exacta, 0 colisiones. |
| 148 | `2m` | `ecuacion-formula` | Fórmula general y discriminante | **B** | 1/5 | No | No | 4/5 | Ninguna | 0 colisiones, pero solo 1/5 visual ($\Delta=0$ y $\Delta<0$ son texto); Q4/REV usan $b=0$ en vez de $a\neq 1, b\neq 0$. |
| 149 | `2m` | `ecuacion-completar` | Completar el cuadrado para resolver | **A** | 2/5 | No | No | 5/5 | Ninguna | Visualiza el cuadradito faltante $(b/2)^2$, 0 colisiones, matemática exacta (Q2 usa $729$, algo grande). |
| 150 | `2m` | `problemas-cuadraticas` | Problemas con ecuaciones cuadráticas | **A** | 2/5 | No | No | 5/5 | Ninguna | Modela área y trayectoria con visuales propios, descarta soluciones absurdas, 0 colisiones. |
| 151 | `2m` | `parabola-canonica` | Forma canónica de la parábola | **B** | 2/5 | No | No | 4/5 | Ninguna | 0 colisiones, pero no explica *por qué* $(x-h)^2$ desplaza a $+h$; notación $(d,e)$ vs $(h,k)$; Q3 más fácil que Q2. |
| 152 | `2m` | `inversa-formula` | Fórmula de la función inversa | **C** | 2/5 | No | No | 5/5 | Ninguna | **Bug crítico en video B2:** `FunctionMachine` invertida muestra `5 → ÷2 → 2 → −1 → 4` en vez de `5 → −1 → 4 → ÷2 → 2`. |
| 153 | `2m` | `vectores-trig` | Vectores con trigonometría | **A** | 2/5 | No | No | 5/5 | Ninguna | Explica proyecciones/componentes con claridad física, 0 colisiones, matemática y progresión sólidas. |
| 154 | `2m` | `angulos-razones` | Ángulos a partir de razones | **B** | 4/5 | No | No | 5/5 | Q1 (eco de tabla en C) | 4/5 ricos, pero no explica el *porqué* geométrico de 30°/45°/60°; notación $\operatorname{sen}^{-1}$ solo en video; Q4 busca un lado. |
| 155 | `2m` | `cambio-recursivo` | Cambio porcentual paso a paso | **B** | 1/5 | No | No | 5/5 | Ninguna | 0 colisiones y matemática exacta, pero solo 1/5 visual (falta animar decrecimiento y trampa $+10\%/-10\%$). |
| 156 | `2m` | `logaritmos-propiedades` | Propiedades de logaritmos y raíces | **C** | 1/5 | No | No | 5/5 | Ninguna | 0 colisiones, pero **bug matemático visual en B1**: `PowerLadder` salta pisos (`0→2→3→5`) rotulando flechas `× 2` en saltos de `× 4`, más 4/5 beats texto. |
| 157 | `3m` | `complejos` | Números complejos | **C** | 1/6 | No | No | 5/5 | Q1(E,V), Q2(E), Q4(V) | 3/4 colisiones (+Q3 definición); 5/6 texto; falta intuición de $i$ como rotación de 90° en el plano. |
| 158 | `3m` | `complejos-mult` | Multiplicar números complejos | **C** | 0/6 | **Sí** | No | 5/5 | Q1(C,V), Q2(C,V), Q3(X,V), Q4(E,V) | Video 100 % texto; 4/4 colisiones; sin grilla de área ni intuición geométrica de producto/conjugado. |
| 159 | `3m` | `dispersion` | Medidas de dispersión | **C** | 1/7 | No | No | 5/5 | Q1(V), Q2(E,V), Q3(E,V) | 3/4 colisiones; 6/7 texto; no explica en video/concepto *por qué* se eleva al cuadrado ni *por qué* se saca raíz. |
| 160 | `3m` | `probabilidad-condicional` | Probabilidad condicional | **C** | 2/5 | No | No | 5/5 | Q1(E), Q2(V) | Gran metáfora y visual `probspace`, pero Q1 colisiona con `examples` y Q2 con video B1–B2. |
| 161 | `3m` | `modelos-exp-log` | Modelos exponenciales y logarítmicos | **C** | 1/6 | No | No | 5/5 | Q1(E,V), Q3(V), Q4(V) | 3/4 colisiones; 5/6 texto; falta visual de compresión logarítmica para Richter/pH. |
| 162 | `3m` | `numero-e` | El número e y el logaritmo natural | **C** | 1/7 | No | No | 5/5 | Q1(E,V), Q2(E,V), Q3(C,V), Q4(E) | 4/4 colisiones; 6/7 texto (la convergencia a $2,718$ se muestra en texto plano en vez de barras). |
| 163 | `3m` | `circunferencia-angulos` | Ángulos y cuerdas en la circunferencia | **C** | 3/6 | No | No | 5/5 | Q1(E,V), Q3(E,V), Q4(E,V) | 3/4 colisiones; no explica *por qué* inscrito = mitad ni *por qué* $ab=cd$; B5 de cuerdas no tiene dibujo. |
| 164 | `3m` | `valor-absoluto` | Valor absoluto y funciones por tramos | **C** | 2/6 | No | No | 5/5 | Q1(V), Q2(E,V), Q3(E,V), Q4(C,V) | 4/4 colisiones; la función por tramos (B5) no tiene gráfica visual. |
| 165 | `3m` | `composicion` | Composición de funciones | **C** | 3/5 | No | No | 5/5 | Q1(E,V), Q2(E,V), Q3(V) | Visuales y metáfora sobresalientes, pero 3/4 preguntas están resueltas idénticas en E y V. |
| 166 | `3m` | `complejos-division` | Dividir números complejos | **B** | 1/5 | No | No | 5/5 | Ninguna | 0 colisiones y buen cuadro de cancelación en B2, pero 4/5 texto (falta visual geométrico para $\div i$). |
| 167 | `3m` | `circunferencia-secantes` | Secantes, tangentes y ángulos en la circunferencia | **B** | 1/5 | No | No | 5/5 | Ninguna | 0 colisiones, pero **0 diagramas de secantes/tangentes** (B1 solo repite ángulo inscrito; B2–B5 puro texto). |
| 168 | `4m` | `interes-simple` | Interés simple | **C** | 1/7 | No | No | 5/5 | Q1(E,V) | Colisión exacta en Q1 (E y V); 6/7 texto; el «arriendo fijo» no se sostiene visualmente hasta B6. |
| 169 | `4m` | `interes-compuesto` | Interés compuesto | **C** | 1/7 | No | No | 5/5 | Q1(E,V), Q2(E,V), Q3(V) (+Q4 en B5) | 3–4/4 colisiones; 6/7 texto; desaprovecha comparación animada simple vs. compuesto a largo plazo. |
| 170 | `4m` | `credito` | El costo de un crédito | **C** | 2/6 | No | No | 5/5 | Q1(E,V), Q2(E,V), Q3(V) | 3/4 colisiones; B3 sin visual; falta barra apilada capital vs. sobrecosto y explicar *por qué* existe la CAE. |
| 171 | `4m` | `sueldo-impuestos` | Sueldo e impuestos | **C** | 0/6 | **Sí** | No | 5/5 | Q1(E,V), Q3(V), Q4(V) | Video 100 % texto (B5 sin visual); 3/4 colisiones; sin diagrama de torta/barra del sueldo ni trampa del IVA inverso. |
| 172 | `4m` | `binomial` | Distribución binomial | **C** | 1/6 | No | No | 5/5 | Q1(C,V), Q2(E,V) | 2/4 colisiones; 5/6 texto; Q3 más fácil que Q1; solo practica moneda justa y $n\cdot p$ (nunca $p \neq 0,5$ en probabilidad). |
| 173 | `4m` | `normal` | Distribución normal | **C** | 4/6 | No | No | 5/5 | Q1(V), Q2(V), Q3(V) | 4/6 ricos muy buenos, pero el video usa el mismo dataset (170, 10) de Q1–Q4 resolviendo Q1, Q2 y Q3. |
| 174 | `4m` | `funcion-potencia` | Función potencia | **C** | 3/6 | No | No | 5/5 | Q1(V), Q3(V) | Buenos gráficos, pero Q1 y Q3 colisionan con video; enseña $1/x$ y simetría pero Q1–Q4 nunca los evalúan. |
| 175 | `4m` | `funciones-trigonometricas` | Funciones seno y coseno | **C** | 5/6 | No | No | 5/5 | Q1(V), Q2(V), Q3(E,V), Q4(C,V), REV(E,V) | Visuales excelentes (5/6), pero **5/5 preguntas** (incl. REV) están resueltas en app/video; coseno ausente. |
| 176 | `4m` | `limites` | Límites | **C** | 1/6 | No | No | 5/5 | Q1(E,V), Q2(C,E,V), Q3(C,V) | 3/4 colisiones; 5/6 texto; falta gráfico de recta con *agujero* en $x=2$ para entender $0/0$. |
| 177 | `4m` | `derivadas` | Derivadas | **C** | 1/6 | No | No | 5/5 | Q1(C,V), Q2(E,V), Q3(E) | 3/4 colisiones; 5/6 texto; regla $(x^n)'=nx^{n-1}$ aparece sin intuición de secante→tangente. |
| 178 | `4m` | `integrales` | Integrales | **C** | 3/6 | No | No | 5/5 | Q2(C) | Colisión exacta en Q2 en `concept`; falta intuición de rebanar una curva en rectángulos delgados; Q2–Q3 repetitivas. |
| 179 | `4m` | `geometria-analitica` | Rectas y circunferencias en el plano | **A** | 2/5 | No | No | 5/5 | Ninguna | Explica la ecuación de la circunferencia desde Pitágoras + compás; 0 colisiones; matemática impecable. |
| 180 | `4m` | `ipc-uf` | IPC y UF | **C** | 2/5 | No | No | 5/5 | Ninguna | 0 colisiones y Q1–Q4 exactas, pero **error matemático en video B1**: barras muestran `100 → 105 (+5%) → 110 (+5%)` en vez de `110,25` (contradice interés compuesto). |
