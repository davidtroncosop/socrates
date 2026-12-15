const BASE_UNITS = [
  {
    id: "unit-math-base",
    unitNumber: 1,
    subject: "matematica",
    theme: "theme-cyan",
    subtitle: "Unidad 1 · Para todos los cursos",
    title: "Bases para avanzar",
    description: "Números hasta los millones, las cuatro operaciones, patrones, fracciones, decimales, medidas, calendario, área, volumen, ángulos, paralelas, simetría, cuerpos, gráficos y azar.",
    concepts: "Todo lo que viene después se apoya en estas bases. Si alguna te cuesta, no pasa nada: aquí se practica sin apuro, con dinero, medidas y repartos.",
    rule: "🧱 Paso a paso: haz una cosa a la vez y revisa con la operación contraria (la resta revisa la suma; la multiplicación revisa la división).",
    notebookTip: "Dibuja las monedas, los grupos o las partes en tu cuaderno antes de hacer la cuenta.",
    lessonIds: ["base-valor-posicional", "base-numeros-mil", "base-numeros-grandes", "base-redondeo", "base-suma-resta", "base-ecuaciones-cajitas", "base-patrones", "base-multiplicar", "base-cero-uno", "base-mult-dos-cifras", "base-dividir", "base-division-resto", "base-division-larga", "base-fracciones", "base-fracciones-equivalentes", "base-fracciones-recta", "base-decimales", "base-decimales-comparar", "base-longitud", "base-masa", "base-tiempo", "base-calendario", "base-perimetro", "base-area", "base-rectangulos-disenar", "base-volumen-cubitos", "base-angulos-tipos", "base-paralelas", "base-simetria", "base-cuadriculas", "base-cuerpos", "base-redes-vistas", "base-graficos-barras", "base-diagrama-puntos", "base-posibilidad"],
    // Se ve en cualquier curso: los vacíos de base no dependen del curso.
    forAllGrades: true,
  },
  {
    id: "unit-math-jerarquia",
    unitNumber: 2,
    subject: "matematica",
    theme: "theme-amber",
    subtitle: "Unidad 2 · 5° a 8° Básico",
    title: "Jerarquía de Operaciones",
    description: "Multiplicar y dividir antes de sumar y restar, paréntesis, enteros y potencias en expresiones combinadas.",
    concepts: "Cuando hay varias operaciones, no se calcula de izquierda a derecha sin más: hay un orden de prioridad. Piensa en cajas cerradas: primero se abren los paréntesis (la caja más chica de adentro primero) y las potencias; después se multiplica y divide, en el orden en que aparecen, y al final se suma y resta, también de izquierda a derecha.",
    rule: "📦 Abre primero las cajas (paréntesis, de la más chica a la más grande) y las potencias; después multiplica y divide de izquierda a derecha, y al final suma y resta de izquierda a derecha.",
    notebookTip: "Resuelve una operación por línea y subraya la que vas a calcular antes de escribir el resultado: así no te saltas la jerarquía.",
    lessonIds: ["jerarquia-mult", "jerarquia-parentesis", "jerarquia-enteros", "jerarquia-potencias"],
  },
  {
    id: "unit-math-fracciones",
    unitNumber: 3,
    subject: "matematica",
    theme: "theme-amber",
    subtitle: "Unidad 3 · 6° y 7° Básico",
    title: "Fracciones, razones y decimales",
    description: "Múltiplos y primos, números mixtos, operaciones con fracciones y decimales, y razones.",
    concepts: "Las fracciones son partes iguales de un entero. Para sumarlas, las partes tienen que ser del mismo tamaño; para multiplicarlas, se toma una parte de otra parte.",
    rule: "🍫 Trozos del mismo tamaño: antes de sumar o restar fracciones, haz que el número de abajo sea el mismo. El número de abajo nunca se suma.",
    notebookTip: "Dibuja una barra o una pizza y córtala en partes iguales antes de hacer la cuenta.",
    lessonIds: ["multiplos-divisores", "fracciones-mixtos", "fracciones-suma", "decimales-mult", "razones", "fracciones-mult"],
  },
  {
    id: "unit-math-problemas",
    unitNumber: 15,
    subject: "matematica",
    theme: "theme-emerald",
    subtitle: "Unidad 15 · 6° y 7° Básico",
    title: "Problemas de la vida diaria",
    description: "Compras y vuelto, metas de ahorro, recetas, cuentas de la casa, viajes y horarios, y pintar o embaldosar.",
    concepts: "Las matemáticas sirven para decidir en la vida diaria: cuánto pagar, cuánto ahorrar, cuánto cocinar o cuánta pintura comprar.",
    rule: "🧭 Paso a paso: 1) anota los datos, 2) decide la operación, 3) calcula, 4) revisa si la respuesta tiene sentido.",
    notebookTip: "Escribe los datos del problema en una lista antes de calcular, y al final contesta con una frase completa.",
    lessonIds: ["problemas-compras", "problemas-ahorro", "problemas-pintar", "problemas-recetas", "problemas-cuentas", "problemas-viajes"],
  },
  {
    id: "unit-math-1",
    unitNumber: 4,
    subject: "matematica",
    theme: "theme-emerald",
    subtitle: "Unidad 4 · 6° a 8° Básico",
    title: "Álgebra y el Principio de la Balanza",
    description: "Patrones, expresiones con letras, ecuaciones con la balanza, enteros y términos semejantes.",
    concepts: "Una ecuación es una balanza en equilibrio perfecto: el signo igual (=) expresa que ambos platillos pesan lo mismo. Para despejar la incógnita x, se aplican operaciones inversas a ambos lados.",
    rule: "⚖️ Regla de oro de la balanza: Cualquier operación (sumar, restar, multiplicar o dividir) que apliques al lado izquierdo, debes aplicarla exactamente igual al lado derecho para conservar la igualdad.",
    notebookTip: "Escribe cada paso en una línea nueva de tu cuaderno, alineando verticalmente los signos igual (=). Así comprobarás que la balanza nunca se desequilibra.",
    lessonIds: ["patrones", "expresiones", "equations", "enteros", "semejantes", "proporciones", "proporcion-inversa", "regla-de-tres-compuesta", "porcentajes", "variacion-porcentual", "inecuaciones"],
  },
  {
    id: "unit-math-2",
    unitNumber: 5,
    subject: "matematica",
    theme: "theme-blue",
    subtitle: "Unidad 5 · 8° Básico",
    title: "Distribución, Signos y Racionales",
    description: "Multiplicar enteros y racionales, paréntesis, productos algebraicos, incógnitas en ambos miembros y ecuaciones fraccionarias.",
    concepts: "Al distribuir factores con paréntesis, el término exterior multiplica a cada término interior: a(b + c) = ab + ac. Recuerda que (-) × (-) = (+) y (-) × (+) = (-).",
    rule: "🎯 Método de distribución: Elimina primero los paréntesis multiplicando signo por signo, reduce términos semejantes en cada lado y luego traslada las incógnitas.",
    notebookTip: "Encierra en un círculo las incógnitas y en un cuadrado los números libres antes de moverlos para no confundir signos en tu hoja.",
    lessonIds: ["enteros-mult", "signs", "algebra-producto", "both", "racionales-mult", "fracciones-complejas", "racionales", "combinadas", "ecuaciones-fracciones", "inecuaciones-racionales"],
  },
  {
    id: "unit-math-3",
    unitNumber: 6,
    subject: "matematica",
    theme: "theme-purple",
    subtitle: "Unidad 6 · 6° a 8° Básico",
    title: "Geometría y medición",
    description: "Ángulos, polígonos, plano cartesiano, áreas, círculos con π, volumen y Pitágoras.",
    concepts: "Medir es contar unidades: grados para los ángulos, cuadraditos para el área y cubitos para el volumen. En triángulos rectángulos, el Teorema de Pitágoras (a² + b² = c²) relaciona catetos con hipotenusa.",
    rule: "📐 Dibuja primero: anota las medidas en la figura y decide si cuentas grados, cuadraditos o cubitos antes de usar una fórmula.",
    notebookTip: "Dibuja siempre la figura en tu cuaderno anotando las medidas conocidas en cada lado antes de calcular fórmulas.",
    lessonIds: ["angulos", "angulos-paralelas", "triangulos-clasificar", "triangulos-propiedades", "teselados", "angulos-poligonos", "diagonales-poligonos", "cuadrilateros-propiedades", "construcciones", "plano-cartesiano", "isometrias", "rotaciones-plano", "area-superficie", "area-triangulos", "area-trapecio", "circulos", "areas-sombreadas", "volumen", "cilindro-area", "pitagoras", "pitagoras-3d"],
  },
  {
    id: "unit-math-datos",
    unitNumber: 7,
    subject: "matematica",
    theme: "theme-cyan",
    subtitle: "Unidad 7 · 6° a 8° Básico",
    title: "Datos y probabilidad",
    description: "Gráficos, tablas de frecuencia, promedio, muestras, probabilidad y combinaciones.",
    concepts: "Los datos se ordenan en tablas y gráficos para compararlos. La probabilidad mide qué tan posible es algo: casos favorables ÷ casos posibles.",
    rule: "📊 Compara con el total: una cantidad sola dice poco; dividida por el total se puede comparar.",
    notebookTip: "Haz una tabla con lo que cuentas antes de calcular promedios, porcentajes o probabilidades.",
    lessonIds: ["graficos", "tallo-hojas", "graficos-enganosos", "frecuencias", "promedio", "promedio-tablas", "cuartiles", "diagrama-cajon", "muestreo", "probabilidad-experimental", "probabilidad-teorica", "combinatoria"],
  },
  {
    id: "unit-math-4",
    unitNumber: 8,
    subject: "matematica",
    theme: "theme-rose",
    subtitle: "Unidad 8 · 7° Básico a 1° Medio",
    title: "Potencias, Funciones y Modelamiento",
    description: "Potencias y raíces, notación científica, función afín y pendiente, productos notables y factorización, fórmulas, problemas y sistemas de ecuaciones.",
    concepts: "Las potencias representan multiplicaciones reiteradas de una base. La función afín f(x) = mx + n modela fenómenos con tasa de cambio constante (m) y punto de partida (n).",
    rule: "📈 Modelamiento algebraico: Define con precisión la variable independiente (x) y la dependiente (y) antes de plantear la ecuación.",
    notebookTip: "Crea una pequeña tabla de valores (x versus y) en tu cuaderno para comprobar la tasa de variación antes de responder.",
    lessonIds: ["potencias-10", "potencias", "raices", "potencias-negativas", "potencias-racionales", "notacion-cientifica", "crecimiento-exponencial", "racionales-propiedades", "decimales-periodicos", "racionales-operatoria", "funcion", "recta-pendiente", "notables", "factorizacion", "cubos-notables", "completar-cuadrado", "despejar-formulas", "problemas", "sistemas", "sistemas-metodos", "problemas-sistemas", "problemas-edades", "sistemas-3x3", "funcion-dos-variables", "rectas-ax-by"],
  },
  {
    id: "unit-math-1m-geo",
    unitNumber: 9,
    subject: "matematica",
    theme: "theme-purple",
    subtitle: "Unidad 9 · 1° Medio",
    title: "Semejanza, círculo y azar",
    description: "Sectores circulares, cono, homotecia y vectores, Tales, semejanza y escalas, tablas de doble entrada y reglas de la probabilidad.",
    concepts: "Dos figuras semejantes tienen la misma forma: todos sus lados se multiplican por el mismo número. En probabilidad, «o» suma y «y» multiplica.",
    rule: "🔍 Busca el factor: ¿por cuánto se multiplicó? Ese mismo número sirve para todos los lados.",
    notebookTip: "Dibuja las dos figuras una al lado de la otra y une con flechas los lados que se corresponden.",
    lessonIds: ["sectores-circulares", "segmentos-circulares", "cono", "cono-area", "homotecia", "homotecia-propiedades", "vectores", "tales", "semejanza", "euclides", "doble-entrada", "recta-ajuste", "nubes-comparar", "reglas-probabilidad", "arboles-probabilidad", "galton"],
  },
  {
    id: "unit-math-2m-alg",
    unitNumber: 10,
    subject: "matematica",
    theme: "theme-blue",
    subtitle: "Unidad 10 · 2° Medio",
    title: "Raíces, logaritmos y funciones",
    description: "Simplificar raíces, raíces enésimas, logaritmos, función y ecuación cuadrática, función inversa y cambio porcentual.",
    concepts: "Potencias, raíces y logaritmos son tres caras de lo mismo: 2³ = 8, ∛8 = 2 y log₂ 8 = 3. En la función cuadrática, la x al cuadrado dibuja una parábola.",
    rule: "🔁 Deshaz en orden contrario: la raíz deshace la potencia, el logaritmo encuentra el exponente y la función inversa recorre la máquina al revés.",
    notebookTip: "Escribe la misma relación de las tres formas: potencia, raíz y logaritmo.",
    lessonIds: ["irracionales", "raices-simplificar", "racionalizacion", "raices-enesimas", "ecuaciones-exponenciales", "logaritmos", "logaritmo-base", "logaritmos-propiedades", "ecuaciones-logaritmicas", "funcion-cuadratica", "parabola-canonica", "ecuacion-cuadratica", "ecuacion-completar", "ecuacion-formula", "problemas-cuadraticas", "funcion-inversa", "inversa-formula", "dominio-recorrido", "cambio-porcentual", "cambio-recursivo"],
  },
  {
    id: "unit-math-2m-geo",
    unitNumber: 11,
    subject: "matematica",
    theme: "theme-emerald",
    subtitle: "Unidad 11 · 2° Medio",
    title: "Esfera, trigonometría y azar",
    description: "Área y volumen de la esfera, seno, coseno y tangente y sus aplicaciones, variable aleatoria, permutaciones y combinaciones.",
    concepts: "En un triángulo rectángulo, las razones entre lados (seno, coseno, tangente) dependen solo del ángulo. Para contar órdenes, cada lugar tiene una opción menos.",
    rule: "📐 Con el mismo ángulo, la razón no cambia con el tamaño: Seno = Opuesto ÷ Hipotenusa, Coseno = Adyacente ÷ Hipotenusa, Tangente = Opuesto ÷ Adyacente.",
    notebookTip: "Marca en el triángulo cuál es el lado opuesto, el adyacente y la hipotenusa antes de calcular.",
    lessonIds: ["esfera", "trigonometria", "angulos-razones", "elegir-razon-trig", "trigonometria-aplicada", "vectores-trig", "variable-aleatoria", "permutaciones", "probabilidad-sociedad"],
  },
  {
    id: "unit-math-3m",
    unitNumber: 12,
    subject: "matematica",
    theme: "theme-rose",
    subtitle: "Unidad 12 · 3° Medio",
    title: "Complejos, incerteza y circunferencia",
    description: "Números complejos, dispersión de datos, probabilidad condicional, modelos exponenciales y logarítmicos, y ángulos, cuerdas y secantes en la circunferencia.",
    concepts: "Los números complejos agregan i, con i² = −1. Para decidir con datos, no basta el promedio: también importa qué tan repartidos están y qué información ya sabes.",
    rule: "🔍 Antes de calcular, pregúntate qué sabes: en la probabilidad condicional, el total son solo los casos que cumplen lo que ya sabes.",
    notebookTip: "Haz una tabla o un diagrama con los casos antes de calcular probabilidades.",
    lessonIds: ["complejos", "complejos-mult", "complejos-division", "dispersion", "probabilidad-condicional", "modelos-exp-log", "inecuaciones-exponenciales", "numero-e", "circunferencia-propiedades", "circunferencia-angulos", "angulo-semi-inscrito", "circunferencia-secantes"],
  },
  {
    id: "unit-math-4m",
    unitNumber: 13,
    subject: "matematica",
    theme: "theme-amber",
    subtitle: "Unidad 13 · 4° Medio",
    title: "Finanzas, azar y funciones",
    description: "Interés, costo de un crédito, sueldo e impuestos, IPC y UF, distribución binomial y normal, funciones potencia, seno y coseno, rectas y circunferencias en el plano y sistemas de inecuaciones.",
    concepts: "Las decisiones de dinero se apoyan en porcentajes: interés, CAE, IVA y descuentos del sueldo. En el azar, la binomial cuenta éxitos y la normal describe la campana.",
    rule: "💰 Compara siempre lo que pagas en total con lo que recibes: la diferencia es el costo real.",
    notebookTip: "Anota cada porcentaje como número (19 % = 0,19) antes de multiplicar.",
    lessonIds: ["interes-simple", "interes-compuesto", "credito", "sueldo-impuestos", "ipc-uf", "binomial", "normal", "funcion-potencia", "funciones-trigonometricas", "ecuaciones-trigonometricas", "geometria-analitica", "sistemas-inecuaciones"],
  },
  {
    id: "unit-math-electivo",
    unitNumber: 14,
    subject: "matematica",
    theme: "theme-blue",
    subtitle: "Unidad 14 · Electivo 3° y 4° Medio",
    // Electivo del plan diferenciado: se puede hacer, pero no cuenta como
    // pendiente ni se sugiere como siguiente paso.
    optional: true,
    title: "Límites, derivadas e integrales",
    description: "Valor absoluto y funciones por tramos, composición de funciones, límites, derivadas e integrales.",
    concepts: "El cálculo estudia el cambio. El límite dice a qué valor se acerca una función, la derivada mide qué tan rápido cambia y la integral suma lo acumulado: el área bajo la curva.",
    rule: "🎯 Primero simplifica: factoriza antes de calcular un límite y usa las reglas de derivación antes de reemplazar.",
    notebookTip: "Dibuja la función y marca el punto o el área que te piden antes de calcular.",
    lessonIds: ["valor-absoluto", "ecuaciones-valor-absoluto", "composicion", "limites", "derivadas", "integrales"],
  },
  {
    id: "unit-lang-1",
    unitNumber: 1,
    subject: "lenguaje",
    theme: "theme-emerald",
    subtitle: "Unidad 1 · 5° a 7° Básico",
    title: "Estrategias de Lectura y Narraciones",
    description: "Resumir ideas principales, evaluar fuentes no literarias y analizar la estructura narrativa.",
    concepts: "Comprender un texto requiere distinguir lo esencial de lo accesorio: extraer la idea central de cada párrafo y evaluar la confiabilidad de las fuentes. En relatos, los personajes enfrentan conflictos que impulsan la trama.",
    rule: "💡 Estrategia de comprensión: Antes de responder, busca la evidencia directa en el texto o deduce las intenciones implícitas de los personajes.",
    notebookTip: "Anota en tu cuaderno una lista breve de personajes y resume el conflicto principal en una sola frase sintética.",
    lessonIds: ["lectura-estrategias-5b", "lectura-noliterarios-6b", "lectura-narraciones"],
  },
  {
    id: "unit-lang-2",
    unitNumber: 2,
    subject: "lenguaje",
    theme: "theme-amber",
    subtitle: "Unidad 2 · 7° y 8° Básico",
    title: "Dilemas Literarios y Figuras Poéticas",
    description: "Interpretar dilemas morales, figuras retóricas en poesía y motivaciones de personajes.",
    concepts: "La literatura nos sitúa ante dilemas humanos complejos donde los valores entran en tensión. En poesía, figuras como la metáfora, la personificación y la comparación dotan al lenguaje de sentidos figurados.",
    rule: "🎭 Sentido figurado: No leas la poesía solo literalmente; pregúntate qué emoción o imagen busca evocar el hablante lírico.",
    notebookTip: "Escribe en tu cuaderno la figura literaria detectada y explica con tus propias palabras qué significado transmite.",
    lessonIds: ["lectura-interpretacion", "lectura-figuras-8b", "lectura-conflictos-8b"],
  },
  {
    id: "unit-lang-3",
    unitNumber: 3,
    subject: "lenguaje",
    theme: "theme-cyan",
    subtitle: "Unidad 3 · 7° a 1° Medio",
    title: "Argumentación, Medios y Lectura Crítica",
    description: "Reconocer posturas y argumentos, evaluar medios masivos, símbolos y falacias argumentativas.",
    concepts: "Un texto argumentativo sostiene una tesis mediante razones y evidencias. En noticias y publicidad, es fundamental diferenciar entre hechos comprobables y opiniones subjetivas o falacias persuasivas.",
    rule: "🔍 Pensamiento crítico: Ante cualquier afirmación, pregúntate: ¿Qué evidencia comprobable la respalda? ¿Es un hecho o una opinión?",
    notebookTip: "Dibuja un esquema de dos columnas en tu cuaderno: a la izquierda la tesis y a la derecha los argumentos y evidencias aportadas.",
    lessonIds: ["lectura-argumentos", "lectura-medios", "lectura-simbolos-1m", "lectura-critica-1m"],
  },
];

// Las unidades largas se dividen en tramos de ~5 a 10 lecciones: cada tramo es
// un nivel (A, B, C…), así el estudiante sube de nivel más seguido y la barra
// del inicio avanza a un ritmo que se nota. El primer tramo conserva el id.
const PARTS = {
  "unit-math-base": [
    ["Números y operaciones", 7],
    ["Multiplicar y dividir", 6],
    ["Fracciones y decimales", 5],
    ["Medidas y tiempo", 8],
    ["Formas, gráficos y azar", 9],
  ],
  "unit-math-3": [
    ["Ángulos y figuras", 12],
    ["Áreas, volumen y Pitágoras", 9],
  ],
  "unit-math-4": [
    ["Potencias y raíces", 10],
    ["Funciones y factorización", 7],
    ["Problemas y sistemas", 8],
  ],
  "unit-math-1m-geo": [
    ["Círculo, cono y semejanza", 10],
    ["Datos y azar", 6],
  ],
  "unit-math-2m-alg": [
    ["Raíces y logaritmos", 9],
    ["Función y ecuación cuadrática", 6],
    ["Función inversa y cambio", 5],
  ],
};

function splitUnits(units) {
  const out = [];
  for (const unit of units) {
    const parts = PARTS[unit.id];
    if (!parts) {
      out.push(unit);
      continue;
    }
    let from = 0;
    parts.forEach(([part, size], i) => {
      out.push({
        ...unit,
        id: i === 0 ? unit.id : `${unit.id}-${i + 1}`,
        title: `${unit.title}: ${part}`,
        part: i + 1,
        parts: parts.length,
        // forAllGrades se mantiene en cada tramo.
        lessonIds: unit.lessonIds.slice(from, (from += size)),
      });
    });
    if (from !== unit.lessonIds.length) throw new Error(`${unit.id}: los tramos no cubren todas las lecciones`);
  }
  // Numeración correlativa por materia (la letra del nivel sale de aquí).
  const count = {};
  return out.map((u) => {
    const n = (count[u.subject] = (count[u.subject] || 0) + 1);
    return { ...u, unitNumber: n, subtitle: u.subtitle.replace(/^Unidad \d+/, `Unidad ${n}`) };
  });
}

export const UNIT_DEFINITIONS = splitUnits(BASE_UNITS);

// Lecciones de unidades opcionales (electivos): no cuentan en el avance.
export const OPTIONAL_LESSONS = new Set(
  UNIT_DEFINITIONS.filter((u) => u.optional).flatMap((u) => u.lessonIds),
);
export const isOptional = (id) => OPTIONAL_LESSONS.has(id);

// Lecciones que se ven en cualquier curso (unidades de base).
export const ALL_GRADES_LESSONS = new Set(
  UNIT_DEFINITIONS.filter((u) => u.forAllGrades).flatMap((u) => u.lessonIds),
);

// Lecciones que necesitan otra antes, aunque estén en otra unidad.
export const PREREQUISITES = {
  // Usa sumas y restas con negativos.
  "jerarquia-enteros": ["enteros"],
  "potencias-negativas": ["potencias"],
};

// Orden de la ruta, el mismo que ve el estudiante: unidad por unidad. Es el
// orden en que se desbloquean y se sugieren las lecciones.
export const routeOrder = (lessonsList) =>
  getUnitsForLessons(lessonsList).flatMap((u) => u.lessons);

export function getUnitsForLessons(lessonsList) {
  const assignedLessonIds = new Set();
  const units = UNIT_DEFINITIONS.map((def) => {
    const unitLessons = def.lessonIds
      .map((id) => lessonsList.find((l) => l.id === id))
      .filter(Boolean);
    unitLessons.forEach((l) => assignedLessonIds.add(l.id));
    return {
      ...def,
      lessons: unitLessons,
    };
  });

  const unassigned = lessonsList.filter((l) => !assignedLessonIds.has(l.id));
  if (unassigned.length > 0) {
    units.push({
      id: "unit-custom",
      unitNumber: units.length + 1,
      subject: "all",
      theme: "theme-slate",
      subtitle: "Unidad Adicional · Lecciones Complementarias",
      title: "Actividades Complementarias",
      description: "Lecciones y contenidos adicionales disponibles en tu catálogo.",
      concepts: "Estas actividades complementan tu recorrido de aprendizaje y práctica.",
      rule: "🌟 Continúa practicando paso a paso para afianzar cada concepto en tu cuaderno.",
      notebookTip: "Lleva registro ordenado de tus ejercicios en tu cuaderno de apuntes.",
      lessonIds: unassigned.map((l) => l.id),
      lessons: unassigned,
    });
  }
  return units;
}
